let currentFilter = 'all';
let currentQuery = '';
let currentSort = 'default'; // Новая переменная состояния
// ===== ИНИЦИАЛИЗАЦИЯ =====
document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    renderGems(gemsData);
    initFilters();
    initSearch();
    initModal();
    initHeaderScroll();
    initCounters();
    initScrollAnimations();
    initMohsScale();
    initTheme();
    initQuizzes();
    initSort();
});

// ===== ЧАСТИЦЫ В HERO =====
function initParticles() {
    const container = document.getElementById('particles');
    if (!container) return;

    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 4 + 's';
        particle.style.animationDuration = (3 + Math.random() * 3) + 's';
        particle.style.width = (2 + Math.random() * 4) + 'px';
        particle.style.height = particle.style.width;
        container.appendChild(particle);
    }
}

// ===== РЕНДЕР КАРТОЧЕК (Material Design) =====
function renderGems(gems) {

    const grid = document.getElementById('gemsGrid');
    grid.innerHTML = '';

    gems.forEach((gem, index) => {
        const card = document.createElement('div');
        card.classList.add('gem-card');
        card.style.animationDelay = `${index * 0.06}s`;
        card.dataset.id = gem.id;
        card.dataset.category = gem.category;
card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', `Открыть информацию о камне ${gem.name}`);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openModal(gem);
      }
    });
        card.innerHTML = `
            <div class="gem-card__image-wrapper">
                <img class="gem-card__image" src="${gem.image}" alt="${gem.name}" loading="lazy">
            </div>
            <div class="gem-card__body">
                <h4 class="gem-card__name">${gem.name}</h4>
                <span class="gem-card__latin">${gem.latin}</span>
                <p class="gem-card__desc">${gem.shortDesc}</p>
                <div class="gem-card__tags">
                    <span class="gem-card__tag">${gem.categoryName}</span>
                    <span class="gem-card__tag">${gem.hardness} Moos</span>
                </div>
                <div class="gem-card__hardness">
                    <span class="gem-card__hardness-label">Твёрдость</span>
                    <div class="gem-card__hardness-bar">
                        <div class="gem-card__hardness-fill" style="width: ${(parseFloat(gem.hardness) / 10) * 100}%"></div>
                    </div>
                </div>
                <div class="gem-card__cta">Подробнее →</div>
            </div>
        `;

        card.addEventListener('click', () => openModal(gem));
        grid.appendChild(card);
    });

}

// ===== ФИЛЬТРАЦИЯ =====
function initFilters() {
    const buttons = document.querySelectorAll('.filter-btn');

    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            buttons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            currentFilter = btn.dataset.filter;

            applyFilters();
        });
    });
}
function applyFilters() {
  let filtered = gemsData;

  if (currentFilter !== 'all') {
    filtered = filtered.filter(gem => gem.category === currentFilter);
  }

  if (currentQuery) {
    filtered = filtered.filter(gem =>
      gem.name.toLowerCase().includes(currentQuery) ||
      gem.latin.toLowerCase().includes(currentQuery) ||
      gem.shortDesc.toLowerCase().includes(currentQuery) ||
      gem.categoryName.toLowerCase().includes(currentQuery)
    );
  }

  renderGems(filtered);
}

// ===== ПОИСК =====
function initSearch() {
    const input = document.getElementById('searchInput');

    if (!input) return;

    input.addEventListener('input', (e) => {
        currentQuery = e.target.value.toLowerCase().trim();

        applyFilters();
    });
}

// ===== МОДАЛЬНОЕ ОКНО =====
function initModal() {
    const modal = document.getElementById('gemModal');
    const closeBtn = document.getElementById('modalClose');
    const overlay = modal.querySelector('.modal__overlay');

    closeBtn.addEventListener('click', closeModal);
    overlay.addEventListener('click', closeModal);

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });
}

