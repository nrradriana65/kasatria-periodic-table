import { CONFIG } from './config.js';
import { getAccessToken } from './auth.js';

// "$251,260.80" -> 251260.8. If Sheets already gives a number, keep it.
function parseMoney(value) {
  if (typeof value === 'number') return value;
  return Number(String(value).replace(/[^0-9.-]/g, '')) || 0;
}

// Trim also removes the hidden non-breaking spaces found in the CSV.
function clean(value) {
  return String(value ?? '').trim();
}

// Turn an API error status into a message a person can act on.
function explainError(status) {
  switch (status) {
    case 401: return 'Your sign-in has expired. Please sign out and sign in again.';
    case 403: return 'No access to the sheet. Check it is shared with you and that you allowed Google Sheets access when signing in.';
    case 404: return 'Spreadsheet not found. Check SPREADSHEET_ID in config.js.';
    default: return `Could not load the sheet (error ${status}).`;
  }
}

// Reads the sheet and returns an array of people:
// [{ name, photo, age, country, interest, netWorth }, ...]
export async function fetchPeople() {
  const range = encodeURIComponent(CONFIG.SHEET_RANGE);
  const url = `https://sheets.googleapis.com/v4/spreadsheets/${CONFIG.SPREADSHEET_ID}/values/${range}`
    + '?valueRenderOption=UNFORMATTED_VALUE'; // numbers come back as numbers, not "$1,234"

  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${getAccessToken()}` },
  });
  if (!res.ok) throw new Error(explainError(res.status));

  const { values = [] } = await res.json();
  const [headerRow = [], ...rows] = values;

  // Find each column by its header name, so column order doesn't matter.
  const headers = headerRow.map((h) => clean(h).toLowerCase());
  const col = (name) => {
    const index = headers.indexOf(name);
    if (index === -1) throw new Error(`Column "${name}" is missing from the sheet.`);
    return index;
  };
  const idx = {
    name: col('name'),
    photo: col('photo'),
    age: col('age'),
    country: col('country'),
    interest: col('interest'),
    netWorth: col('net worth'),
  };

  return rows
    .filter((row) => clean(row[idx.name]) !== '') // skip empty rows
    .map((row) => ({
      name: clean(row[idx.name]),
      photo: clean(row[idx.photo]),
      age: Number(row[idx.age]) || 0,
      country: clean(row[idx.country]),
      interest: clean(row[idx.interest]),
      netWorth: parseMoney(row[idx.netWorth]),
    }));
}
