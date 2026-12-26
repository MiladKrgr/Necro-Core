// ۱. انتخاب المان‌ها از قلمرو DOM
const loginForm = document.getElementById('formSection');
const usernameInput = document.getElementById('input-username');
const emailInput = document.getElementById('input-mail');
const passwordInput = document.getElementById('input-password');

// ۲. گوش دادن به رویداد سابمیت (Submit Event)
loginForm.addEventListener('submit', (event) => {
    // جلوگیری از رفرش شدن صفحه (خیلی حیاتی!)
    event.preventDefault();

    // ۳. استخراج داده‌ها (Extraction)
    const userData = {
        username: usernameInput.value,
        email: emailInput.value,
        password: passwordInput.value
    };

    // نمایش نتیجه در کنسول برای تست (مثل دیدن ردپای یک جادوگر!)
    console.log("💀 Necro-Login Attempted:", userData);

    // اینجا جاییه که بعداً باید به سرور (Backend) درخواست بفرستی
    alert(`Welcome back, ${userData.username}! Check the console for details.`);
});
