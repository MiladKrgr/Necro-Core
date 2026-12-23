// __________________________________________________________

// انتخابگر های DOM (DOM Elements & Selectors)

// __________________________________________________________


/* ==========================================================================
   ۱. المان‌های بخش هدر (Header) و هیرو (Hero Section)
   هدف: دسترسی به بخش‌های متنی و دکمه‌های اصلی بالای صفحه برای تغییرات داینامیک
   ========================================================================== */

// دکمه اصلی هدر سایت برای اکشم خاص یا هدایت
const headerBtn = document.getElementById('header-action-btn');

// تایتل هیرو بالای صفحه : با کلیک بر روی دکمه آپدیت میشود 
const heroTitle = document.getElementById('hero-title');

// توضیحات هیرو : با کلیک بر روی دکمه هدر اکشن آپدیت میشود 
const heroDesc = document.getElementById('hero-desc');

// بج (‌نشان بالای صفحه) : با کلیک بر روی هدر اکشن آپدیت میشود 
const badgeActive = document.getElementById('badge');

/* ==========================================================================
المان های بخش ترمینال پایین صفحه و بخش انجکشن و دکمه های مربوط به تزریق المان به DOM  (Terminal Screen) (lab Input)
هدف : انتقال نوشته ها درون اینپوت به صفحه مشکی رنگ ترمینال + حذف آنها و انتقال API به صفحه مشکی 
========================================================================== */

// صفحه مشکی ترمینال جایی که داده ها از اینپوت به آن انتقال پیدا میکنند ( با استفاده از دکمه ها )
const terminal = document.getElementById('terminal-screen');

// دکمه انتقال ( تزریق ) به ترمینال اسکرین 
const injectBtn = document.getElementById('inject-btn');

// اینپوت انتقال به ترمینال اسکرین
const labInput = document.getElementById('lab-input');

// دکمه پاکسازی حذف داده ها از ترمینال اسکرین
const purgeBtn = document.getElementById('clear-term-btn');

// دکمه شبیه‌سازی درخواست API و چاپ ریسپانس تستی در ترمینال
const fetchBtn = document.getElementById('fetch-sim-btn');


/* ==========================================================================
بخش گالری عکس های عمودی و افقی (Vertical - Horizontal Carousel)
هدف : ساختن یه گالری از عکس های عمودی افقی + فیلتر عکس ها بر اساس نوع عکس ( عمودی یا افقی )
========================================================================== */

// لیست تمام دکمه‌های فیلتر (چون چنتاست: همه، عمودی، افقی)
const filterBtn = document.querySelectorAll('.filter-btn');

// لیست تمام کارت‌های عکس در سیستم گرید که قراره بر اساس فیلتر مخفی یا ظاهر بشن
const gridItem = document.querySelectorAll('.grid-item');


// کانتینر اصلی کل صفحات سایت؛ هدف: تارگت اصلی برای اعمال کلاس تم (dark-mode) و متغیرهای CSS
const siteWrapper = document.querySelector('.site-wrapper');

// دکمه آیکون تغییر تم (خورشید/ماه)؛ با کلیک، کلاس dark-mode روی siteWrapper سوئیچ می‌شود
const themeSwitch = document.querySelector('.theme-switch');



/* ==========================================================================
بخش مربوط به هیرو اسلایدر (Hero Slider)
هدف : کنترل اسلایدر اصلی با دکمه‌ها (Prev/Next)، دات‌های ناوبری، و جابه‌جایی خودکار (Autoplay)
========================================================================== */

// لیست تک‌تک اسلایدها؛ برای اضافه یا حذف کردن کلاس active و تغییر میزان شفافیت (Opacity)
const sliders = document.querySelectorAll('.slide');

// ریل متحرک اسلایدر؛ المانی که با تغییر translateX جابه‌جا می‌شود و عکس‌ها را حرکت می‌دهد
const sliderTrack = document.querySelector('.slider-track');

// کانتینر اصلی اسلایدر؛ هدف: تشخیص ورود/خروج موس (Hover) برای متوقف کردن یا ادامه Autoplay
const sliderContainer = document.getElementById('hero-slider');

