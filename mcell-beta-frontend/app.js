'use strict';

// Demonstração apenas: os usuários existem em memória e somem ao recarregar a página.
// Não usar senhas reais. A autenticação real será implementada no back-end PHP.
const demoUsers = new Map();
let activeUsername = null;

const authView = document.getElementById('auth-view');
const welcomeView = document.getElementById('welcome-view');
const loginPanel = document.getElementById('login-panel');
const registerPanel = document.getElementById('register-panel');
const loginForm = document.getElementById('login-form');
const registerForm = document.getElementById('register-form');
const feedback = document.getElementById('feedback');
const loginTab = document.getElementById('tab-login');
const registerTab = document.getElementById('tab-register');

function showMessage(message = '', isError = false) {
  feedback.textContent = message;
  feedback.classList.toggle('is-error', isError);
}

function showTab(name) {
  const registering = name === 'register';
  loginTab.classList.toggle('is-active', !registering);
  registerTab.classList.toggle('is-active', registering);
  loginTab.setAttribute('aria-selected', String(!registering));
  registerTab.setAttribute('aria-selected', String(registering));
  loginPanel.hidden = registering;
  registerPanel.hidden = !registering;
  loginPanel.classList.toggle('is-hidden', registering);
  registerPanel.classList.toggle('is-hidden', !registering);
  showMessage();
}

function normalizeUsername(value) {
  return value.trim().toLowerCase();
}

function displayWelcome(username) {
  activeUsername = username;
  document.getElementById('welcome-username').textContent = username;
  authView.hidden = true;
  authView.classList.add('is-hidden');
  welcomeView.hidden = false;
  welcomeView.classList.remove('is-hidden');
  showMessage();
}

loginTab.addEventListener('click', () => showTab('login'));
registerTab.addEventListener('click', () => showTab('register'));
document.querySelectorAll('[data-switch]').forEach((button) => {
  button.addEventListener('click', () => showTab(button.dataset.switch));
});

registerForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const username = normalizeUsername(registerForm.elements.username.value);
  const password = registerForm.elements.password.value;

  if (!/^[a-z0-9._-]{3,32}$/.test(username)) {
    showMessage('O usuário deve ter de 3 a 32 caracteres: letras sem acento, números, ponto, traço ou sublinhado.', true);
    return;
  }
  if (password.length < 8) {
    showMessage('A senha de demonstração precisa ter pelo menos 8 caracteres.', true);
    return;
  }
  if (demoUsers.has(username)) {
    showMessage('Esse nome de usuário já foi cadastrado nesta demonstração.', true);
    return;
  }

  demoUsers.set(username, password);
  registerForm.reset();
  showTab('login');
  loginForm.elements.username.value = username;
  loginForm.elements.password.focus();
  showMessage('Conta de demonstração criada. Entre com o usuário e a senha escolhidos.');
});

loginForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const username = normalizeUsername(loginForm.elements.username.value);
  const password = loginForm.elements.password.value;

  if (!demoUsers.has(username) || demoUsers.get(username) !== password) {
    showMessage('Usuário ou senha incorretos. Crie uma conta de demonstração primeiro.', true);
    return;
  }

  loginForm.reset();
  displayWelcome(username);
});

document.getElementById('logout-button').addEventListener('click', () => {
  activeUsername = null;
  welcomeView.hidden = true;
  welcomeView.classList.add('is-hidden');
  authView.hidden = false;
  authView.classList.remove('is-hidden');
  loginForm.reset();
  showTab('login');
  showMessage('Você saiu da demonstração.');
});