function openModal(gem) {
    const modal = document.getElementById('gemModal');

    document.getElementById('modalIcon').textContent = gem.icon;
    document.getElementById('modalTitle').textContent = gem.name;
    document.getElementById('modalCategory').textContent = gem.categoryName;
    document.getElementById('modalFormula').textContent = gem.formula;
    document.getElementById('modalHardness').textContent = gem.hardness;
    document.getElementById('modalDensity').textContent = gem.density;
    document.getElementById('modalCrystal').textContent = gem.crystal;
    document.getElementById('modalRefraction').textContent = gem.refraction;
    document.getElementById('modalDeposits').textContent = gem.deposits;
    document.getElementById('modalDescription').textContent = gem.description;
    document.getElementById('modalUsage').textContent = gem.usage;

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const modal = document.getElementById('gemModal');
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

// ===== СКРОЛЛ ХЕДЕРА =====
function initHeaderScroll() {
    const header = document.querySelector('.header');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

// ===== СЧЁТЧИКИ В HERO =====
function initCounters() {
     const gemsCounter = document.getElementById('gemsCount');
    if (gemsCounter && typeof gemsData !== 'undefined') {
        gemsCounter.dataset.count = gemsData.length;
    }
    const counters = document.querySelectorAll('.hero__stat-number');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseInt(el.dataset.count);
                animateCounter(el, target);
                observer.unobserve(el);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => observer.observe(counter));
}

function animateCounter(el, target) {
    let current = 0;
    const increment = target / 40;
    const duration = 1500;
    const stepTime = duration / 40;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        el.textContent = Math.floor(current);
    }, stepTime);
}

// ===== АНИМАЦИИ ПРИ СКРОЛЛЕ =====
function initScrollAnimations() {
    const cards = document.querySelectorAll('.gem-card');
    const aboutCards = document.querySelectorAll('.about__card');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    cards.forEach(card => observer.observe(card));
    aboutCards.forEach(card => observer.observe(card));
}
// Внутри DOMContentLoaded добавьте вызов:
// initMohsScale();

// ===== ИНТЕРАКТИВНАЯ ШКАЛА МООСА =====
const MOHS_REFERENCE = [
    { level: 1, name: 'Тальк', note: 'Царапается ногтем' },
    { level: 2, name: 'Гипс', note: 'Царапается ногтем с усилием' },
    { level: 3, name: 'Кальцит', note: 'Царапается медной монетой' },
    { level: 4, name: 'Флюорит', note: 'Легко царапается ножом' },
    { level: 5, name: 'Апатит', note: 'Царапается ножом с усилием' },
    { level: 6, name: 'Ортоклаз', note: 'Царапает стекло' },
    { level: 7, name: 'Кварц', note: 'Оставляет след на стали' },
    { level: 8, name: 'Топаз', note: 'Режет кварц' },
    { level: 9, name: 'Корунд', note: 'Рубин и сапфир' },
    { level: 10, name: 'Алмаз', note: 'Абсолютный максимум' }
];

let compareState = { A: null, B: null };
let placedGems = new Map(); // gem.id -> level

function parseHardnessRange(hardnessStr) {
    const parts = String(hardnessStr).split('-').map(Number);
    return parts.length === 2
        ? { min: parts[0], max: parts[1], avg: (parts[0] + parts[1]) / 2 }
        : { min: parts[0], max: parts[0], avg: parts[0] };
}

function initMohsScale() {
    const board = document.getElementById('mohsBoard');
    const pool = document.getElementById('mohsPool');
    const searchInput = document.getElementById('mohsSearch');
    const resetBtn = document.getElementById('resetCompareBtn');

    if (!board || !pool || typeof gemsData === 'undefined') return;

    // 1. Отрисовка уровней 10 -> 1 (сверху вниз от самого твёрдого)
    [...MOHS_REFERENCE].reverse().forEach(ref => {
        const row = document.createElement('div');
        row.className = 'mohs-row';
        row.dataset.level = ref.level;

        // Градиент цвета плашки уровня в зависимости от твёрдости
        const lightness = 62 - ref.level * 3;
        row.innerHTML = `
            <div class="mohs-row__level" style="background: hsl(212, 80%, ${lightness}%)">${ref.level}</div>
            <div class="mohs-row__reference">
                <span class="mohs-row__ref-name">${ref.name}</span>
                <span class="mohs-row__ref-note">${ref.note}</span>
            </div>
            <div class="mohs-row__dropzone" data-level="${ref.level}">
                <span class="mohs-row__empty">Перетащите камни с твёрдостью ~${ref.level}</span>
            </div>
        `;

        setupDropzone(row, (gemId) => handleDropOnScale(gemId, ref.level, row));
        board.appendChild(row);
    });

    // 2. Слоты сравнения
    ['A', 'B'].forEach(slotKey => {
        const slotEl = document.getElementById(`compareSlot${slotKey}`);
        setupDropzone(slotEl, (gemId) => {
            compareState[slotKey] = gemsData.find(g => g.id === gemId);
            renderCompareSlots();
        });
    });

    resetBtn.addEventListener('click', () => {
        compareState = { A: null, B: null };
        renderCompareSlots();
    });

    // 3. Поиск по пулу
    searchInput.addEventListener('input', (e) => {
        renderMohsPool(e.target.value.toLowerCase().trim());
    });

    renderMohsPool();
}