// دکمه بازگشت به اسلاید قبلی
const prevSlider = document.getElementById('slider-prev');

// دکمه رفتن به اسلاید بعدی
const nextSlider = document.getElementById('slider-next');

// دات‌ها (نقاط پایین اسلایدر) برای پریدن مستقیم به یک اسلاید خاص
const dots = document.querySelectorAll('.dot');


/* ==========================================================================
بخش کاروسل افقی بی‌نهایت (Horizontal Infinite Carousel)
هدف: نمایش کارت‌ها به صورت اسکرول افقی مداوم و نرم، همراه با دکمه‌های پرش دستی
========================================================================== */

// ریل افقی کارت‌ها؛ برای اسکرول مداوم (scrollLeft) و کپی کردن کارت‌ها جهت حلقه بی‌نهایت
const track = document.getElementById('h-carousel-track');

// دکمه بازگشت دستی؛ حرکت دادن ریل به اندازه یک قدم (Step) به سمت عقب
const prevBtn = document.getElementById('h-prev');

// دکمه رفتن دستی؛ حرکت دادن ریل به اندازه یک قدم (Step) به سمت جلو
const nextBtn = document.getElementById('h-next');

/* ==========================================================================
بخش سیستم دستاوردها و مأموریت‌ها (Achievements & Progress System)
هدف: نمایش کارت‌های اهداف، مدیریت وضعیت تیک‌زدن‌ها (Completed)، و آپدیت زنده نوار پیشرفت
========================================================================== */

// کانتینر اصلی گرید؛ جایی که ۵ ماموریت (achieveCriteriaData) به صورت کارت‌های آکاردئونی درونش رندر می‌شوند
const criteriaContainer = document.getElementById('criteria-grid');

// نوار داخلی پرشونده (Fill)؛ مقدار عرض (width) آن به صورت درصدی بر اساس پیشرفت کاربر آپدیت می‌شود
const progressFill = document.getElementById('achieve-progress-fill');

// متنی که تعداد کل ماموریت‌های انجام شده را نمایش می‌دهد (مثلاً: 3 / 5 Completed)
const progressText = document.getElementById('achieve-progress-text');

/* ==========================================================================
بخش کاروسل عمودی بی‌نهایت (Vertical Monolith Carousel)
هدف: حرکت نرم و خودکار کارت‌ها به سمت بالا با requestAnimationFrame، پشتیبانی از Wheel موس و دکمه‌های ناوبری دستی
========================================================================== */

// ریل عمودی کارت‌ها؛ المانی که با translateY(-currentY px) به بالا حرکت کرده و کارت‌هایش کلون (Clone) می‌شوند
const vTrack = document.getElementById('v-carousel-track');

// دکمه پرش به عقب؛ اسکرول دستی ریل به اندازه ارتفاع یک کارت به سمت پایین (عقب)
const vPrevBtn = document.getElementById('v-prev');

// دکمه پرش به جلو؛ اسکرول دستی ریل به اندازه ارتفاع یک کارت به سمت بالا (جلو)
const vNextBtn = document.getElementById('v-next');

// کانتینر والد ریل عمودی؛ جهت گوش دادن به رویدادهای hover (توقف حرکت) و چرخ موس (Wheel Scroll)
const vWrapper = document.querySelector('.vertical-carousel-wrapper');


/* ==========================================================================
دیتای دکمه هدر (Header Btn)
هدف : تغییر وضعیت هدر تایتل و هدر دسکریپشن با کلیک روی دکمه هدر
========================================================================== */
const armyStatus = {
    commander: 'Wilad',
    unitCount: 500,
    status: 'Ready'
};

// دریافت آخرین وضعیت ذخیره‌شده ارتش سایه از حافظه مرورگر
const savedStatus = localStorage.getItem('savedArmyStatus');


