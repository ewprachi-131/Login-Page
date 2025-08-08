// Toggle password visibility
const togglePassword = document.getElementById('togglePassword');
const passwordField = document.getElementById('password');

// Toggle password visibility
togglePassword.addEventListener('click', function () {
  const type = passwordField.getAttribute('type') === 'password' ? 'text' : 'password';
  passwordField.setAttribute('type', type);

  //Toggle the eye icon
  this.classList.toggle('fa-eye-slash');
});

// Simple password validation
function validatePassword() {
  const password = passwordField.value;
  const errorMessage = document.getElementById('passwordError');

  // Basic validation checks
  if (password.length < 8) {
    errorMessage.textContent = "Password must be at least 8 characters.";
    return false;
  }

  if (!/[A-Z]/.test(password)) {
    errorMessage.textContent = "Password must include at least one uppercase letter.";
    return false;
  }

  if (!/[0-9]/.test(password)) {
    errorMessage.textContent = "Password must include at least one number.";
    return false;
  }

  if (!/[!@#$%^&*]/.test(password)) {
    errorMessage.textContent = "Password must include at least one special character.";
    return false;
  }

  errorMessage.textContent = ""; // Clear the error if valid
  return true;
}

// Attach validation to form submission
const form = document.querySelector('.login-form');
form.addEventListener('submit', function(event) {
  event.preventDefault(); // Prevent form submission for now

  if (validatePassword()) {
    // If password is valid, show an alert message
    alert('Login successful!');
  }
});