function createGemChip(gem, showHardness = false) {
    const chip = document.createElement('div');
    chip.className = 'mohs-chip';
    chip.draggable = true;
    chip.dataset.gemId = gem.id;
    chip.innerHTML = `
        <span>${gem.icon}</span>
        <span>${gem.name}</span>
        ${showHardness ? `<span class="mohs-chip__badge">${gem.hardness}</span>` : ''}
    `;

    chip.addEventListener('dragstart', (e) => {
        e.dataTransfer.setData('text/plain', String(gem.id));
    });

    // Клик открывает модалку с подробностями о камне
    chip.addEventListener('click', () => openModal(gem));
    return chip;
}

function renderMohsPool(query = '') {
    const pool = document.getElementById('mohsPool');
    pool.innerHTML = '';

    gemsData
        .filter(gem => !placedGems.has(gem.id))
        .filter(gem => !query || gem.name.toLowerCase().includes(query))
        .forEach(gem => {
            pool.appendChild(createGemChip(gem, false));
        });
}

function setupDropzone(element, onDropCallback) {
    element.addEventListener('dragover', (e) => {
        e.preventDefault();
        element.classList.add('drag-over');
    });

    element.addEventListener('dragleave', () => {
        element.classList.remove('drag-over');
    });

    element.addEventListener('drop', (e) => {
        e.preventDefault();
        element.classList.remove('drag-over');
        const gemId = Number(e.dataTransfer.getData('text/plain'));
        if (gemId) onDropCallback(gemId);
    });
}

function handleDropOnScale(gemId, targetLevel, rowEl) {
    const gem = gemsData.find(g => g.id === gemId);
    if (!gem) return;

    const range = parseHardnessRange(gem.hardness);
    // Проверяем, попадает ли твёрдость камня в выбранный уровень (с допуском 0.5)
    const isMatch = targetLevel >= Math.floor(range.min) && targetLevel <= Math.ceil(range.max);

    if (!isMatch) {
        rowEl.classList.remove('wrong-drop');
        void rowEl.offsetWidth; // перезапуск анимации
        rowEl.classList.add('wrong-drop');
        return;
    }

    placedGems.set(gem.id, targetLevel);
    renderPlacedGems();
    renderMohsPool(document.getElementById('mohsSearch').value.toLowerCase().trim());
}

function renderPlacedGems() {
    document.querySelectorAll('.mohs-row__dropzone').forEach(zone => {
        const level = Number(zone.dataset.level);
        const gemsAtLevel = gemsData.filter(g => placedGems.get(g.id) === level);

        zone.innerHTML = '';
        if (gemsAtLevel.length === 0) {
            zone.innerHTML = `<span class="mohs-row__empty">Перетащите камни с твёрдостью ~${level}</span>`;
        } else {
            gemsAtLevel.forEach(gem => {
                zone.appendChild(createGemChip(gem, true));
            });
        }
    });
}

function renderCompareSlots() {
    const verdictEl = document.getElementById('compareVerdict');

    ['A', 'B'].forEach(key => {
        const slotEl = document.getElementById(`compareSlot${key}`);
        const gem = compareState[key];
        slotEl.innerHTML = '';
        if (gem) {
            slotEl.appendChild(createGemChip(gem, true));
        } else {
            slotEl.innerHTML = `<span class="mohs-slot__placeholder">Перетащите камень №${key === 'A' ? '1' : '2'}</span>`;
        }
    });

    const { A, B } = compareState;
    if (!A || !B) {
        verdictEl.textContent = 'Выберите два камня для сравнения';
        return;
    }

    const hA = parseHardnessRange(A.hardness).avg;
    const hB = parseHardnessRange(B.hardness).avg;

    if (hA > hB) {
        verdictEl.innerHTML = `<strong>${A.name} (${A.hardness})</strong> поцарапает <strong>${B.name} (${B.hardness})</strong>`;
    } else if (hB > hA) {
        verdictEl.innerHTML = `<strong>${B.name} (${B.hardness})</strong> поцарапает <strong>${A.name} (${A.hardness})</strong>`;
    } else {
        verdictEl.innerHTML = `<strong>${A.name}</strong> и <strong>${B.name}</strong> имеют одинаковую твёрдость (${A.hardness}) и могут поцарапать друг друга`;
    }
}