/* ==========================================================================
دیتای شبیه سازی API (Mock Data / Shadow Soldiers)
هدف : تست و چاپ ریسپانس توی ترمینال
========================================================================== */
const myCustomData = [{
        id: 1,
        title: "Igris The Bloodred",
        role: "Commander",
        image: "assets/img/IgrisTheBloodRed.jfif",
        stats: "ATK: 940 | DEF: 820"
    },
    {
        id: 2,
        title: "Beru The Ant King",
        role: "Ant King",
        image: "assets/img/BeruTheAntKing.jfif",
        stats: "ATK: 650 | DEF: 1200"
    },
    {
        id: 3,
        title: "Tusk The Shaman",
        role: "Dark Shaman",
        image: "assets/img/TuskTheDarkShaman.jfif",
        stats: "ATK: 810 | DEF: 700"
    }
];

/* ==========================================================================
دیتای ساختار یافته معموریت ها و دستاورد ها (Achievement Critiria Data)
توجه: این آبجکت شامل شاخص‌های کلیدی توسعه فردی و حرفه‌ای است و ساختار آن دست‌نخورده باقی می‌ماند.
========================================================================== */

const achieveCriteriaData = [{
        id: 'crit_fe',
        name: 'Expert In Front-End',
        rewardTitle: 'JS Sorcerer',
        subTasks: [
            'Monthly Income: 100M Tomans',
            'Mastering Js,Ts,& React Ecosystem',
            'Skip 3 production-Grade Web Applications'
        ]
    },
    {
        id: 'crit_bb',
        name: 'The IronMan',
        rewardTitle: 'The Iron Beast',
        subTasks: [
            'Reach 93kg Bodyweight at 12% Body Fat',
            'Skeletal Muscle Mass (SMM) Above 44kg',
            '150-Day Zero-Cheat Nutrition & Training Streak'
        ]
    },
    {
        id: 'crit_cal',
        name: 'Defiance of Earth',
        rewardTitle: 'Gravity Defier',
        subTasks: [
            '100 Handstand Push-ups (Strict Form)',
            '1,000 Clean Dead-Hang Pull-ups Volume',
            'Flawless Body Control & Joint Mobility Mastery'
        ]
    },
    {
        id: 'crit_man',
        name: 'High-Value Man',
        rewardTitle: 'The Anchor',
        subTasks: [
            'Build an Unshakable Emotional & Life Anchor with Yasaman',
            'Impenetrable Financial & Mental Shield for Family',
            'Zero Tolerance for Indecision & Emotional Drift'
        ]
    },
    {
        id: 'crit_ocd',
        name: 'Rep Apart The Inner Demon',
        rewardTitle: 'The War Within',
        subTasks: [
            'The 100-Day Zero-Reset Streak (No Mental/Task Restarts)',
            'Extinction of Name-Lock & Paralyzing Mental Loops',
            'The Frictionless Launch: Take Action in Under 60s'
        ]
    }
];

/* ==========================================================================
متغیرهای وضعیت برنامه (Application State Variables)
========================================================================== */

// شناسه تایمر جهت متوقف کردن یا اجرای دوباره چرخه‌ها
let timerID = null;

// ایندکس اسلاید فعال در هیرو اسلایدر (شروع از اولین اسلاید)
let currentSlide = 0;

// شناسه اینتروال برای تعویض خودکار اسلایدهای هیرو
let slideInterval = null;

// شناسسه ماموریتی که در حال حاضر آکاردئون آن باز است (null یعنی همه بسته هستند)
let activeCriteriaId = null;

// وضعیت تکمیل ماموریت‌ها که از حافظه مرورگر خوانده می‌شود تا با رفرش صفحه ریست نشود
let completedCriteria = JSON.parse(localStorage.getItem('savedAchievementStatus')) || {};



/* ==========================================================================
بخش توابع و شرط ها عملگرها (Functions & Conditionals & EventListeners)
========================================================================== */

/* --------------------------------------------------------------------------
مدیریت وضعیت المان های ارتش سایه در هدر (Shadow Army State Management)
هدف : تغییر وضعیت بین حالت بیداری (Awakened) و غیر فعال کردن (DisActived) و ذخیره آن در (LocalStorage)
-------------------------------------------------------------------------- */

