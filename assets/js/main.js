/* ==========================================================================
   PROJECT: NECRO-CORE ENGINE
   ARCHITECT: Wilad The Necro-Monarch
   ========================================================================== */

// --- 1. DOM SELECTORS ---
// Header Elements
const headerBtn = document.getElementById('header-action-btn');
const heroTitle = document.getElementById('hero-title');
const heroDesc = document.getElementById('hero-desc');
const badgeActive = document.getElementById('badge');

// Terminal Elements
const terminal = document.getElementById('terminal-screen');
const injectBtn = document.getElementById('inject-btn');
const labInput = document.getElementById('lab-input');
const purgeBtn = document.getElementById('clear-term-btn');
const fetchBtn = document.getElementById('fetch-sim-btn');

// Hybrid Grid Elements
const filterBtn = document.querySelectorAll('.filter-btn');
const gridItem = document.querySelectorAll('.grid-item');

// Dark Mode Elements
const siteWrapper = document.querySelector('.site-wrapper');
const themeSwitch = document.querySelector('.theme-switch');

// Slider Elements
const sliders = document.querySelectorAll('.slide');
const sliderTrack = document.querySelector('.slider-track');
const sliderContainer = document.getElementById('hero-slider');
const prevSlider = document.getElementById('slider-prev');
const nextSlider = document.getElementById('slider-next');
const dots = document.querySelectorAll('.dot');

// Horizontal Carousel Elements
const track = document.getElementById('h-carousel-track');
const prevBtn = document.getElementById('h-prev');
const nextBtn = document.getElementById('h-next');


// --- 2. STATE MANAGEMENT & LOCAL STORAGE ---
const armyStatus = {
    commander: 'Wilad',
    unitCount: 500,
    status: 'Ready'
};

// Ø®ÙˆØ§Ù†Ø¯Ù† ÙˆØ¶Ø¹ÛŒØª Ø§ÙˆÙ„ÛŒÙ‡ Ø§Ø² Ú©Ø´ÙˆÛŒ Ù…Ø±ÙˆØ±Ú¯Ø± (LocalStorage)
const savedStatus = localStorage.getItem('savedArmyStatus');

if (savedStatus) {
    armyStatus.status = savedStatus;

    if (savedStatus === 'Not Ready') {
        applyAwakenedState();
    }
}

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

document.addEventListener('DOMContentLoaded', () => {
    const itemForm = document.getElementById('item-form');
    const itemImageInput = document.getElementById('item-image');
    const itemSaveToggle = document.getElementById('item-save-toggle');
    const mainHybridGrid = document.getElementById('main-hybrid-grid');


    const STORAGE_KEY = `necro_core_gallery_items`;

    loadSavedItems();

    if (itemForm) {
        itemForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const imageUrl = itemImageInput.value.trim();
            const shouldSave = itemSaveToggle ? itemSaveToggle.checked : false;

            if (!imageUrl) return;

            const imgObj = new Image();
            imgObj.src = imageUrl;

            imgObj.onload = function () {
                const width = this.naturalWidth;
                const height = this.naturalHeight;

                let sizeClass = 'item-square';
                let dataType = 'horizontal';

                if (height > width) {
                    sizeClass = 'item-vertical';
                    dataType = 'vertical';
                } else if (width > height) {
                    sizeClass = 'item-horizontal';
                    dataType = 'horizontal';
                }

                const itemData = {
                    url: imageUrl,
                    id: `item_${Date.now()}`,
                    sizeClass: sizeClass,
                    dataType: dataType,
                    tag: `Custom #${Date.now().toString().slice(-4)}`
                };

                appendGridItem(itemData);

                if (shouldSave) {
                    saveItemToLocalStorage(itemData);
                }

                itemForm.reset();
            };

            imgObj.onerror = function () {
                alert('Url Is Wrong')
            };

        });
    }

    function appendGridItem(data) {
        const div = document.createElement('div');
        div.className = `grid-item ${data.sizeClass}`;
        div.setAttribute('data-type', data.dataType);

        div.innerHTML = `
          <img src="${data.url}" alt="User Added Image" loading="lazy">
            <span class="tag">${data.tag}</span>
             <button type="button" class="grid-delete-btn" aria-label="Delete image">&times;</button>
                `;

        div.querySelector('.grid-delete-btn').addEventListener('click', (e) => {
            e.preventDefault();
            div.remove();
            deleteItemFromLocalStorage(data.id);
        })

        const activeFilterBtn = document.querySelector('.filter-btn.active');
        if (activeFilterBtn) {
            const currentFilter = activeFilterBtn.getAttribute('data-filter');
            if (currentFilter !== "all" && data.dataType !== currentFilter) {
                div.style.opacity = "0.1";
                div.style.filter = "grayscale(100%)";
                div.style.pointerEvents = "none"
            }
        }

        mainHybridGrid.appendChild(div);
    }

    function saveItemToLocalStorage(data) {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
        saved.push(data);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));

    }

    function deleteItemFromLocalStorage(id) {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
        const updated = saved.filter(item => item.id !== id);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    }

    function loadSavedItems() {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
        saved.forEach(item => {
            appendGridItem(item);
        })
    }
});


