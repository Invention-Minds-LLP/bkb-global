/**
 * BKG website forms → Google Sheet.
 *
 * Paste this into the spreadsheet's Apps Script editor (Extensions → Apps Script), set SECRET to the
 * same value as 'google_sheet' → 'secret' in api/config.php on the websites, then
 * Deploy → New deployment → Web app → Execute as: Me, Who has access: Anyone → copy the /exec URL
 * into 'google_sheet' → 'url' in api/config.php. Both websites can use the same spreadsheet.
 *
 * Each form gets its own tab (for example "BKG Global School – Online application"). New columns are
 * added automatically when a form gains a field. The website keeps its own copy of every submission,
 * so nothing is lost if the sheet is ever unreachable.
 */
const SECRET = 'CHANGE-ME';

function doPost(e) {
  let data;
  try {
    data = JSON.parse(e.postData.contents);
  } catch (err) {
    return reply({ ok: false, error: 'bad json' });
  }
  if (!data || data.secret !== SECRET) return reply({ ok: false, error: 'forbidden' });

  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const book = SpreadsheetApp.getActiveSpreadsheet();
    const tabName = String(data.tab || 'Website forms').replace(/[\[\]\*\?\/\\:]/g, ' ').slice(0, 95);
    const sheet = book.getSheetByName(tabName) || book.insertSheet(tabName);

    const fields = Object.assign({ Reference: data.id, Received: data.received, Website: data.site }, data.values || {});
    let header = sheet.getLastColumn() ? sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0] : [];
    const missing = Object.keys(fields).filter((k) => header.indexOf(k) === -1);
    if (missing.length) {
      header = header.concat(missing);
      sheet.getRange(1, 1, 1, header.length).setValues([header]).setFontWeight('bold');
      sheet.setFrozenRows(1);
    }
    // Text that starts with = + - @ is stored as plain text, never run as a formula.
    const row = header.map((k) => {
      const v = fields[k] === undefined || fields[k] === null ? '' : String(fields[k]);
      return /^[=+\-@]/.test(v) ? "'" + v : v;
    });
    sheet.appendRow(row);
    return reply({ ok: true });
  } finally {
    lock.releaseLock();
  }
}

function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
