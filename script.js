// ---- Simple localStorage "database" ----
const USERS_KEY = 'sc_users';
const CURRENT_USER_KEY = 'sc_current_user';

function getUsers() {
  try { return JSON.parse(localStorage.getItem(USERS_KEY)) || []; }
  catch { return []; }
}

function setUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function setCurrentUser(user) {
  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
}

function findUserByMobile(mobile) {
  return getUsers().find(u => u.mobile === mobile);
}

function isValidMobile(m) {
  return /^\d{10}$/.test((m || '').trim());
}

// ---- Attach handlers when DOM is ready ----
document.addEventListener('DOMContentLoaded', () => {
  const loginForm = document.getElementById('loginForm');
  const signupForm = document.getElementById('signupForm');

  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const mobile = document.getElementById('loginMobile').value.trim();
      const password = document.getElementById('loginPassword').value;

      if (!isValidMobile(mobile)) {
        alert('Please enter a valid 10-digit mobile number.');
        return;
      }
      if (!password) {
        alert('Please enter your password.');
        return;
      }

      const user = findUserByMobile(mobile);
      if (!user) {
        alert('No account found for this mobile. Please sign up.');
        return;
      }
      if (user.password !== password) {
        alert('Incorrect password. Try again.');
        return;
      }

      setCurrentUser({ mobile: user.mobile, username: user.username, email: user.email });
      alert(`Welcome back, ${user.username}!`);
      window.location.href = 'cart.html'; // change if your next page has a different name
    });
  }

  if (signupForm) {
    signupForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const mobile   = document.getElementById('signupMobile').value.trim();
      const username = document.getElementById('signupUsername').value.trim();
      const email    = document.getElementById('signupEmail').value.trim();
      const password = document.getElementById('signupPassword').value;
      const confirm  = document.getElementById('signupConfirm').value;

      if (!isValidMobile(mobile)) {
        alert('Please enter a valid 10-digit mobile number.');
        return;
      }
      if (!username || !email || !password || !confirm) {
        alert('Please fill in all fields.');
        return;
      }
      if (password.length < 6) {
        alert('Password must be at least 6 characters.');
        return;
      }
      if (password !== confirm) {
        alert('Passwords do not match.');
        return;
      }
      if (findUserByMobile(mobile)) {
        alert('An account with this mobile already exists. Please login.');
        return;
      }

      const users = getUsers();
      users.push({ mobile, username, email, password });
      setUsers(users);
      setCurrentUser({ mobile, username, email });

      alert(`Account created for ${username}!`);
      window.location.href = 'cart.html'; // change if your next page has a different name
    });
  }
});