// Внутри document.addEventListener('DOMContentLoaded', () => { ... }) добавьте:
// initTheme();

// ===== ТЁМНАЯ ТЕМА =====
function initTheme() {
    const toggleBtn = document.getElementById('themeToggle');
    const savedTheme = localStorage.getItem('gempedia-theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    const currentTheme = savedTheme || (prefersDark ? 'dark' : 'light');
    applyTheme(currentTheme);

    if (!toggleBtn) return;

    toggleBtn.addEventListener('click', () => {
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        const nextTheme = isDark ? 'light' : 'dark';
        applyTheme(nextTheme);
        localStorage.setItem('gempedia-theme', nextTheme);
    });
}

function applyTheme(theme) {
    const toggleBtn = document.getElementById('themeToggle');

    if (theme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        if (toggleBtn) toggleBtn.textContent = '☀️';
    } else {
        document.documentElement.removeAttribute('data-theme');
        if (toggleBtn) toggleBtn.textContent = '🌙';
    }
}



// ===== ИНТЕРАКТИВНЫЕ КВИЗЫ =====
const ZODIAC_GEMS = [
    { sign: 'Овен', symbol: '♈', dates: '21 мар – 19 апр', gemId: 2, reason: 'Огненной натуре Овна идеально подходит Рубин — символ страсти, лидерства и неукротимой энергии.' },
    { sign: 'Телец', symbol: '♉', dates: '20 апр – 20 мая', gemId: 4, reason: 'Изумруд гармонизирует земную природу Тельца, притягивая процветание, спокойствие и верность.' },
    { sign: 'Близнецы', symbol: '♊', dates: '21 мая – 20 июн', gemId: 9, reason: 'Многогранным Близнецам близок Александрит — камень-хамелеон, отражающий их гибкость и живой ум.' },
    { sign: 'Рак', symbol: '♋', dates: '21 июн – 22 июл', gemId: 16, reason: 'Лунный камень усиливает природную интуицию Рака, дарит эмоциональный баланс и защиту.' },
    { sign: 'Лев', symbol: '♌', dates: '23 июл – 22 авг', gemId: 1, reason: 'Королевскому знаку Льва соответствует Алмаз — самый твёрдый минерал, символ силы и блеска.' },
    { sign: 'Дева', symbol: '♍', dates: '23 авг – 22 сен', gemId: 18, reason: 'Хризолит (Перидот) помогает Деве сохранять ясность ума, снимает напряжение и приносит гармонию.' },
    { sign: 'Весы', symbol: '♎', dates: '23 сен – 22 окт', gemId: 24, reason: 'Нежный Морганит резонирует с эстетикой Весов, укрепляя любовь, дипломатичность и внутренний мир.' },
    { sign: 'Скорпион', symbol: '♏', dates: '23 окт – 21 ноя', gemId: 7, reason: 'Глубокий и страстный Гранат питает мощную энергетику Скорпиона и помогает в трансформациях.' },
    { sign: 'Стрелец', symbol: '♐', dates: '22 ноя – 21 дек', gemId: 12, reason: 'Редкий Танзанит вдохновляет Стрельца на новые открытия, путешествия и поиск истины.' },
    { sign: 'Козерог', symbol: '♑', dates: '22 дек – 19 янв', gemId: 3, reason: 'Сапфир — камень мудрости и дисциплины, помогающий целеустремлённому Козерогу достигать вершин.' },
    { sign: 'Водолей', symbol: '♒', dates: '20 янв – 18 фев', gemId: 5, reason: 'Аметист поддерживает творческое мышление Водолея, дарит вдохновение и спокойствие.' },
    { sign: 'Рыбы', symbol: '♓', dates: '19 фев – 20 мар', gemId: 21, reason: 'Аквамарин («морская вода») — родная стихия для Рыб, дарующая умиротворение и смелость.' }
];

let guessState = {
    questions: [],
    currentIndex: 0,
    score: 0
};

function initQuizzes() {
    if (typeof gemsData === 'undefined' || !document.getElementById('quizzes')) return;

    // Переключение вкладок
    const tabs = document.querySelectorAll('.quiz-tab');
    const guessBlock = document.getElementById('quizGuess');
    const zodiacBlock = document.getElementById('quizZodiac');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            if (tab.dataset.quiz === 'guess') {
                guessBlock.style.display = 'block';
                zodiacBlock.style.display = 'none';
            } else {
                guessBlock.style.display = 'none';
                zodiacBlock.style.display = 'block';
            }
        });
    });

    // Инициализация обоих квизов
    startGuessQuiz();
    initZodiacQuiz();

    document.getElementById('guessNextBtn').addEventListener('click', () => {
        guessState.currentIndex++;
        if (guessState.currentIndex < guessState.questions.length) {
            renderGuessQuestion();
        } else {
            showGuessResults();
        }
    });

    document.getElementById('guessRestartBtn').addEventListener('click', startGuessQuiz);
}

