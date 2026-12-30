<?php
/**
 * Settings for api/form.php. Copy this file to hosting/school.config.php (school site) or
 * hosting/pu.config.php (PU College site) and fill it in; scripts/package-hosting.mjs puts it
 * into the upload as api/config.php. Those copies hold a password, so git ignores them.
 */
return [
    // Who receives each form. Several addresses: separate them with commas.
    'recipients' => [
        'default' => 'admissions@example.com',
        // School site:
        'admission-enquiry' => 'admissions@example.com',
        'contact' => 'info@example.com',
        'admission-application' => 'admissions@example.com',
        // PU College site:
        'pu-enquiry' => 'admissions@example.com',
        'pu-contact' => 'info@example.com',
        'pu-application' => 'admissions@example.com',
    ],

    // Subject line of each email.
    'form_titles' => [
        'admission-enquiry' => 'Campus visit request',
        'contact' => 'Website message',
        'admission-application' => 'Online application',
        'job-application' => 'Job application',   // bkgedu.in careers page
        'pu-enquiry' => 'PU admission enquiry',
        'pu-contact' => 'Website message',
        'pu-application' => 'PU online application',
    ],

    // The address emails come from. Use a mailbox on the website's own domain
    // (for example website@bkgglobalschool.com), created in the hosting control panel.
    'from_email' => 'website@example.com',
    'from_name' => 'BKG website',

    // Recommended: send through that mailbox's SMTP login, so emails don't land in spam.
    // Leave 'host' empty to use the server's built-in mail() instead.
    // Hostinger Email: smtp.hostinger.com, port 465, ssl, the full mailbox address and its password.
    // (If the domain's email is on Google Workspace instead: smtp.gmail.com, 465, ssl, and an app password.)
    'smtp' => [
        'host' => 'smtp.hostinger.com',
        'port' => 465,
        'secure' => 'ssl',       // 'ssl' for port 465, 'tls' for port 587
        'username' => '',        // the full email address, for example website@bkgglobalschool.com
        'password' => '',
    ],

    // Where submissions (CSV files and photos) are kept. Leave empty to use a folder next to
    // the website folder (outside public_html), so they can't be opened from the web.
    // Optional: copy every submission into a Google Sheet (see hosting/google-sheet/Code.gs and hosting/README.md).
    'google_sheet' => [
        'url' => '',     // the Apps Script web app URL ending in /exec
        'secret' => '',  // the same text as SECRET in Code.gs
    ],
    'storage_dir' => '',
];
