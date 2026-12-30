<?php
/**
 * Form handler for the BKG websites on ordinary PHP hosting (cPanel / Apache).
 *
 * Receives the visit enquiry, contact and online application forms, keeps a copy on the server
 * (a CSV per form, plus each applicant's photo) and emails each submission to the office.
 *
 * - forms.json (written by scripts/package-hosting.mjs from the site's own index.html) lists the
 *   forms and their fields. Anything else is ignored.
 * - config.php (copied from config.sample.php and filled in) holds the email addresses and SMTP login.
 *
 * Needs PHP 7.4 or later. Answers with JSON: {"ok":true} or {"ok":false,"error":"..."}.
 */

declare(strict_types=1);

date_default_timezone_set('Asia/Kolkata');

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

function respond(int $status, array $body): void
{
    http_response_code($status);
    echo json_encode($body);
    exit;
}

function fail(int $status, string $error): void
{
    respond($status, ['ok' => false, 'error' => $error]);
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    fail(405, 'Use POST.');
}

$configFile = __DIR__ . '/config.php';
if (!is_file($configFile)) {
    error_log('BKG form: config.php is missing in ' . __DIR__);
    fail(500, 'The form is not set up yet.');
}
$config = require $configFile;
$forms = json_decode((string) @file_get_contents(__DIR__ . '/forms.json'), true);
if (!is_array($forms)) {
    error_log('BKG form: forms.json is missing or invalid in ' . __DIR__);
    fail(500, 'The form is not set up yet.');
}

/* Only this site's own pages may post here. */
$host = strtolower(preg_replace('/:\d+$/', '', (string) ($_SERVER['HTTP_HOST'] ?? '')));
$from = (string) ($_SERVER['HTTP_ORIGIN'] ?? ($_SERVER['HTTP_REFERER'] ?? ''));
$fromHost = strtolower((string) parse_url($from, PHP_URL_HOST));
if ($fromHost === '' || $fromHost !== $host) {
    fail(403, 'Not allowed.');
}

$formName = (string) ($_POST['form-name'] ?? '');
if (!isset($forms[$formName])) {
    fail(400, 'Unknown form.');
}
$form = $forms[$formName];

/* Spam trap: people never see or fill "bot-field". Pretend it worked. */
if (trim((string) ($_POST['bot-field'] ?? '')) !== '') {
    respond(200, ['ok' => true]);
}

/* Where submissions are kept: outside the public website folder when possible. */
$storage = rtrim((string) ($config['storage_dir'] ?? ''), '/\\');
if ($storage === '') {
    $storage = dirname(__DIR__, 2) . '/bkg-form-submissions/' . preg_replace('/[^a-z0-9.-]/', '', $host);
}
if (!is_dir($storage) && !@mkdir($storage, 0750, true)) {
    error_log('BKG form: cannot create storage folder ' . $storage);
    fail(500, 'The form could not be saved.');
}

/* At most 8 submissions per visitor per 10 minutes. */
$ip = (string) ($_SERVER['REMOTE_ADDR'] ?? '');
$rateFile = $storage . '/.rate-' . hash('sha256', $ip . date('Y-m-d'));
$now = time();
$hits = array_filter(
    array_map('intval', is_file($rateFile) ? (array) file($rateFile, FILE_IGNORE_NEW_LINES) : []),
    function ($t) use ($now) { return $t > $now - 600; }
);
if (count($hits) >= 8) {
    fail(429, 'Too many submissions. Please try again later or call the office.');
}
$hits[] = $now;
@file_put_contents($rateFile, implode("\n", $hits), LOCK_EX);

/* Collect the known fields only, trimmed and length-limited. */
$values = [];
foreach ($form['fields'] as $field) {
    $v = $_POST[$field] ?? '';
    $v = is_string($v) ? trim(str_replace("\0", '', $v)) : '';
    $limit = in_array($field, ['message', 'address', 'reasons', 'specialNeeds', 'hobbies', 'siblings'], true) ? 4000 : 300;
    if (function_exists('mb_substr')) {
        $v = mb_substr($v, 0, $limit, 'UTF-8');
    } else {
        $v = substr($v, 0, $limit);
    }
    $values[$field] = $v;
}
$filled = array_filter($values, function ($v) { return $v !== ''; });
if (count($filled) < 2) {
    fail(400, 'Please fill in the form.');
}

$id = date('Ymd-His') . '-' . bin2hex(random_bytes(3));