// --- Логика Квиза 1: Угадай камень ---
function startGuessQuiz() {
    const shuffled = [...gemsData].sort(() => Math.random() - 0.5);
    guessState.questions = shuffled.slice(0, 5);
    guessState.currentIndex = 0;
    guessState.score = 0;

    document.getElementById('guessGameArea').style.display = 'block';
    document.getElementById('guessResultArea').style.display = 'none';

    renderGuessQuestion();
}

function maskGemName(text, gemName) {
    // Скрываем название камня в тексте описания, чтобы не было прямой подсказки
    const root = gemName.split(' ')[0].slice(0, -1);
    const regex = new RegExp(`${root}[а-яё]*`, 'gi');
    return text.replace(regex, '«[Камень]»');
}

function renderGuessQuestion() {
    const currentGem = guessState.questions[guessState.currentIndex];
    const total = guessState.questions.length;

    document.getElementById('guessStep').textContent = `Вопрос ${guessState.currentIndex + 1} из ${total}`;
    document.getElementById('guessScore').textContent = `Счёт: ${guessState.score}`;
    document.getElementById('guessHintCategory').textContent = `${currentGem.categoryName} • Твёрдость ${currentGem.hardness}`;
    document.getElementById('guessDescription').textContent = maskGemName(currentGem.description, currentGem.name);
    document.getElementById('guessFeedback').textContent = '';
    document.getElementById('guessNextBtn').style.display = 'none';

    // Подбираем 3 неправильных варианта + 1 правильный
    const wrongOptions = gemsData
        .filter(g => g.id !== currentGem.id)
        .sort(() => Math.random() - 0.5)
        .slice(0, 3);

    const options = [...wrongOptions, currentGem].sort(() => Math.random() - 0.5);
    const optionsContainer = document.getElementById('guessOptions');
    optionsContainer.innerHTML = '';

    options.forEach(option => {
        const btn = document.createElement('button');
        btn.className = 'quiz-option-btn';
        btn.innerHTML = `<span>${option.icon}</span><span>${option.name}</span>`;

        btn.addEventListener('click', () => handleGuessAnswer(btn, option, currentGem));
        optionsContainer.appendChild(btn);
    });
}

function handleGuessAnswer(selectedBtn, selectedGem, correctGem) {
    const allBtns = document.querySelectorAll('.quiz-option-btn');
    const feedback = document.getElementById('guessFeedback');

    allBtns.forEach(btn => {
        btn.disabled = true;
        if (btn.textContent.includes(correctGem.name)) {
            btn.classList.add('correct');
        }
    });

    if (selectedGem.id === correctGem.id) {
        guessState.score++;
        document.getElementById('guessScore').textContent = `Счёт: ${guessState.score}`;
        feedback.textContent = '✅ Верно!';
    } else {
        selectedBtn.classList.add('wrong');
        feedback.textContent = `❌ Неверно. Это ${correctGem.name} (${correctGem.latin}).`;
    }

    const nextBtn = document.getElementById('guessNextBtn');
    nextBtn.textContent = guessState.currentIndex === guessState.questions.length - 1
        ? 'Показать результат'
        : 'Следующий вопрос →';
    nextBtn.style.display = 'inline-block';
}

