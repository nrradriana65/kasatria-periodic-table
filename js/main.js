import { initAuth, signIn, signOut, getUserInfo } from './auth.js';
import { fetchPeople } from './sheets.js';
import { createScene } from './scene.js';
import { tableLayout, sphereLayout, helixLayout, gridLayout } from './layouts.js';

const loginScreen = document.getElementById('login-screen');
const app = document.getElementById('app');
const signInBtn = document.getElementById('google-signin');
const signOutBtn = document.getElementById('signout');
const errorEl = document.getElementById('login-error');
const userNameEl = document.getElementById('user-name');
const statusEl = document.getElementById('status');
const container = document.getElementById('container');

let view = null;          // NEW: remembers the 3D scene
let peopleCount = 0;      // NEW: how many cards there are

const layouts = {         // NEW: button name → layout function
  table: tableLayout,
  sphere: sphereLayout,
  helix: helixLayout,
  grid: gridLayout
};

function showError(message) {
  errorEl.textContent = message;
  errorEl.hidden = !message;
}

async function loadData() {
  statusEl.textContent = 'Loading data from Google Sheets…';
  try {
    const people = await fetchPeople();
    statusEl.textContent = '';
    peopleCount = people.length;                  
    view = createScene(container, people);     
    setActiveButton('table');   
  } catch (err) {
    statusEl.textContent = err.message;
  }
}

async function handleSignIn() {
  showError('');
  signInBtn.disabled = true;
  try {
    await signIn(); // called before any other await, so the popup isn't blocked
    const user = await getUserInfo();
    userNameEl.textContent = `Signed in as ${user.name}`;
    loginScreen.hidden = true;
    app.hidden = false;
    await loadData();
  } catch (err) {
    showError(err.message);
  } finally {
    signInBtn.disabled = false;
  }
}

function handleSignOut() {
  signOut();
  view?.destroy();      
  view = null;          
  userNameEl.textContent = '';
  statusEl.textContent = '';
  app.hidden = true;
  loginScreen.hidden = false;
}

signInBtn.addEventListener('click', handleSignIn);
signOutBtn.addEventListener('click', handleSignOut);

function setActiveButton(name) {
  document.querySelectorAll('#menu button').forEach((button) => {
    const isActive = button.dataset.layout === name;
    button.classList.toggle('active', isActive);
    button.setAttribute('aria-pressed', isActive);
  });
}

// NEW: every menu button flies the cards into its layout
document.querySelectorAll('#menu button').forEach((button) => {
  button.addEventListener('click', () => {
    const layout = layouts[button.dataset.layout];
    view?.transform(layout(peopleCount), 2000);
    setActiveButton(button.dataset.layout);
  });
});

// The button stays disabled until Google's library has loaded.
initAuth()
  .then(() => { signInBtn.disabled = false; })
  .catch((err) => showError(err.message));