// اعمال استایل و متن وضعیت بیداری به هدر صفحه
function applyAwakenedState() {
    headerBtn.textContent = 'Awakened';
    heroTitle.textContent = `${armyStatus.commander} Welcome To Our Army , Units ${armyStatus.unitCount} , Ready`;
    heroDesc.textContent = `${armyStatus.commander} Is Joined The Game ,Iron Discipline Shows Up`;
    badgeActive.textContent = 'Frozen Arc : Activated';

    heroTitle.classList.remove('is-not-ready');
    heroTitle.classList.add('is-awakened');
    heroDesc.classList.add('is-awakened');
    headerBtn.classList.remove('btn-not-ready');
    headerBtn.classList.add('btn-awakened');
    badgeActive.classList.remove('badge-deactivated');
    badgeActive.classList.add('badge-awakened');
}

// اعمال استایل و متن وضعیت غیرفعال/آماده نبودن به هدر صفحه 
function applyDeactivatedState() {
    heroTitle.textContent = 'Player Is Not Ready Yet';
    headerBtn.textContent = 'Not Awakened';
    heroDesc.textContent = 'Player Is Offline ...';
    badgeActive.textContent = 'Frozen Arc : Deactive';

    heroTitle.classList.remove('is-awakened');
    heroTitle.classList.add('is-not-ready');
    heroDesc.classList.remove('is-awakened');
    headerBtn.classList.remove('btn-awakened');
    headerBtn.classList.add('btn-not-ready');
    badgeActive.classList.remove('badge-awakened');
    badgeActive.classList.add('badge-deactivated');
}

// همگام سازی وضعیت اولیه با مقدار ذخیره شده در مرورگر
if (savedStatus) {
    armyStatus.status = savedStatus;

    if (savedStatus === 'Not Ready') {
        applyAwakenedState();
    }
}

// رویداد کلیک دکمه هدر برای تغییر وضعیت ارتش
headerBtn.addEventListener('click', function () {
    if (armyStatus.status === 'Ready') {
        applyAwakenedState();
        armyStatus.status = 'Not Ready';
        localStorage.setItem('savedArmyStatus', 'Not Ready');
    } else {
        applyDeactivatedState();
        armyStatus.status = 'Ready';
        localStorage.setItem('savedArmyStatus', 'Ready');
    }
});


/* --------------------------------------------------------------------------
2. تغییر تم سایت (Theme Switcher)
هدف : فعال/غیرفعال کردن حالت دارک مود با تاگل کردن کلاس روی کانتینر اصلی
-------------------------------------------------------------------------- */
themeSwitch.addEventListener('click', function (e) {
    e.preventDefault();
    siteWrapper.classList.toggle('dark-mode');
});

/* --------------------------------------------------------------------------
3. ترمینال و تزریق المان (Terminal Screen & DOM Injection)
هدف : اضافه کردن متن اینپوت به صفحه ترمینال با کلیک یا کلید Enter و دکمه پاکسازی
-------------------------------------------------------------------------- */

// تزریق متن به ترمینال
injectBtn.addEventListener('click', function () {
    const textInput = labInput.value.trim();
    if (textInput === "") return;

    const newText = document.createElement('p');
    newText.textContent = textInput;
    terminal.appendChild(newText);
    labInput.value = "";
});


// ارسال با اینتر
labInput.addEventListener('keydown', function (event) {
    if (event.key === "Enter") {
        injectBtn.click();
    }
});

// پاکسازی تمام خروجی‌های ترمینال
purgeBtn.addEventListener('click', function () {
    terminal.innerHTML = "";
});

/* --------------------------------------------------------------------------
4. فیلتر گالری تصاویر (Visuals Grid Filter)
هدف : فیلتر کردن تصاویر گرید بر اساس دیتا-اتریبیوت (همه، افقی یا عمودی)
-------------------------------------------------------------------------- */
filterBtn.forEach(button => {
    button.addEventListener('click', () => {
        const filterValues = button.getAttribute('data-filter');

        gridItem.forEach(item => {
            if (filterValues === "all" || item.dataset.type === filterValues) {
                item.style.opacity = "1";
                item.style.filter = "none";
            } else {
                item.style.opacity = "0.1";
                item.style.filter = "grayscale(100%)";
            }
        });
    });
});

