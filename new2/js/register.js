document.getElementById('register-form').addEventListener('submit', async function (e) {
  e.preventDefault();
  const form = e.target;
  const data = Object.fromEntries(new FormData(form));
  let message = '';

  // Validation
  if (!data.first_name || !data.last_name || !data.birthday || !data.disability || !data.address || !data.contact || !data.email || !data.password || !data.confirm_password) {
    message = 'Please fill all required fields.';
  } else if (data.password !== data.confirm_password) {
    message = 'Passwords do not match.';
  }

  if (message) {
    document.getElementById('register-message').innerText = message;
    return;
  }

  // Submit to PHP
  const response = await fetch('php/register.php', {
    method: 'POST',
    body: new FormData(form)
  });
  const result = await response.json();
  if (result.success) {
    alert('Registration successful! A confirmation email has been sent.');
    window.location.href = 'login.html';
  } else {
    document.getElementById('register-message').innerText = result.message || 'Registration failed.';
  }
});