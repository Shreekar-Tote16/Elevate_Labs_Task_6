const form = document.getElementById("contactForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");
const successMessage = document.getElementById("successMessage");

form.addEventListener("submit", function(e) {
  e.preventDefault(); // prevent default submission

  let isValid = true;

  // Clear previous messages
  successMessage.textContent = "";
  document.querySelectorAll(".error-message").forEach(el => el.textContent = "");

  // Name validation
  if (nameInput.value.trim() === "") {
    showError(nameInput, "Name cannot be empty");
    isValid = false;
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (emailInput.value.trim() === "") {
    showError(emailInput, "Email cannot be empty");
    isValid = false;
  } else if (!emailRegex.test(emailInput.value.trim())) {
    showError(emailInput, "Enter a valid email address");
    isValid = false;
  }

  // Message validation
  if (messageInput.value.trim() === "") {
    showError(messageInput, "Message cannot be empty");
    isValid = false;
  }

  // If all valid
  if (isValid) {
    successMessage.textContent = "Form submitted successfully!";
    form.reset();
  }
});

function showError(input, message) {
  const errorEl = input.nextElementSibling;
  errorEl.textContent = message;
}
