const form = document.getElementById('login-form');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const toggleBtn = document.getElementById('toggle-password');
const iconEye = document.getElementById('icon-eye');
const iconEyeOff = document.getElementById('icon-eye-off');
const status = document.getElementById('status');

toggleBtn.addEventListener('click', () => {
  const showing = passwordInput.type === 'text';
  passwordInput.type = showing ? 'password' : 'text';
  toggleBtn.setAttribute('aria-label', showing ? 'Show password' : 'Hide password');
  toggleBtn.setAttribute('aria-pressed', String(!showing));
  iconEye.hidden = !showing;
  iconEyeOff.hidden = showing;
  passwordInput.focus();
});

function setError(input, message) {
  const el = document.getElementById(`${input.id}-error`);
  el.textContent = message;
  input.classList.toggle('has-error', Boolean(message));
}

[nameInput, emailInput, passwordInput].forEach(input => {
  input.addEventListener('input', () => setError(input, ''));
});

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const password = passwordInput.value;

  let valid = true;
  if (name.length < 2) {
    setError(nameInput, 'Please enter your full name.');
    valid = false;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    setError(emailInput, 'Please enter a valid email address.');
    valid = false;
  }
  if (password.length < 6) {
    setError(passwordInput, 'Password must be at least 6 characters.');
    valid = false;
  }
  if (!valid) return;

  const state = loadState();
  state.investorName = name;
  state.investorEmail = email;
  localStorage.setItem(STATE_KEY, JSON.stringify(state));

  status.textContent = `Welcome, ${name.split(' ')[0]}! Taking you to S UP...`;
  setTimeout(() => { window.location.href = 'index.html'; }, 700);
});
