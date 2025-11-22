// Elements
const form = document.getElementById('contactForm');
const nameEl = document.getElementById('name');
const emailEl = document.getElementById('email');
const messageEl = document.getElementById('message');
const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const messageError = document.getElementById('messageError');
const formFeedback = document.getElementById('formFeedback');

// Simple email regex (good for basic validation)
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Validate single field, return boolean
function validateField() {
  let valid = true;

  // Name: not empty
  if (!nameEl.value.trim()) {
    nameError.textContent = 'Please enter your name.';
    valid = false;
  } else {
    nameError.textContent = '';
  }

  // Email: not empty + regex
  const emailVal = emailEl.value.trim();
  if (!emailVal) {
    emailError.textContent = 'Please enter your email.';
    valid = false;
  } else if (!emailRegex.test(emailVal)) {
    emailError.textContent = 'Please enter a valid email address.';
    valid = false;
  } else {
    emailError.textContent = '';
  }

  // Message: not empty, min length
  const msg = messageEl.value.trim();
  if (!msg) {
    messageError.textContent = 'Please write a message.';
    valid = false;
  } else if (msg.length < 10) {
    messageError.textContent = 'Message should be at least 10 characters.';
    valid = false;
  } else {
    messageError.textContent = '';
  }

  return valid;
}

// Real-time validation (optional)
[nameEl, emailEl, messageEl].forEach(el => {
  el.addEventListener('input', () => {
    validateField();
    formFeedback.textContent = '';
  });
});

// Prevent real submission and show feedback
form.addEventListener('submit', (e) => {
  e.preventDefault(); // prevent page reload
  const ok = validateField();
  if (!ok) {
    formFeedback.style.color = 'var(--danger)';
    formFeedback.textContent = 'Please fix the errors above.';
    return;
  }

  // On success — show message (no network call)
  formFeedback.style.color = 'var(--accent)';
  formFeedback.textContent = 'Thanks! Your message was validated successfully.';
  // Optionally reset form:
  form.reset();
  // Clear error texts:
  nameError.textContent = '';
  emailError.textContent = '';
  messageError.textContent = '';
});

// Reset behavior
document.getElementById('resetBtn').addEventListener('click', () => {
  nameError.textContent = '';
  emailError.textContent = '';
  messageError.textContent = '';
  formFeedback.textContent = '';
});