function showGuessResults() {
    document.getElementById('guessGameArea').style.display = 'none';
    const resultArea = document.getElementById('guessResultArea');
    resultArea.style.display = 'block';

    const score = guessState.score;
    const total = guessState.questions.length;

    document.getElementById('guessResultText').textContent = `Ваш результат: ${score} из ${total}`;

    if (score === total) {
        document.getElementById('guessResultIcon').textContent = '👑';
        document.getElementById('guessResultTitle').textContent = 'Настоящий геммолог!';
    } else if (score >= 3) {
        document.getElementById('guessResultIcon').textContent = '💎';
        document.getElementById('guessResultTitle').textContent = 'Хороший результат!';
    } else {
        document.getElementById('guessResultIcon').textContent = '🔍';
        document.getElementById('guessResultTitle').textContent = 'Есть повод заглянуть в каталог!';
    }
}

// --- Логика Квиза 2: Знак зодиака ---
function initZodiacQuiz() {
    const grid = document.getElementById('zodiacGrid');
    const resultBox = document.getElementById('zodiacResult');
    let activeGem = null;

    ZODIAC_GEMS.forEach(item => {
        const btn = document.createElement('button');
        btn.className = 'zodiac-btn';
        btn.innerHTML = `
            <span class="zodiac-btn__symbol">${item.symbol}</span>
            <span class="zodiac-btn__name">${item.sign}</span>
            <span class="zodiac-btn__dates">${item.dates}</span>
        `;

        btn.addEventListener('click', () => {
            document.querySelectorAll('.zodiac-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const gem = gemsData.find(g => g.id === item.gemId);
            if (!gem) return;

            activeGem = gem;
            document.getElementById('zodiacGemIcon').textContent = gem.icon;
            document.getElementById('zodiacSignTitle').textContent = `${item.symbol} ${item.sign} (${item.dates})`;
            document.getElementById('zodiacGemName').textContent = `${gem.name} (${gem.latin})`;
            document.getElementById('zodiacReason').textContent = item.reason;

            resultBox.style.display = 'block';
        });

        grid.appendChild(btn);
    });

    document.getElementById('zodiacOpenModalBtn').addEventListener('click', () => {
        if (activeGem) openModal(activeGem);
    });
}
//new fun
function initSort() {
    const sortSelect = document.getElementById('sortSelect');
    if (!sortSelect) return;

    sortSelect.addEventListener('change', (e) => {
        currentSort = e.target.value;
        applyFilters();
    });
}

// Вспомогательная функция для парсинга чисел и диапазонов ("1.762-1.770" -> 1.766)
function getNumericValue(valStr) {
    const parts = String(valStr).split('-').map(Number);
    if (parts.length === 2 && !isNaN(parts[0]) && !isNaN(parts[1])) {
        return (parts[0] + parts[1]) / 2;
    }
    return parseFloat(valStr) || 0;
}

// Веса редкости по категориям (чем выше балл, тем реже камень)
const RARITY_WEIGHTS = {
    'rare': 4,          // Редкий
    'precious': 3,      // Драгоценный
    'semi-precious': 2, // Полудрагоценный
    'organic': 1        // Органический
};

// Обновлённая функция фильтрации и сортировки
function applyFilters() {
    let filtered = [...gemsData]; // Создаём копию массива, чтобы не мутировать исходный

    // 1. Фильтрация по категории
    if (currentFilter !== 'all') {
        filtered = filtered.filter(gem => gem.category === currentFilter);
    }

    // 2. Поиск по тексту
    if (currentQuery) {
        filtered = filtered.filter(gem =>
            gem.name.toLowerCase().includes(currentQuery) ||
            gem.latin.toLowerCase().includes(currentQuery) ||
            gem.shortDesc.toLowerCase().includes(currentQuery) ||
            gem.categoryName.toLowerCase().includes(currentQuery)
        );
    }

    // 3. Сортировка
    if (currentSort !== 'default') {
        filtered.sort((a, b) => {
            switch (currentSort) {
                case 'hardness-desc':
                    return getNumericValue(b.hardness) - getNumericValue(a.hardness);
                case 'hardness-asc':
                    return getNumericValue(a.hardness) - getNumericValue(b.hardness);

                case 'rarity-desc':
                    return (RARITY_WEIGHTS[b.category] || 0) - (RARITY_WEIGHTS[a.category] || 0);
                case 'rarity-asc':
                    return (RARITY_WEIGHTS[a.category] || 0) - (RARITY_WEIGHTS[b.category] || 0);

                case 'refraction-desc':
                    return getNumericValue(b.refraction) - getNumericValue(a.refraction);
                case 'refraction-asc':
                    return getNumericValue(a.refraction) - getNumericValue(b.refraction);

                default:
                    return 0;
            }
        });
    }

    renderGems(filtered);
}