// Ø¯Ú©Ù…Ù‡ ØªØºÛŒÛŒØ± ÙØ§Ø² Ø§Ø±ØªØ´ (Awaken Toggle)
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


// --- 3. THEME TOGGLE (DARK MODE) ---
themeSwitch.addEventListener('click', function (e) {
    e.preventDefault();
    siteWrapper.classList.toggle('dark-mode');
});


// --- 4. TERMINAL LOGIC ---
injectBtn.addEventListener('click', function () {
    const textInput = labInput.value.trim();
    if (textInput === "") return;

    const newText = document.createElement('p');
    newText.textContent = textInput;
    terminal.appendChild(newText);
    labInput.value = "";
});

labInput.addEventListener('keydown', function (event) {
    if (event.key === "Enter") {
        injectBtn.click();
    }
});

purgeBtn.addEventListener('click', function () {
    terminal.innerHTML = "";
});


// --- 5. HYBRID GRID FILTER ---
filterBtn.forEach(button => {
    button.addEventListener('click', () => {
        filterBtn.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        const filterValues = button.getAttribute('data-filter');

        const currentGridItems = document.querySelectorAll('#main-hybrid-grid .grid-item');

        currentGridItems.forEach(item => {
            if (filterValues === "all" || item.dataset.type === filterValues) {
                item.style.opacity = "1";
                item.style.filter = "none";
                item.style.pointerEvents = "auto";
            } else {
                item.style.opacity = "0.1";
                item.style.filter = "grayscale(100%)";
                item.style.pointerEvents = "none";
            }
        });
    });
});


// --- 6. COUNTDOWN ENGINE (PROTOCOL APEX TIMER) ---
let timerID = null;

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

window.onload = function () {
    if (localStorage.getItem('timerRunning') === "true") {
        startTimer();
    }
};

document.getElementById('timer-start-btn').addEventListener('click', startTimer);
document.getElementById('timer-pause-btn').addEventListener('click', pauseTimer);


// --- 7. HERO SLIDER ---
let currentSlide = 0;
let slideInterval = null;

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


// --- 8. HORIZONTAL INFINITE CAROUSEL ---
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

    track.addEventListener('mouseenter', () => {
        isPaused = true;
    });
    track.addEventListener('mouseleave', () => {
        isPaused = false;
    });

    const step = 340;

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


// --- 9. SHADOW ARMY CARD VISUALIZER ---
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

const criteriaContainer = document.getElementById('criteria-grid')
const progressFill = document.getElementById('achieve-progress-fill')
const progressText = document.getElementById('achieve-progress-text')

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

let activeCriteriaId = null;
let completedCriteria = JSON.parse(localStorage.getItem('savedAchievementStatus')) || {};

// Main function for updating and rendering achievement vigets 

