/**
 * Sends the site's forms (visit enquiry, contact, online application).
 *
 * - On the Netlify test sites (*.netlify.app) they go to Netlify Forms, which finds each form at build
 *   time from the hidden copies in index.html (same name, same fields).
 * - Everywhere else (the school's own hosting) they go to /api/form.php, which emails them to the office
 *   and keeps a copy on the server. See hosting/README.md.
 *
 * Both endpoints are on this site's own origin, as the Content-Security-Policy requires.
 */
function formEndpoint(): string {
  const host = typeof location !== 'undefined' ? location.hostname : '';
  return host.endsWith('.netlify.app') ? '/' : '/api/form.php';
}

export async function sendNetlifyForm(formName: string, values: Record<string, string>): Promise<boolean> {
  const body = new URLSearchParams({ 'form-name': formName, ...values });
  try {
    const res = await fetch(formEndpoint(), {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: body.toString(),
    });
    return res.ok;
  } catch {
    return false;
  }
}

/** Same as sendNetlifyForm, as multipart data so a file (the student's photo) can go with it. */
export async function sendNetlifyFormWithFiles(formName: string, values: Record<string, string | File>): Promise<boolean> {
  const body = new FormData();
  body.append('form-name', formName);
  for (const [k, v] of Object.entries(values)) body.append(k, v);
  try {
    const res = await fetch(formEndpoint(), { method: 'POST', body });
    return res.ok;
  } catch {
    return false;
  }
}