/* --------------------------------------------------------------------------
5. شمارش معکوس و تایمر (Countdown Timer Engine)
هدف : محاسبه زمان باقیمانده تا تارگت، ذخیره استیت در LocalStorage و کنترل شروع/مکث
-------------------------------------------------------------------------- */
function updateDisplay() {
    const targetDate = new Date("2027-05-15T00:00:00").getTime();
    const nowadays = new Date().getTime();
    const diffDate = targetDate - nowadays;

    const diffDateResult = Math.floor(diffDate / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diffDate % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diffDate % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diffDate % (1000 * 60)) / 1000);

    document.getElementById('days-val').textContent = diffDateResult;
    document.getElementById('hours-val').textContent = hours;
    document.getElementById('minutes-val').textContent = minutes;
    document.getElementById('seconds-val').textContent = seconds;
}

function startTimer() {
    if (timerID !== null) return;
    updateDisplay();
    timerID = setInterval(updateDisplay, 1000);
    localStorage.setItem('timerRunning', 'true');
}

function pauseTimer() {
    clearInterval(timerID);
    timerID = null;
    localStorage.removeItem('timerRunning');
}

// بررسی فعا بودن تایمر هنگام بارگذاری صفحه
window.onload = function () {
    if (localStorage.getItem('timerRunning') === "true") {
        startTimer();
    }
};

document.getElementById('timer-start-btn').addEventListener('click', startTimer);
document.getElementById('timer-pause-btn').addEventListener('click', pauseTimer);


/* --------------------------------------------------------------------------
6. اسلایدر هیرو (Hero Carousel Engine)
هدف : جابه‌جایی اسلایدها با ترنسلیت افقی، پشتیبانی از دات‌ها، دکمه‌ها و حرکت خودکار
-------------------------------------------------------------------------- */
function showSlides(index) {
    sliderTrack.style.transform = `translateX(-${index * 100}%)`;
    updateDots(index);
}

function nextSlide() {
    currentSlide++;
    if (currentSlide >= sliders.length) {
        currentSlide = 0;
    }
    showSlides(currentSlide);
}

function prevSlide() {
    currentSlide--;
    if (currentSlide < 0) {
        currentSlide = sliders.length - 1;
    }
    showSlides(currentSlide);
}

function startAutoSlide() {
    if (slideInterval !== null) return;
    slideInterval = setInterval(nextSlide, 5000);
}

function updateDots(index) {
    dots.forEach(dot => dot.classList.remove('active'));
    if (dots[index]) dots[index].classList.add('active');
}

startAutoSlide();

// توقف اسلاید خودکار هنگام هاور موس روی کانتینر
if (sliderContainer) {
    sliderContainer.addEventListener('mouseenter', () => {
        clearInterval(slideInterval);
        slideInterval = null;
    });

    sliderContainer.addEventListener('mouseleave', () => {
        startAutoSlide();
    });
}

if (nextSlider) nextSlider.addEventListener('click', nextSlide);
if (prevSlider) prevSlider.addEventListener('click', prevSlide);

dots.forEach(dot => {
    dot.addEventListener('click', (e) => {
        currentSlide = Number(e.target.dataset.index);
        showSlides(currentSlide);
    });
});

/* --------------------------------------------------------------------------
7. کاروسل بی‌نهایت افقی (Horizontal Infinite Carousel)
هدف : اسکرول خودکار و پیوسته کارت‌ها با تکنیک کلون و انیمیشن فریم، کنترل دستی با دکمه‌ها
-------------------------------------------------------------------------- */
if (track) {
    const cards = Array.from(track.children);
    cards.forEach(card => {
        const clone = card.cloneNode(true);
        track.appendChild(clone);
    });

    let speed = 1;
    let isPaused = false;
    let resumeTimeout = null;

    function animate() {
        if (!isPaused) {
            track.scrollLeft += speed;
            const maxScroll = track.scrollWidth / 2;

            if (track.scrollLeft >= maxScroll) {
                track.scrollLeft -= maxScroll;
            }
        }
        requestAnimationFrame(animate);
    }

    requestAnimationFrame(animate);

        // توقف اسکرول با هاور روی ترَک

    track.addEventListener('mouseenter', () => {
        isPaused = true;
    });
    track.addEventListener('mouseleave', () => {
        isPaused = false;
    });

    const step = 340;

    // هدایت دستی ترَک به چپ یا راست
    function handleManualScroll(direction) {
        isPaused = true;
        clearTimeout(resumeTimeout);

        track.scrollBy({
            left: direction * step,
            behavior: 'smooth'
        });

        setTimeout(() => {
            const maxScroll = track.scrollWidth / 2;
            if (track.scrollLeft >= maxScroll) {
                track.scrollLeft -= maxScroll;
            } else if (track.scrollLeft <= 0) {
                track.scrollLeft += maxScroll;
            }
        }, 350);

        resumeTimeout = setTimeout(() => {
            isPaused = false;
        }, 1500);
    }

    if (nextBtn) nextBtn.addEventListener('click', () => handleManualScroll(1));
    if (prevBtn) prevBtn.addEventListener('click', () => handleManualScroll(-1));
}

