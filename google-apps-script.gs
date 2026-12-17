/** THINKFIELD STUDIO — Google Sheets enquiry receiver
 * 1. Create a Google Sheet and open Extensions > Apps Script.
 * 2. Paste this entire file into Code.gs and save.
 * 3. Deploy > New deployment > Web app.
 *    Execute as: Me | Who has access: Anyone
 * 4. Copy the Web app URL ending in /exec into script.js as GOOGLE_SHEETS_WEB_APP_URL.
 */
const SHEET_NAME = 'Website Enquiries';
function doPost(e) {
  try {
    const data = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName(SHEET_NAME);
    if (!sheet) sheet = ss.insertSheet(SHEET_NAME);
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(['Timestamp', 'Name', 'Mobile', 'Email', 'Service', 'Project Details', 'Source']);
      sheet.setFrozenRows(1);
    }
    const clean = value => String(value || '').replace(/[\u0000-\u001F]/g, ' ').trim().slice(0, 5000);
    sheet.appendRow([
      new Date(), clean(data.name), clean(data.phone), clean(data.email),
      clean(data.service), clean(data.message), clean(data.source)
    ]);
    return ContentService.createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
