

const form = document.getElementById("form-section");
const usernameInput = document.getElementById("input-username");
const emailInput = document.getElementById("input-mail");
const passwordInput = document.getElementById("input-password");
const submitBtn = form.querySelector(".submit-btn");

document.addEventListener("DOMContentLoaded", () => {
  const savedName = localStorage.getItem("username");
  const savedEmail = localStorage.getItem("email");
  console.log(savedName);
  console.log(savedEmail);
  if (savedName) usernameInput.value = savedName;
  if (savedEmail) emailInput.value = savedEmail;
  
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const username = usernameInput.value.trim();
    const email = emailInput.value.trim();
    const password = passwordInput.value;
    console.log("client info", username, email);

    localStorage.setItem("username", username);
    localStorage.setItem("email", email);
  });
});