/* --------------------------------------------------------------------------
8. شبیه‌سازی فراخوانی کارت‌های API (Mock Fetch & Terminal Render)
هدف : رندر داینامیک سربازان سایه درون ترمینال با تاخیر انیمیشنی (شبیه‌سازی ریسپانس سرور)
-------------------------------------------------------------------------- */
function renderMyCards() {
    terminal.innerHTML = `<p style="color: #38bdf8;">> [SYSTEM]: Loading Custom Visual Assets...</p>`;

    setTimeout(() => {
        const cardsHTML = myCustomData.map(item => `
            <div style="
                display: flex; 
                align-items: center; 
                gap: 12px; 
                background: #111827; 
                border: 1px solid #374151; 
                border-radius: 8px; 
                padding: 10px; 
                margin-bottom: 8px;
            ">
                <img 
                    src="${item.image}" 
                    alt="${item.title}" 
                    style="width: 55px; height: 55px; border-radius: 6px; object-fit: cover; border: 1px solid #6366f1;"
                />
                <div style="text-align: left;">
                    <h4 style="margin: 0; color: #f3f4f6; font-size: 14px;">#${item.id} ${item.title}</h4>
                    <span style="color: #a855f7; font-size: 11px; font-weight: bold;">[${item.role}]</span>
                    <p style="margin: 3px 0 0 0; color: #9ca3af; font-size: 11px; font-family: monospace;">${item.stats}</p>
                </div>
            </div>
        `).join('');

        terminal.innerHTML = `
            <p style="color: #22c55e; margin-bottom: 8px;">> [SUCCESS]: 3 Assets Deployed to Screen.</p>
            ${cardsHTML}
        `;
    }, 400);
}

if (fetchBtn) {
    fetchBtn.addEventListener('click', renderMyCards);
}


/* --------------------------------------------------------------------------
9. سیستم دستاوردها و شاخص‌ها (Achievements Criteria Engine)
هدف : رندر داینامیک کارت‌ها، مدیریت باز/بسته شدن آکاردئونی و ذخیره وضعیت تیک‌ها در LocalStorage
-------------------------------------------------------------------------- */
function renderAchievements() {
    if (!criteriaContainer) return;
    criteriaContainer.innerHTML = '';

    let completedCount = 0;

    achieveCriteriaData.forEach(item => {
        const isDone = !!completedCriteria[item.id];
        if (isDone) completedCount++;

        const isOpen = (activeCriteriaId === item.id);
        const subTasksHtml = item.subTasks.map(task => `<li class="subtask-item">${task}</li>`).join('');

        const card = document.createElement('div');
        card.className = `criteria-item ${isDone ? 'completed' : ''} ${isOpen ? 'expanded' : ''}`;

        card.innerHTML = `
    <div class="criteria-header">
        <div class="criteria-info">
            <span class="criteria-name">${item.name}</span>
            <span class="criteria-reward-title">[${item.rewardTitle}]</span>
        </div>
        <div class="criteria-status">${isDone ? '✓' : ''}</div>
    </div>
    ${isOpen ? `
        <div class="criteria-details">
            <ul class="subtask-list">
                ${subTasksHtml}
            </ul>
        </div>
    ` : ''}
`;

        // رویداد کلیک برای آکاردئون
        card.addEventListener('click', () => {
            activeCriteriaId = (activeCriteriaId === item.id) ? null : item.id;
            renderAchievements();
        });

        // کلیک روی تیک و جلوگیری از بالا رفتن ایونت (stopPropagation)
        const statusBtn = card.querySelector('.criteria-status');
        if (statusBtn) {
            statusBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                toggleCriteria(item.id);
            });
        }

        criteriaContainer.appendChild(card);
    });


    // آپدیت نوار و متن پیشرفت
    const percent = (completedCount / achieveCriteriaData.length) * 100;
    if (progressFill) progressFill.style.width = `${percent}%`;
    if (progressText) progressText.textContent = `${completedCount} / ${achieveCriteriaData.length} Completed`;
}