function renderAchievements() {
    if (!criteriaContainer) return
    criteriaContainer.innerHTML = '';

    let completedCount = 0;

    // looping on 5 Data mission 

    achieveCriteriaData.forEach(item => {
        const isDone = !!completedCriteria[item.id]
        if (isDone) completedCount++;

        const isOpen = (activeCriteriaId === item.id);
        const subTasksHtml = item.subTasks.map(task => `<li class="subtask-item">${task}</li>`).join('');

        // Create card element for mission 
        const card = document.createElement('div');

        // Û±. Ú©Ù„Ø§Ø³ Ø¬Ø¯ÛŒØ¯ (Ø§Ú¯Ù‡ Ø¨Ø§Ø² Ø¨Ø§Ø´Ù‡ØŒ expanded Ù‡Ù… Ù…ÛŒâ€ŒÚ¯ÛŒØ±Ù‡)
        card.className = `criteria-item ${isDone ? 'completed' : ''} ${isOpen ? 'expanded' : ''}`;

        // Û². Ø³Ø§Ø®ØªØ§Ø± HTML Ø¬Ø¯ÛŒØ¯ (Ø´Ø§Ù…Ù„ Ù‡Ø¯Ø± Ùˆ Ù„ÛŒØ³Øª ØªØ³Ú©â€ŒÙ‡Ø§)
        card.innerHTML = `
    <div class="criteria-header">
        <div class="criteria-info">
            <span class="criteria-name">${item.name}</span>
            <span class="criteria-reward-title">[${item.rewardTitle}]</span>
        </div>
        <div class="criteria-status">${isDone ? 'âœ“' : ''}</div>
    </div>
    ${isOpen ? `
        <div class="criteria-details">
            <ul class="subtask-list">
                ${subTasksHtml}
            </ul>
        </div>
    ` : ''}
`;

        // Û±. Ú©Ù„ÛŒÚ© Ø±ÙˆÛŒ Ø¨Ø¯Ù†Ù‡ Ú©Ø§Ø±Øª ÙÙ‚Ø· Ø¨Ø±Ø§ÛŒ Ø¨Ø§Ø²/Ø¨Ø³ØªÙ‡ Ú©Ø±Ø¯Ù† Ø¢Ú©Ø§Ø±Ø¯Ø¦ÙˆÙ†
        card.addEventListener('click', () => {
            activeCriteriaId = (activeCriteriaId === item.id) ? null : item.id;
            renderAchievements();
        });

        // Û². Ú©Ù„ÛŒÚ© Ø§Ø®ØªØµØ§ØµÛŒ Ø±ÙˆÛŒ Ù…Ø±Ø¨Ø¹ ØªÛŒÚ©
        const statusBtn = card.querySelector('.criteria-status');
        if (statusBtn) {
            statusBtn.addEventListener('click', (e) => {
                e.stopPropagation(); // Ù…Ø§Ù†Ø¹ Ø§Ù†ØªØ´Ø§Ø± Ú©Ù„ÛŒÚ© Ø¨Ù‡ Ø¨Ø¯Ù†Ù‡ Ú©Ø§Ø±Øª Ù…ÛŒØ´Ù‡
                toggleCriteria(item.id);
            });
        }

        // Û³. ÙÙ‚Ø· ÛŒÚ© Ø¨Ø§Ø± Ø§Ø¶Ø§ÙÙ‡ Ú©Ø±Ø¯Ù† Ø¨Ù‡ Ú©Ø§Ù†ØªÛŒÙ†Ø±
        criteriaContainer.appendChild(card);
    }); // Ù¾Ø§ÛŒØ§Ù† Ø­Ù„Ù‚Ù‡ forEach

    // Ø¨Ø®Ø´ Ù…Ø­Ø§Ø³Ø¨Ù‡ Ùˆ Ø¢Ù¾Ø¯ÛŒØª Ù†ÙˆØ§Ø± Ù¾ÛŒØ´Ø±ÙØª (Ø¨ÛŒØ±ÙˆÙ† Ø­Ù„Ù‚Ù‡)
    const percent = (completedCount / achieveCriteriaData.length) * 100;
    if (progressFill) progressFill.style.width = `${percent}%`;
    if (progressText) progressText.textContent = `${completedCount} / ${achieveCriteriaData.length} Completed`;
}

function toggleCriteria(id) {
    completedCriteria[id] = !completedCriteria[id];

    localStorage.setItem('savedAchievementStatus', JSON.stringify(completedCriteria));

    renderAchievements();
}
// Ø±Ù†Ø¯Ø± Ø§ÙˆÙ„ÛŒÙ‡ Ù‡Ù†Ú¯Ø§Ù… Ø¨Ø§Ø±Ú¯Ø°Ø§Ø±ÛŒ ØµÙØ­Ù‡
renderAchievements();



// ==================== VERTICAL MONOLITH CAROUSEL (INFINITE SEAMLESS ENGINE) ====================
const vTrack = document.getElementById('v-carousel-track');
const vPrevBtn = document.getElementById('v-prev');
const vNextBtn = document.getElementById('v-next');
const vWrapper = document.querySelector('.vertical-carousel-wrapper');

