// Initialize default admin account
if (!localStorage.getItem('accounts')) {
  const defaultAccounts = [{ username: 'admin', email: 'admin@brgy.com', password: '1234', role: 'admin' }];
  localStorage.setItem('accounts', JSON.stringify(defaultAccounts));
  localStorage.setItem('residents', JSON.stringify([]));
  localStorage.setItem('loginHistory', JSON.stringify([]));
}

// LOGIN SYSTEM
function login() {
  const username = document.getElementById('login-username').value.trim();
  const password = document.getElementById('login-password').value.trim();

  const accounts = JSON.parse(localStorage.getItem('accounts')) || [];
  const user = accounts.find(acc => acc.username === username && acc.password === password);

  if (user) {
    alert(`Welcome ${user.username}!`);
    localStorage.setItem('currentUser', JSON.stringify(user));

    // Save to login history
    const history = JSON.parse(localStorage.getItem('loginHistory')) || [];
    history.push({ username: user.username, date: new Date().toLocaleString() });
    localStorage.setItem('loginHistory', JSON.stringify(history));

    document.getElementById('login-section').classList.add('hidden');
    document.getElementById('signup-section').classList.add('hidden');
    document.getElementById('main-section').classList.remove('hidden');

    document.getElementById('welcome-text').innerText =
      `Welcome, ${user.role === 'admin' ? 'Admin' : 'User'} ${user.username}`;
  } else {
    alert('Invalid username or password!');
  }
}

// SIGNUP SYSTEM
function signup() {
  const username = document.getElementById('signup-username').value.trim();
  const email = document.getElementById('signup-email').value.trim();
  const password = document.getElementById('signup-password').value.trim();

  if (!username || !email || !password) {
    alert('Please fill in all fields.');
    return;
  }

  const accounts = JSON.parse(localStorage.getItem('accounts')) || [];
  if (accounts.find(acc => acc.username === username)) {
    alert('Username already exists!');
    return;
  }

  accounts.push({ username, email, password, role: 'user' });
  localStorage.setItem('accounts', JSON.stringify(accounts));
  alert('Account created successfully!');
  showLogin();
}

// ADD RESIDENT RECORD
function showAddForm() {
  const name = prompt('Enter resident full name:');
  if (!name) return;

  const age = prompt('Enter age:');
  const gender = prompt('Enter gender:');
  const birth = prompt('Enter date of birth:');
  const address = prompt('Enter full address:');
  const occupation = prompt('Enter occupation:');

  const residents = JSON.parse(localStorage.getItem('residents')) || [];
  residents.push({ name, age, gender, birth, address, occupation });
  localStorage.setItem('residents', JSON.stringify(residents));

  alert('Resident record saved successfully!');
}

// VIEW ALL RESIDENT RECORDS
function viewResidents() {
  const residents = JSON.parse(localStorage.getItem('residents')) || [];
  const output = document.getElementById('output');
  output.innerHTML = '<h3>Resident Records</h3>';

  if (residents.length === 0) {
    output.innerHTML += '<p>No records found.</p>';
    return;
  }

  residents.forEach((res, i) => {
    output.innerHTML += `
      <div>
        <strong>${i + 1}. ${res.name}</strong><br>
        Age: ${res.age}<br>
        Gender: ${res.gender}<br>
        Birth: ${res.birth}<br>
        Address: ${res.address}<br>
        Occupation: ${res.occupation}<hr>
      </div>`;
  });
}

// DELETE RESIDENT
function deleteResident() {
  const name = prompt('Enter the full name of the resident to delete:');
  let residents = JSON.parse(localStorage.getItem('residents')) || [];
  const index = residents.findIndex(r => r.name.toLowerCase() === name.toLowerCase());

  if (index !== -1) {
    residents.splice(index, 1);
    localStorage.setItem('residents', JSON.stringify(residents));
    alert('Record deleted successfully!');
  } else {
    alert('Resident not found.');
  }
}

// VIEW LOGIN HISTORY
function viewLoginHistory() {
  const history = JSON.parse(localStorage.getItem('loginHistory')) || [];
  const output = document.getElementById('output');
  output.innerHTML = '<h3>Login History</h3>';

  if (history.length === 0) {
    output.innerHTML += '<p>No login history yet.</p>';
    return;
  }

  history.forEach((log, i) => {
    output.innerHTML += `<p>${i + 1}. ${log.username} — ${log.date}</p>`;
  });
}

// LOGOUT
function logout() {
  localStorage.removeItem('currentUser');
  showLogin();
  alert('Logged out successfully!');
}

// UI HELPERS
function showSignup() {
  document.getElementById('login-section').classList.add('hidden');
  document.getElementById('signup-section').classList.remove('hidden');
}

function showLogin() {
  document.getElementById('signup-section').classList.add('hidden');
  document.getElementById('main-section').classList.add('hidden');
  document.getElementById('login-section').classList.remove('hidden');
}