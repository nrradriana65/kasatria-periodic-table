// All settings in one place. None of these are secrets:
// a Client ID is public by design, and the sheet is protected by Google sharing.
export const CONFIG = {
  CLIENT_ID: '838829167729-bd4hdu8c0h6qurl4rt4ki6r63gql61vr.apps.googleusercontent.com',

  SPREADSHEET_ID: '16YmeA14SHYcuGPBqRiJKmZmkOdjDlRFtadvkDl9Ct5M',
  // No tab name = Google uses the first tab. "A1:F" = columns A to F, every row.
  SHEET_RANGE: 'A1:F',

  // openid/email/profile -> lets us show the user's name
  // spreadsheets.readonly -> lets us read the sheet (Step 4)
  SCOPES: [
    'openid',
    'email',
    'profile',
    'https://www.googleapis.com/auth/spreadsheets.readonly',
  ].join(' '),
};
