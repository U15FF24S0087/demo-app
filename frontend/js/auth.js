const loginTab = document.getElementById('loginTab');
const registerTab = document.getElementById('registerTab');
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');
const loginMessage = document.getElementById('loginMessage');
const registerMessage = document.getElementById('registerMessage');

const showLogin = () => {
  loginTab.classList.add('active');
  registerTab.classList.remove('active');
  loginForm.classList.remove('hidden');
  registerForm.classList.add('hidden');
};

const showRegister = () => {
  loginTab.classList.remove('active');
  registerTab.classList.add('active');
  loginForm.classList.add('hidden');
  registerForm.classList.remove('hidden');
};

loginTab.addEventListener('click', showLogin);
registerTab.addEventListener('click', showRegister);

const apiBase = '';

const showMessage = (element, text, success = false) => {
  element.textContent = text;
  element.style.color = success ? 'var(--success)' : 'var(--danger)';
};

loginForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  loginMessage.textContent = '';
  const email = document.getElementById('loginEmail').value.trim();
  const password = document.getElementById('loginPassword').value.trim();

  if (!email || !password) {
    return showMessage(loginMessage, 'Please fill out both fields.');
  }

  try {
    const response = await fetch(`${apiBase}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    const data = await response.json();
    if (!response.ok) {
      return showMessage(loginMessage, data.message || 'Login failed.');
    }
    localStorage.setItem('demoAppToken', data.token);
    localStorage.setItem('demoAppUser', JSON.stringify(data.user));
    showMessage(loginMessage, 'Login successful! Redirecting...', true);
    setTimeout(() => {
      window.location.href = 'dashboard.html';
    }, 1000);
  } catch (error) {
    showMessage(loginMessage, 'Unable to connect to server.');
  }
});

registerForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  registerMessage.textContent = '';
  const name = document.getElementById('registerName').value.trim();
  const email = document.getElementById('registerEmail').value.trim();
  const password = document.getElementById('registerPassword').value.trim();

  if (!name || !email || !password) {
    return showMessage(registerMessage, 'Please complete all fields.');
  }

  if (password.length < 6) {
    return showMessage(registerMessage, 'Password must be at least 6 characters.');
  }

  try {
    const response = await fetch(`${apiBase}/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password })
    });
    const data = await response.json();
    if (!response.ok) {
      return showMessage(registerMessage, data.message || 'Registration failed.');
    }
    localStorage.setItem('demoAppToken', data.token);
    localStorage.setItem('demoAppUser', JSON.stringify(data.user));
    showMessage(registerMessage, 'Registration successful! Redirecting...', true);
    setTimeout(() => {
      window.location.href = 'dashboard.html';
    }, 1000);
  } catch (error) {
    showMessage(registerMessage, 'Unable to connect to server.');
  }
});
