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

    // Net worth colour thresholds
  NET_WORTH: {
    MID: 100000,   // orange from here
    HIGH: 200000,  // green from here
  },

  // Layout sizes. Change a number here, and the layout updates.
  LAYOUT: {
    table:  { columns: 20, cellWidth: 140, cellHeight: 180 },
    sphere: { radius: 900 },
    helix:  { radius: 1000, turnStep: 0.15, rise: 18 },
    grid:   { x: 5, y: 4, spacing: 300 },
  },
};