if (vTrack) {
    // Û±. Ú©Ø§Ø±Øªâ€ŒÙ‡Ø§ÛŒ Ø§ÙˆÙ„ÛŒÙ‡ Ø±Ùˆ Ù…ÛŒâ€ŒÚ¯ÛŒØ±ÛŒÙ… Ùˆ ÛŒÚ© Ø³Ø±ÛŒ Ø§Ø² Ø±ÙˆØ´ÙˆÙ† Ú©Ù„ÙˆÙ† Ù…ÛŒâ€ŒÚ©Ù†ÛŒÙ… ØªØ§ Ú†Ø±Ø®Ù‡ Ú©Ø§Ù…Ù„ Ø¨Ø³ØªÙ‡ Ø¨Ø´Ù‡
    const originalCards = Array.from(vTrack.children);
    originalCards.forEach(card => {
        const clone = card.cloneNode(true);
        vTrack.appendChild(clone);
    });

    let currentY = 0;
    const speed = 1; // Ø³Ø±Ø¹Øª Ø­Ø±Ú©Øª ÛŒÚ©â€ŒØ¯Ø³Øª (Ù‡Ø±Ú†ÛŒ Ú©Ù…ØªØ±ØŒ Ù†Ø±Ù…â€ŒØªØ± Ùˆ Ø³Ù†Ú¯ÛŒÙ†â€ŒØªØ±)
    let isPaused = false;
    let animationFrameId = null;

    // ØªØ§Ø¨Ø¹ Ù…Ø­Ø§Ø³Ø¨Ù‡ Ù†ÛŒÙ…Ù‡ Ø§Ø±ØªÙØ§Ø¹ Ú©Ù„ (Ù†Ù‚Ø·Ù‡ Ø±ÛŒØ³Øª Ù†Ø§Ù…Ø±Ø¦ÛŒ)
    function getResetThreshold() {
        return vTrack.scrollHeight / 2;
    }

    // Ù…ÙˆØªÙˆØ± Ø­Ø±Ú©Øª Ù¾ÛŒÙˆØ³ØªÙ‡ (Continuous Smooth Loop)
    function scrollStep() {
        if (!isPaused) {
            currentY += speed;
            const threshold = getResetThreshold();

            // ÙˆÙ‚ØªÛŒ Ø¨Ù‡ Ù†ÛŒÙ…Ù‡ Ø±Ø³ÛŒØ¯ØŒ Ø¨ÛŒ Ø³Ø± Ùˆ ØµØ¯Ø§ Ø±ÛŒØ³Øª Ù…ÛŒâ€ŒØ´Ù‡ Ø¨Ù‡ ØµÙØ± Ø¨Ø¯ÙˆÙ† Ù‡ÛŒÚ† Ù¾Ø±Ø´ Ø¨ØµØ±ÛŒ!
            if (currentY >= threshold) {
                currentY = 0;
            } else if (currentY < 0) {
                currentY = threshold - 1;
            }

            vTrack.style.transform = `translateY(-${currentY}px)`;
        }
        animationFrameId = requestAnimationFrame(scrollStep);
    }

    // Ø§Ø³ØªØ§Ø±Øª Ø­Ù„Ù‚Ù‡ Ø¨ÛŒâ€ŒÙ†Ù‡Ø§ÛŒØª
    animationFrameId = requestAnimationFrame(scrollStep);

    // ØªÙˆÙ‚Ù Ù‡Ù†Ú¯Ø§Ù… Ù‡Ø§ÙˆØ± Ù…ÙˆØ³ Ø±ÙˆÛŒ Ø¨Ø®Ø´ Ú©Ø§Ø±ÙˆØ³Ù„
    if (vWrapper) {
        vWrapper.addEventListener('mouseenter', () => {
            isPaused = true;
        });
        vWrapper.addEventListener('mouseleave', () => {
            isPaused = false;
        });

        // Ø§Ø³Ú©Ø±ÙˆÙ„ Ø¨Ø§ Ú†Ø±Ø® Ù…ÙˆØ³ (Wheel) Ø¨Ù‡ ØµÙˆØ±Øª Ù†Ø±Ù…
        vWrapper.addEventListener('wheel', (e) => {
            e.preventDefault();
            const threshold = getResetThreshold();
            currentY += e.deltaY * 0.6; // Ø­Ø³Ø§Ø³ÛŒØª Ú†Ø±Ø® Ù…ÙˆØ³

            if (currentY >= threshold) currentY -= threshold;
            if (currentY < 0) currentY += threshold;

            vTrack.style.transform = `translateY(-${currentY}px)`;
        }, {
            passive: false
        });
    }

    // Ø¯Ú©Ù…Ù‡ Next: ÛŒÚ© Ú©Ø§Ø±Øª Ø¬Ù„ÙˆØªØ± Ù‡Ù„ Ù…ÛŒØ¯Ù‡
    if (vNextBtn) {
        vNextBtn.addEventListener('click', () => {
            const firstCard = vTrack.querySelector('.v-card');
            const step = firstCard ? (firstCard.offsetHeight + 20) : 160;
            const threshold = getResetThreshold();
            currentY += step;
            if (currentY >= threshold) currentY -= threshold;
            vTrack.style.transform = `translateY(-${currentY}px)`;
        });
    }

    // Ø¯Ú©Ù…Ù‡ Prev: ÛŒÚ© Ú©Ø§Ø±Øª Ø¹Ù‚Ø¨â€ŒØªØ± Ù…ÛŒØ§Ø±Ù‡
    if (vPrevBtn) {
        vPrevBtn.addEventListener('click', () => {
            const firstCard = vTrack.querySelector('.v-card');
            const step = firstCard ? (firstCard.offsetHeight + 20) : 160;
            const threshold = getResetThreshold();
            currentY -= step;
            if (currentY < 0) currentY += threshold;
            vTrack.style.transform = `translateY(-${currentY}px)`;
        });
    }
}

