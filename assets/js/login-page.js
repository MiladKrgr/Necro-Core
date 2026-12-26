const form = document.getElementById("form-section");
const usernameInput = document.getElementById("input-username");
const emailInput = document.getElementById("input-mail");
const passwordInput = document.getElementById("input-password");
const submitBtn = form.querySelector(".submit-btn");

// محل نمایش پیام
const message = document.createElement("p");
message.setAttribute("role", "status");
form.querySelector(".button-group").before(message);

function showMessage(text, color) {
    message.textContent = text;
    message.style.color = color;
}

form.addEventListener("submit", (event) => {
    event.preventDefault(); // جلوگیری از رفرش صفحه

    const username = usernameInput.value.trim();
    const email = emailInput.value.trim();
    const password = passwordInput.value;

    if (username.length < 3) {
        showMessage("Username must be at least 3 characters.", "crimson");
        usernameInput.focus();
        return;
    }

    if (password.length < 8) {
        showMessage("Password must be at least 8 characters.", "crimson");
        passwordInput.focus();
        return;
    }

    submitBtn.disabled = true;
    showMessage("Logging in...", "gray");

    // شبیه‌سازی درخواست به سرور
    setTimeout(() => {
        showMessage(`Welcome, ${username}!`, "seagreen");
        console.log("Login data:", { username, email });
        submitBtn.disabled = false;
        form.reset();
    }, 1000);
});