/* Optional file: a photo (online application: JPG, PNG or WebP) or a CV (job application: PDF or Word), up to 5 MB. */
$attachment = null;
if (!empty($form['file'])) {
    $isCv = $form['file'] === 'cv';
    $what = $isCv ? 'CV' : 'photo';
    $f = $_FILES[$form['file']] ?? null;
    if ($f && ($f['error'] ?? UPLOAD_ERR_NO_FILE) !== UPLOAD_ERR_NO_FILE) {
        if ($f['error'] !== UPLOAD_ERR_OK || $f['size'] > 5 * 1024 * 1024) {
            fail(400, $isCv ? 'The CV could not be uploaded. Please use a PDF or Word file under 5 MB.' : 'The photo could not be uploaded. Please use a JPG or PNG under 2 MB.');
        }
        if ($isCv) {
            /* Check the file's first bytes, not just its name. */
            $head = (string) @file_get_contents($f['tmp_name'], false, null, 0, 8);
            $name = strtolower((string) ($f['name'] ?? ''));
            if (strncmp($head, '%PDF', 4) === 0) {
                [$ext, $mime] = ['pdf', 'application/pdf'];
            } elseif (strncmp($head, "PK\x03\x04", 4) === 0 && substr($name, -5) === '.docx') {
                [$ext, $mime] = ['docx', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
            } elseif (strncmp($head, "\xD0\xCF\x11\xE0", 4) === 0 && substr($name, -4) === '.doc') {
                [$ext, $mime] = ['doc', 'application/msword'];
            } else {
                fail(400, 'The CV must be a PDF or Word (.doc, .docx) file.');
            }
        } else {
            $info = @getimagesize($f['tmp_name']);
            $types = [IMAGETYPE_JPEG => 'jpg', IMAGETYPE_PNG => 'png', IMAGETYPE_WEBP => 'webp'];
            if (!$info || !isset($types[$info[2]])) {
                fail(400, 'The photo must be a JPG, PNG or WebP image.');
            }
            [$ext, $mime] = [$types[$info[2]], $info['mime']];
        }
        $dir = $storage . '/' . $formName . ($isCv ? '-cvs' : '-photos');
        if (!is_dir($dir)) {
            @mkdir($dir, 0750, true);
        }
        $path = $dir . '/' . $id . '.' . $ext;
        if (!move_uploaded_file($f['tmp_name'], $path)) {
            fail(500, 'The ' . $what . ' could not be saved.');
        }
        $attachment = ['path' => $path, 'name' => ($isCv ? 'cv-' : 'photo-') . $id . '.' . $ext, 'type' => $mime];
        $values[$form['file']] = basename($path);
    }
}

/* Keep a copy: one CSV file per form (opens in Excel). */
$csv = $storage . '/' . $formName . '.csv';
$isNew = !is_file($csv);
$fh = @fopen($csv, 'ab');
if (!$fh) {
    error_log('BKG form: cannot write ' . $csv);
    fail(500, 'The form could not be saved.');
}
flock($fh, LOCK_EX);
$columns = array_merge(['id', 'received'], array_keys($values));
if ($isNew) {
    fwrite($fh, "\xEF\xBB\xBF");
    fputcsv($fh, $columns);
}
$row = array_merge([$id, date('Y-m-d H:i:s')], array_values($values));
/* Stop spreadsheet formulas in visitors' text from running when the CSV is opened. */
$row = array_map(function ($v) { return preg_match('/^[=+\-@\t\r]/', (string) $v) ? "'" . $v : $v; }, $row);
fputcsv($fh, $row);
flock($fh, LOCK_UN);
fclose($fh);

/* Email the office. A failed email is logged; the submission is already saved. */
$to = $config['recipients'][$formName] ?? ($config['recipients']['default'] ?? '');
if ($to !== '') {
    $label = function (string $k): string {
        $k = preg_replace('/(?<=[a-z0-9])([A-Z])/', ' $1', $k);
        return ucfirst(str_replace(['-', '_'], ' ', $k));
    };
    $lines = [];
    foreach ($values as $k => $v) {
        if ($v === '' || ($form['file'] ?? '') === $k) {
            continue;
        }
        $lines[] = $label($k) . ': ' . $v;
    }
    $subjectLine = ($config['form_titles'][$formName] ?? $label($formName)) . ' – '
        . ($values['studentName'] ?? ($values['name'] ?? $id));
    $body = $subjectLine . "\n" . str_repeat('-', 40) . "\n" . implode("\n", $lines)
        . "\n\nReference: " . $id . "\nReceived: " . date('d M Y, h:i A') . "\nSent from the form on https://" . $host . "/\n";
    $replyTo = filter_var($values['email'] ?? '', FILTER_VALIDATE_EMAIL) ?: '';
    $sent = bkg_send_mail($config, $to, $subjectLine, $body, $replyTo, $attachment);
    if (!$sent) {
        error_log('BKG form: email failed for ' . $formName . ' ' . $id . ' (saved in ' . $csv . ')');
    }
}

/* Copy the submission to the Google Sheet, if one is set up. A failure is logged; the submission is already saved. */
$sheet = $config['google_sheet'] ?? [];
if (!empty($sheet['url'])) {
    $sheetValues = $values;
    if (!empty($form['file']) && array_key_exists($form['file'], $sheetValues)) {
        $sheetValues[$form['file']] = $attachment ? (($form['file'] === 'cv' ? 'CV' : 'Photo') . ' attached to the email (' . $attachment['name'] . ')') : '';
    }
    $titleOf = $config['form_titles'][$formName] ?? $formName;
    $ok = bkg_post_json((string) $sheet['url'], [
        'secret' => (string) ($sheet['secret'] ?? ''),
        'tab' => ($config['from_name'] ?? $host) . ' – ' . $titleOf,
        'site' => $host,
        'id' => $id,
        'received' => date('d M Y, h:i A'),
        'values' => $sheetValues,
    ]);
    if (!$ok) {
        error_log('BKG form: Google Sheet copy failed for ' . $formName . ' ' . $id);
    }
}

respond(200, ['ok' => true, 'id' => $id]);

/* ---------- Google Sheet ---------- */

/** POSTs JSON to the Apps Script web app (which answers with a redirect to the result). */
function bkg_post_json(string $url, array $data): bool
{
    $json = json_encode($data, JSON_UNESCAPED_UNICODE);
    if (function_exists('curl_init')) {
        $ch = curl_init($url);
        curl_setopt_array($ch, [
            CURLOPT_POST => true,
            CURLOPT_POSTFIELDS => $json,
            CURLOPT_HTTPHEADER => ['Content-Type: application/json'],
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_FOLLOWLOCATION => true,
            CURLOPT_POSTREDIR => 0,
            CURLOPT_CONNECTTIMEOUT => 5,
            CURLOPT_TIMEOUT => 12,
        ]);
        $out = curl_exec($ch);
        $code = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
        curl_close($ch);
        return $out !== false && $code < 400 && strpos((string) $out, '"ok":true') !== false;
    }
    $ctx = stream_context_create(['http' => [
        'method' => 'POST',
        'header' => "Content-Type: application/json\r\n",
        'content' => $json,
        'timeout' => 12,
        'follow_location' => 1,
    ]]);
    $out = @file_get_contents($url, false, $ctx);
    return $out !== false && strpos($out, '"ok":true') !== false;
}

/* ---------- Email ---------- */

function bkg_header_safe(string $s): string
{
    return trim(preg_replace('/[\r\n]+/', ' ', $s));
}

function bkg_encode_header(string $s): string
{
    return '=?UTF-8?B?' . base64_encode(bkg_header_safe($s)) . '?=';
}

/** Builds a MIME message and sends it through SMTP when configured, otherwise PHP's mail(). */
function bkg_send_mail(array $config, string $to, string $subject, string $text, string $replyTo, ?array $attachment): bool
{
    $fromAddr = bkg_header_safe((string) ($config['from_email'] ?? ''));
    $fromName = (string) ($config['from_name'] ?? 'Website');
    $recipients = array_values(array_filter(array_map('trim', explode(',', $to)), function ($a) {
        return (bool) filter_var($a, FILTER_VALIDATE_EMAIL);
    }));
    if (!$recipients || !filter_var($fromAddr, FILTER_VALIDATE_EMAIL)) {
        return false;
    }

    $boundary = 'bkg' . bin2hex(random_bytes(8));
    $headers = [
        'From: ' . bkg_encode_header($fromName) . ' <' . $fromAddr . '>',
        'MIME-Version: 1.0',
        'Date: ' . date('r'),
        'Message-ID: <' . bin2hex(random_bytes(12)) . '@' . substr(strrchr($fromAddr, '@'), 1) . '>',
    ];
    if ($replyTo !== '') {
        $headers[] = 'Reply-To: ' . bkg_header_safe($replyTo);
    }
    if ($attachment) {
        $headers[] = 'Content-Type: multipart/mixed; boundary="' . $boundary . '"';
        $body = "--$boundary\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n"
            . chunk_split(base64_encode($text))
            . "--$boundary\r\nContent-Type: " . $attachment['type'] . '; name="' . $attachment['name'] . "\"\r\n"
            . "Content-Transfer-Encoding: base64\r\nContent-Disposition: attachment; filename=\"" . $attachment['name'] . "\"\r\n\r\n"
            . chunk_split(base64_encode((string) file_get_contents($attachment['path'])))
            . "--$boundary--\r\n";
    } else {
        $headers[] = 'Content-Type: text/plain; charset=UTF-8';
        $headers[] = 'Content-Transfer-Encoding: base64';
        $body = chunk_split(base64_encode($text));
    }

    /* SMTP when a login is filled in (or for an unauthenticated test server); otherwise PHP's mail(). */
    $smtp = $config['smtp'] ?? [];
    if (!empty($smtp['host']) && (!empty($smtp['username']) || ($smtp['secure'] ?? '') === 'none')) {
        $all = array_merge(
            ['To: ' . implode(', ', $recipients), 'Subject: ' . bkg_encode_header($subject)],
            $headers
        );
        return bkg_smtp_send($smtp, $fromAddr, $recipients, implode("\r\n", $all) . "\r\n\r\n" . $body);
    }
    return @mail(implode(', ', $recipients), bkg_encode_header($subject), $body, implode("\r\n", $headers), '-f' . $fromAddr);
}

/** Minimal SMTP client: SSL (port 465) or STARTTLS (port 587), AUTH LOGIN. */
function bkg_smtp_send(array $smtp, string $from, array $to, string $message): bool
{
    $secure = strtolower((string) ($smtp['secure'] ?? 'ssl'));
    $port = (int) ($smtp['port'] ?? ($secure === 'ssl' ? 465 : 587));
    $target = ($secure === 'ssl' ? 'ssl://' : 'tcp://') . $smtp['host'] . ':' . $port;
    $ctx = stream_context_create(['ssl' => ['verify_peer' => true, 'verify_peer_name' => true]]);
    $s = @stream_socket_client($target, $errno, $errstr, 20, STREAM_CLIENT_CONNECT, $ctx);
    if (!$s) {
        error_log("BKG form: SMTP connect failed: $errstr ($errno)");
        return false;
    }
    stream_set_timeout($s, 20);
    $read = function () use ($s): string {
        $out = '';
        while (($line = fgets($s, 515)) !== false) {
            $out .= $line;
            if (strlen($line) < 4 || $line[3] === ' ') {
                break;
            }
        }
        return $out;
    };
    $cmd = function (string $c, array $ok) use ($s, $read): bool {
        if ($c !== '') {
            fwrite($s, $c . "\r\n");
        }
        $r = $read();
        if (!in_array((int) substr($r, 0, 3), $ok, true)) {
            error_log('BKG form: SMTP said ' . trim($r) . ' to ' . (stripos($c, 'AUTH') === 0 || strlen($c) > 60 ? '[hidden]' : $c));
            return false;
        }
        return true;
    };
    $hostName = gethostname() ?: 'localhost';
    $ok = $cmd('', [220]) && $cmd('EHLO ' . $hostName, [250]);
    if ($ok && $secure === 'tls') {
        $ok = $cmd('STARTTLS', [220])
            && stream_socket_enable_crypto($s, true, STREAM_CRYPTO_METHOD_TLSv1_2_CLIENT)
            && $cmd('EHLO ' . $hostName, [250]);
    }
    if ($ok && !empty($smtp['username'])) {
        $ok = $cmd('AUTH LOGIN', [334])
            && $cmd(base64_encode((string) $smtp['username']), [334])
            && $cmd(base64_encode((string) $smtp['password']), [235]);
    }
    $ok = $ok && $cmd('MAIL FROM:<' . $from . '>', [250]);
    foreach ($to as $rcpt) {
        $ok = $ok && $cmd('RCPT TO:<' . $rcpt . '>', [250, 251]);
    }
    if ($ok) {
        $ok = $cmd('DATA', [354]);
    }
    if ($ok) {
        /* Dot-stuffing: a line starting with "." gets a second one. */
        $message = preg_replace('/^\./m', '..', str_replace(["\r\n", "\n"], ["\n", "\r\n"], $message));
        $ok = $cmd($message . "\r\n.", [250]);
    }
    @fwrite($s, "QUIT\r\n");
    fclose($s);
    return $ok;
}
