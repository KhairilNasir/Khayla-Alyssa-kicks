/**
 * Backend Google Sheet untuk app Tendangan Khayla.
 * 1. Tukar FAMILY_CODE di bawah kepada kod rahsia korang.
 * 2. Deploy > New deployment > Web app
 *    Execute as: Me   |   Who has access: Anyone
 * 3. Salin link /exec dan tampal dalam app (Tetapan & backup).
 */
const FAMILY_CODE = 'tukar-kod-ini';
const SHEET_NAME = 'Rekod';
const HEAD = ['Tarikh', 'Mula kira', 'Gerakan ke-10', 'Minit untuk 10', 'Jumlah gerakan', 'Status', 'Masa setiap gerakan', 'Nota', 'Dikemaskini', 'JSON'];

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) {
    sh = ss.getSheets()[0];
    sh.setName(SHEET_NAME);
    if (sh.getLastRow() === 0) sh.appendRow(HEAD);
    sh.setFrozenRows(1);
    sh.getRange('A:A').setNumberFormat('@');
  }
  return sh;
}

function out_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function hm_(t) {
  return t ? Utilities.formatDate(new Date(t), 'Asia/Kuala_Lumpur', 'h:mm a') : '';
}

function doGet(e) {
  if ((e.parameter.code || '') !== FAMILY_CODE) return out_({ ok: false, error: 'Kod keluarga salah' });
  const sh = sheet_();
  const last = sh.getLastRow();
  if (last < 2) return out_({ ok: true, days: [] });
  const vals = sh.getRange(2, 10, last - 1, 1).getValues();
  const days = vals.map(r => { try { return JSON.parse(r[0]); } catch (x) { return null; } }).filter(Boolean);
  return out_({ ok: true, days: days });
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const body = JSON.parse(e.postData.contents);
    if (body.code !== FAMILY_CODE) return out_({ ok: false, error: 'Kod keluarga salah' });
    const d = body.day;
    if (!d || !/^\d{4}-\d{2}-\d{2}$/.test(d.date)) return out_({ ok: false, error: 'Data tak sah' });
    const kicks = Array.isArray(d.kicks) ? d.kicks : [];
    const tenth = kicks.length >= 10 ? kicks[9] : null;
    const row = [
      d.date,
      hm_(d.start),
      hm_(tenth),
      tenth && d.start ? Math.round((tenth - d.start) / 60000) : '',
      kicks.length,
      (!d.start ? 'Belum mula' : tenth ? 'Cukup 10' : 'Belum cukup 10') + (d.confirmed ? ' · disahkan ' + hm_(d.confirmed) : ''),
      kicks.map(hm_).join(' | '),
      d.note || '',
      new Date(d.updated || Date.now()),
      JSON.stringify(d)
    ];
    const sh = sheet_();
    const last = sh.getLastRow();
    let at = -1;
    if (last >= 2) {
      const dates = sh.getRange(2, 1, last - 1, 1).getDisplayValues();
      for (let i = 0; i < dates.length; i++) if (dates[i][0] === d.date) { at = i + 2; break; }
    }
    if (at > 0) {
      const old = sh.getRange(at, 10).getValue();
      try { if ((JSON.parse(old).updated || 0) > (d.updated || 0)) return out_({ ok: true, skipped: true }); } catch (x) {}
      sh.getRange(at, 1, 1, row.length).setValues([row]);
    } else {
      sh.appendRow(row);
    }
    return out_({ ok: true });
  } finally {
    lock.releaseLock();
  }
}
