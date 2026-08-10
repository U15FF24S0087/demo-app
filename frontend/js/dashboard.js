const token = localStorage.getItem('demoAppToken');
const userStorage = localStorage.getItem('demoAppUser');
const user = userStorage ? JSON.parse(userStorage) : null;
const userInfo = document.getElementById('userInfo');
const usersList = document.getElementById('usersList');
const updateForm = document.getElementById('updateForm');
const updateMessage = document.getElementById('updateMessage');
const logoutBtn = document.getElementById('logoutBtn');
const apiBase = '';

if (!token || !user) {
  window.location.href = 'auth.html';
}

const displayUserInfo = () => {
  userInfo.innerHTML = `
    <p><strong>Logged in as:</strong> ${user.name}</p>
    <p><strong>Email:</strong> ${user.email}</p>
  `;
};

const fetchUsers = async () => {
  try {
    const response = await fetch(`${apiBase}/users`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || 'Failed to load users.');
    }
    usersList.innerHTML = data.users
      .map(
        (item) => `
          <div class="user-card">
            <div>
              <p><strong>${item.name}</strong></p>
              <p>${item.email}</p>
            </div>
            <button type="button" data-userid="${item.id}">Delete</button>
          </div>`
      )
      .join('');

    document.querySelectorAll('[data-userid]').forEach((button) => {
      button.addEventListener('click', async () => {
        const userId = button.dataset.userid;
        if (!confirm('Delete this user?')) return;
        const result = await deleteUser(userId);
        if (result) fetchUsers();
      });
    });
  } catch (error) {
    usersList.innerHTML = `<p class="message">${error.message}</p>`;
  }
};

const deleteUser = async (id) => {
  try {
    const response = await fetch(`${apiBase}/delete/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` }
    });
    const data = await response.json();
    if (!response.ok) {
      showMessage(updateMessage, data.message || 'Unable to delete user.');
      return false;
    }
    showMessage(updateMessage, 'User deleted successfully.', true);
    return true;
  } catch (error) {
    showMessage(updateMessage, 'Unable to connect to server.');
    return false;
  }
};

const showMessage = (element, text, success = false) => {
  element.textContent = text;
  element.style.color = success ? 'var(--success)' : 'var(--danger)';
};

updateForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  updateMessage.textContent = '';
  const name = document.getElementById('updateName').value.trim();
  const email = document.getElementById('updateEmail').value.trim();
  const password = document.getElementById('updatePassword').value.trim();

  if (!name && !email && !password) {
    return showMessage(updateMessage, 'Add a new name, email, or password to update.');
  }

  try {
    const response = await fetch(`${apiBase}/update/${user.id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ name, email, password })
    });
    const data = await response.json();
    if (!response.ok) {
      return showMessage(updateMessage, data.message || 'Unable to update profile.');
    }
    showMessage(updateMessage, 'Profile updated successfully.', true);
    setTimeout(() => {
      window.location.reload();
    }, 1000);
  } catch (error) {
    showMessage(updateMessage, 'Unable to connect to server.');
  }
});

logoutBtn.addEventListener('click', () => {
  localStorage.removeItem('demoAppToken');
  localStorage.removeItem('demoAppUser');
  window.location.href = 'auth.html';
});

window.addEventListener('DOMContentLoaded', () => {
  displayUserInfo();
  fetchUsers();
});