// تغییر وضعیت تکمیل تسک و ذخیره در حافظه مرورگر
function toggleCriteria(id) {
    completedCriteria[id] = !completedCriteria[id];
    localStorage.setItem('savedAchievementStatus', JSON.stringify(completedCriteria));
    renderAchievements();
}

// اجرای اولیه هنگام لود صفحه
renderAchievements();


/* --------------------------------------------------------------------------
10. کاروسل عمودی مونولیت (Vertical Monolith Carousel Engine)
هدف : اسکرول عمودی پیوسته با requestAnimationFrame، تعامل با چرخ موس (Wheel) و دکمه‌ها
-------------------------------------------------------------------------- */
if (vTrack) {
    const originalCards = Array.from(vTrack.children);
    originalCards.forEach(card => {
        const clone = card.cloneNode(true);
        vTrack.appendChild(clone);
    });

    let currentY = 0;
    const speed = 1;
    let isPaused = false;
    let animationFrameId = null;


    // نقطه عطف ریست شدن اسکرول (نصف ارتفاع کامل ترَک کلون شده)
    function getResetThreshold() {
        return vTrack.scrollHeight / 2;
    }


    // چرخه حرکتی فریم به فریم عمودی
    function scrollStep() {
        if (!isPaused) {
            currentY += speed;
            const threshold = getResetThreshold();

            if (currentY >= threshold) {
                currentY = 0;
            } else if (currentY < 0) {
                currentY = threshold - 1;
            }

            vTrack.style.transform = `translateY(-${currentY}px)`;
        }
        animationFrameId = requestAnimationFrame(scrollStep);
    }

    animationFrameId = requestAnimationFrame(scrollStep);


    // توقف انیمیشن با هاور موس و پشتیبانی از اسکرول با چرخ موس
    if (vWrapper) {
        vWrapper.addEventListener('mouseenter', () => {
            isPaused = true;
        });
        vWrapper.addEventListener('mouseleave', () => {
            isPaused = false;
        });

        vWrapper.addEventListener('wheel', (e) => {
            e.preventDefault();
            const threshold = getResetThreshold();
            currentY += e.deltaY * 0.6;

            if (currentY >= threshold) currentY -= threshold;
            if (currentY < 0) currentY += threshold;

            vTrack.style.transform = `translateY(-${currentY}px)`;
        }, {
            passive: false
        });
    }


    // دکمه اسکرول به کارت بعدی (پایین)
    if (vNextBtn) {
        vNextBtn.addEventListener('click', () => {
            const cardHeight = vTrack.firstElementChild.offsetHeight;
            const step = cardHeight + 20;
            currentY += step;
            const threshold = getResetThreshold();
            if (currentY >= threshold) currentY = 0;
            vTrack.style.transform = `translateY(-${currentY}px)`;
        });
    }

    // دکمه اسکرول به کارت قبلی (بالا)
    if (vPrevBtn) {
        vPrevBtn.addEventListener('click', () => {
            const cardHeight = vTrack.firstElementChild.offsetHeight;
            const step = cardHeight + 20;
            currentY -= step;
            const threshold = getResetThreshold();
            if (currentY < 0) currentY = threshold - 1;
            vTrack.style.transform = `translateY(-${currentY}px)`;
        });
    }
}

const modal = document.getElementById('myModal');
const closeBtn = document.getElementsByClassName('close'[0]);
