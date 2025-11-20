const TOTAL_STEPS = 16;
let currentStep = 1;

// Sliderlar uchun (kerak bo'lganda ishlaydi)
function initSliders() {
    const sliderPairs = [
        { slider: 'sliderA', input: 'sideA' },
        { slider: 'sliderB', input: 'sideB' },
        { slider: 'sliderDepthA', input: 'depthA' },
        { slider: 'sliderDepthB', input: 'depthB' }
    ];

    sliderPairs.forEach(({ slider, input }) => {
        const sliderEl = document.getElementById(slider);
        const inputEl = document.getElementById(input);

        if (sliderEl && inputEl) {
            sliderEl.addEventListener('input', (e) => {
                inputEl.value = e.target.value;
            });
        }
    });
}

// Stepni ko'rsatish
function showStep(stepNum) {
    // Barcha steplarni yashirish
    document.querySelectorAll('.quiz-step').forEach(step => {
        step.style.display = 'none';
    });

    // Kerakli stepni ko'rsatish
    const targetStep = document.getElementById(`step${stepNum}`);
    if (targetStep) {
        targetStep.style.display = 'flex';
        currentStep = stepNum;
        updateProgress();
        updateButtons();
    }
}

// Progress barni yangilash
function updateProgress() {
    const progress = Math.round((currentStep / TOTAL_STEPS) * 100);

    // Hozirgi step ichidagi progress elementlarini yangilash
    const currentStepEl = document.getElementById(`step${currentStep}`);
    if (currentStepEl) {
        const progressText = currentStepEl.querySelector('[id="progress-text"]');
        const progressFill = currentStepEl.querySelector('[id="progress-fill"]');

        if (progressText) progressText.textContent = `${progress}%`;
        if (progressFill) progressFill.style.width = `${progress}%`;
    }
}

// Tugmalarni yangilash
function updateButtons() {
    const currentStepEl = document.getElementById(`step${currentStep}`);
    if (!currentStepEl) return;

    const prevBtn = currentStepEl.querySelector('[id="btn-prev"]');
    const nextBtn = currentStepEl.querySelector('[id="btn-next"]');

    // Prev tugma
    if (prevBtn) {
        prevBtn.disabled = (currentStep === 1);
    }

    // Next tugma matni
    if (nextBtn) {
        const nextText = nextBtn.querySelector('span');
        if (currentStep === TOTAL_STEPS) {
            if (nextText) nextText.textContent = 'Получить расчет';
            nextBtn.classList.add('button-submit');
        } else {
            if (nextText) nextText.textContent = 'Далее';
            nextBtn.classList.remove('button-submit');
        }
    }
}

// Oldinga o'tish
function goNext() {
    // Step 1 uchun validatsiya
    if (currentStep === 1) {
        const selected = document.querySelector('input[name="shape"]:checked');
        if (!selected) {
            alert('Iltimos, forma tanlang!');
            return;
        }
    }

    // Step 16 uchun validatsiya
    if (currentStep === TOTAL_STEPS) {
        const userName = document.getElementById('userName')?.value.trim();
        const userPhone = document.getElementById('userPhone')?.value.trim();

        if (!userName || !userPhone) {
            alert('Iltimos, ism va telefon raqamingizni kiriting!');
            return;
        }

        // Formani yuborish
        alert('Rahmat! Tez orada siz bilan bog\'lanamiz! ✅');
        console.log('Yuborildi:', {
            userName,
            userPhone,
            email: document.getElementById('userEmail')?.value
        });
        return;
    }

    // Keyingi stepga o'tish
    if (currentStep < TOTAL_STEPS) {
        showStep(currentStep + 1);
    }
}

// Orqaga qaytish
function goPrev() {
    if (currentStep > 1) {
        showStep(currentStep - 1);
    }
}

// Barcha tugmalarga event listener qo'shish
function attachButtonListeners() {
    // Har bir stepdagi tugmalarni topish
    for (let i = 1; i <= TOTAL_STEPS; i++) {
        const stepEl = document.getElementById(`step${i}`);
        if (!stepEl) continue;

        // Next tugma
        const nextBtn = stepEl.querySelector('[id="btn-next"]');
        if (nextBtn) {
            nextBtn.addEventListener('click', goNext);
        }

        // Prev tugma
        const prevBtn = stepEl.querySelector('[id="btn-prev"]');
        if (prevBtn) {
            prevBtn.addEventListener('click', goPrev);
        }
    }
}

// Klaviatura boshqaruvi
document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        e.preventDefault();
        goNext();
    }

    // Arrow keys bilan ham boshqarish mumkin (ixtiyoriy)
    if (e.key === 'ArrowRight') {
        goNext();
    }
    if (e.key === 'ArrowLeft') {
        goPrev();
    }
});

// Sahifa yuklanganda ishga tushirish
document.addEventListener('DOMContentLoaded', () => {
    // Barcha tugmalarga listener qo'shish
    attachButtonListeners();

    // Sliderlarni ishga tushirish
    initSliders();

    // Birinchi stepni ko'rsatish
    showStep(1);

    console.log('✅ Quiz tayyor! Jami steplar:', TOTAL_STEPS);
});