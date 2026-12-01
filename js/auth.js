import { CONFIG } from './config.js';

let accessToken = null;

// Load Google Identity Services (GIS) and resolve once it is ready,
// so we never call `google.accounts...` before it exists.
export function initAuth() {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.onload = resolve;
    script.onerror = () => reject(new Error('Could not load Google sign-in. Check your connection.'));
    document.head.appendChild(script);
  });
}

// Opens Google's "Choose an account" popup and resolves with an access token.
// Must be called directly from a click, otherwise browsers block the popup.
export function signIn() {
  return new Promise((resolve, reject) => {
    const tokenClient = google.accounts.oauth2.initTokenClient({
      client_id: CONFIG.CLIENT_ID,
      scope: CONFIG.SCOPES,
      callback: (response) => {
        if (response.error) {
          reject(new Error(response.error_description || response.error));
          return;
        }
        accessToken = response.access_token;
        resolve(accessToken);
      },
      error_callback: (err) => {
        const message = err.type === 'popup_closed'
          ? 'The sign-in window was closed before finishing.'
          : 'Sign-in failed. Please try again.';
        reject(new Error(message));
      },
    });

    tokenClient.requestAccessToken({ prompt: 'select_account' });
  });
}

// Uses the token to ask Google who just signed in.
export async function getUserInfo() {
  const res = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  if (!res.ok) throw new Error('Signed in, but could not read your Google profile.');
  return res.json(); // { name, email, picture, ... }
}

export function getAccessToken() {
  return accessToken;
}

// Revoking the token means the next sign-in starts fresh.
export function signOut() {
  if (accessToken) google.accounts.oauth2.revoke(accessToken, () => {});
  accessToken = null;
}
