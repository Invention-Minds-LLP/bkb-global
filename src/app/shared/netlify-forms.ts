/**
 * Sends a form to Netlify Forms. Netlify finds each form at build time from the hidden
 * copies in index.html (same name, same fields); submissions then appear in the Netlify
 * dashboard and can be emailed to the school office. Posting to "/" keeps the request
 * on this site's own origin, as the Content-Security-Policy requires.
 */
export async function sendNetlifyForm(formName: string, values: Record<string, string>): Promise<boolean> {
  const body = new URLSearchParams({ 'form-name': formName, ...values });
  try {
    const res = await fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: body.toString(),
    });
    return res.ok;
  } catch {
    return false;
  }
}
