// Состояние приложения
const state = {
    currentUser: null,
    cards: [],
    editingCardId: null,
    searchResults: [],
    language: 'ru' // 'ru' или 'en'
};

// Данные пользователей (в реальном приложении это хранилось бы на сервере)
const users = JSON.parse(localStorage.getItem('wishlist_users')) || [];

// Данные карточек (в реальном приложении это хранилось бы на сервере)
const allCards = JSON.parse(localStorage.getItem('wishlist_cards')) || [];

// Тексты для мультиязычности
const translations = {
    ru: {
        // Навигация
        'nav-dashboard': 'Мои желания',
        'nav-search': 'Найти желания',
        'nav-profile': 'Профиль',
        'nav-logout': 'Выйти',
        'nav-home': 'Главная',
        
        // Страницы
        'dashboard-title': 'Мои карточки желаний',
        'create-card-btn': 'Создать карточку',
        'search-title': 'Найти карточки желаний других пользователей',
        'search-placeholder': 'Введите ID пользователя (например: 123456)',
        'search-btn': 'Найти',
        'search-tip': 'Попросите друга поделиться его ID, чтобы увидеть его список желаний!',
        'no-cards': 'У вас пока нет карточек желаний',
        'no-cards-sub': 'Создайте свою первую карточку, нажав на кнопку "Создать карточку"',
        'no-results': 'Карточки не найдены',
        'no-results-sub': 'Пользователь с ID {id} не найден или у него нет карточек желаний',
        
        // Регистрация
        'register-title': 'Регистрация',
        'firstname': 'Имя',
        'lastname': 'Фамилия',
        'email': 'Электронная почта',
        'password': 'Пароль',
        'birthdate': 'Дата рождения',
        'register-btn': 'Зарегистрироваться',
        'have-account': 'Уже есть аккаунт?',
        'login-link': 'Войти',
        
        // Вход
        'login-title': 'Вход',
        'login-btn': 'Войти',
        'no-account': 'Нет аккаунта?',
        'register-link': 'Зарегистрироваться',
        
        // Профиль
        'profile-title': 'Мой профиль',
        'profile-bio': 'О себе',
        'profile-bio-placeholder': 'Расскажите немного о себе...',
        'save-bio': 'Сохранить',
        'birthdate-label': 'Дата рождения:',
        'birthdate-notset': 'не указана',
        'stats-cards': 'Карточек желаний',
        'stats-wishes': 'Всего желаний',
        'stats-days': 'Дней с нами',
        
        // Карточка
        'card-modal-new': 'Новая карточка желаний',
        'card-modal-edit': 'Редактировать карточку',
        'card-title-label': 'Название карточки',
        'card-title-placeholder': 'Например: Мой день рождения',
        'card-theme-label': 'Тема карточки',
        'card-wishes-label': 'Желания (подарки)',
        'add-wish': 'Добавить желание',
        'save-card': 'Сохранить карточку',
        'wish-name-placeholder': 'Название подарка',
        'wish-link-placeholder': 'Ссылка на подарок (необязательно)',
        
        // Темы карточек
        'theme-birthday': '🎂 День рождения',
        'theme-newyear': '🎄 Новый год',
        'theme-christmas': '🎅 Рождество',
        'theme-easter': '🐣 Пасха',
        'theme-valentine': '❤️ День святого Валентина',
        'theme-halloween': '🎃 Хэллоуин',
        'theme-general': '🎁 Общий праздник',
        
        // Футер
        'footer-description': 'Сайт для записи и обмена желаниями с друзьями и близкими',
        'footer-about': 'О проекте',
        'footer-links': 'Ссылки',
        'footer-home': 'Главная',
        'footer-faq': 'FAQ',
        'footer-support': 'Поддержка @Sunrrish',
        'footer-privacy': 'Конфиденциальность',
        'footer-terms': 'Условия использования',
        'footer-copyright': 'WishMap. Все права защищены. Сделано с ❤️ для всех, кто верит в чудеса',
        
        // Общие
        'your-id': 'Ваш ID:',
        'reserve-btn': 'Забронировать подарок',
        'reserved-btn': 'Подарок забронирован',
        'edit-btn': 'Редактировать',
        'delete-btn': 'Удалить',
        'save-btn': 'Сохранить',
        'cancel-btn': 'Отмена'
    },
    en: {
        // Навигация
        'nav-dashboard': 'My Wishes',
        'nav-search': 'Find Wishes',
        'nav-profile': 'Profile',
        'nav-logout': 'Logout',
        'nav-home': 'Home',
        
        // Страницы
        'dashboard-title': 'My Wish Cards',
        'create-card-btn': 'Create Card',
        'search-title': 'Find Other Users\' Wish Cards',
        'search-placeholder': 'Enter user ID (e.g.: 123456)',
        'search-btn': 'Search',
        'search-tip': 'Ask a friend to share their ID to see their wish list!',
        'no-cards': 'You don\'t have any wish cards yet',
        'no-cards-sub': 'Create your first card by clicking "Create Card" button',
        'no-results': 'Cards not found',
        'no-results-sub': 'User with ID {id} not found or has no wish cards',
        
        // Регистрация
        'register-title': 'Registration',
        'firstname': 'First Name',
        'lastname': 'Last Name',
        'email': 'Email',
        'password': 'Password',
        'birthdate': 'Birth Date',
        'register-btn': 'Register',
        'have-account': 'Already have an account?',
        'login-link': 'Login',
        
        // Вход
        'login-title': 'Login',
        'login-btn': 'Login',
        'no-account': 'Don\'t have an account?',
        'register-link': 'Register',
        
        // Профиль
        'profile-title': 'My Profile',
        'profile-bio': 'About Me',
        'profile-bio-placeholder': 'Tell a little about yourself...',
        'save-bio': 'Save',
        'birthdate-label': 'Birth Date:',
        'birthdate-notset': 'not specified',
        'stats-cards': 'Wish Cards',
        'stats-wishes': 'Total Wishes',
        'stats-days': 'Days with us',
        
        // Карточка
        'card-modal-new': 'New Wish Card',
        'card-modal-edit': 'Edit Wish Card',
        'card-title-label': 'Card Title',
        'card-title-placeholder': 'For example: My Birthday',
        'card-theme-label': 'Card Theme',
        'card-wishes-label': 'Wishes (Gifts)',
        'add-wish': 'Add Wish',
        'save-card': 'Save Card',
        'wish-name-placeholder': 'Gift name',
        'wish-link-placeholder': 'Link to gift (optional)',
        
        // Темы карточек
        'theme-birthday': '🎂 Birthday',
        'theme-newyear': '🎄 New Year',
        'theme-christmas': '🎅 Christmas',
        'theme-easter': '🐣 Easter',
        'theme-valentine': '❤️ Valentine\'s Day',
        'theme-halloween': '🎃 Halloween',
        'theme-general': '🎁 General Holiday',
        
        // Футер
        'footer-description': 'Website for recording and sharing wishes with friends and loved ones',
        'footer-about': 'About Project',
        'footer-links': 'Links',
        'footer-home': 'Home',
        'footer-faq': 'FAQ',
        'footer-support': 'Support @Sunrrish',
        'footer-privacy': 'Privacy',
        'footer-terms': 'Terms of Use',
        'footer-copyright': 'WishMap. All rights reserved. Made with ❤️ for everyone who believes in miracles',
        
        // Общие
        'your-id': 'Your ID:',
        'reserve-btn': 'Reserve gift',
        'reserved-btn': 'Gift reserved',
        'edit-btn': 'Edit',
        'delete-btn': 'Delete',
        'save-btn': 'Save',
        'cancel-btn': 'Cancel'
    }
};

// DOM элементы
const pages = {
    register: document.getElementById('register-page'),
    login: document.getElementById('login-page'),
    dashboard: document.getElementById('dashboard-page'),
    search: document.getElementById('search-page'),
    profile: document.getElementById('profile-page')
};

const navDashboard = document.getElementById('nav-dashboard');
const navSearch = document.getElementById('nav-search');
const navProfile = document.getElementById('nav-profile');
const navLogout = document.getElementById('nav-logout');
const userInfo = document.getElementById('user-info');
const userIdDisplay = document.getElementById('user-id-display');
const usernameDisplay = document.getElementById('username-display');
const languageToggle = document.getElementById('language-toggle');
const showLogin = document.getElementById('show-login');
const showRegister = document.getElementById('show-register');
const registerForm = document.getElementById('register-form');
const loginForm = document.getElementById('login-form');
const createCardBtn = document.getElementById('create-card-btn');
const myCardsContainer = document.getElementById('my-cards-container');
const searchForm = document.getElementById('search-form');
const searchResults = document.getElementById('search-results');
const cardModal = document.getElementById('card-modal');
const closeModal = document.getElementById('close-modal');
const cardForm = document.getElementById('card-form');
const modalTitle = document.getElementById('modal-title');
const wishesContainer = document.getElementById('wishes-container');
const addWishBtn = document.getElementById('add-wish-btn');
const profileAvatar = document.getElementById('profile-avatar');
const changeAvatarBtn = document.getElementById('change-avatar-btn');
const avatarUpload = document.getElementById('avatar-upload');
const profileFullname = document.getElementById('profile-fullname');
const profileEmail = document.getElementById('profile-email');
const profileBirthdate = document.getElementById('profile-birthdate');
const profileIdDisplay = document.getElementById('profile-id-display');
const profileBio = document.getElementById('profile-bio');
const saveBioBtn = document.getElementById('save-bio-btn');
const statsCardsCount = document.getElementById('stats-cards-count');
const statsWishesCount = document.getElementById('stats-wishes-count');
const statsDays = document.getElementById('stats-days');

// Элементы футера
const footerHome = document.getElementById('footer-home');
const footerFaq = document.getElementById('footer-faq');
const footerPrivacy = document.getElementById('footer-privacy');
const footerTerms = document.getElementById('footer-terms');

// Функции для работы с LocalStorage
function saveUsers() {
    localStorage.setItem('wishlist_users', JSON.stringify(users));
}

function saveCards() {
    localStorage.setItem('wishlist_cards', JSON.stringify(allCards));
}

// Генерация случайного ID
function generateId() {
    return Math.floor(100000 + Math.random() * 900000).toString();
}

// Показать страницу
function showPage(pageName) {
    Object.values(pages).forEach(page => {
        if (page) page.classList.add('hidden');
    });
    if (pages[pageName]) {
        pages[pageName].classList.remove('hidden');
    }
    
    if (pageName === 'dashboard') {
        loadUserCards();
    } else if (pageName === 'profile') {
        loadProfile();
    }
}

// Инициализация при загрузке страницы
function init() {
    // Загружаем язык
    const savedLanguage = localStorage.getItem('wishlist_language');
    if (savedLanguage) {
        state.language = savedLanguage;
    }
    
    // Проверяем, есть ли авторизованный пользователь
    const currentUser = JSON.parse(localStorage.getItem('wishlist_currentUser'));
    if (currentUser) {
        state.currentUser = currentUser;
        showAuthenticatedUI();
        showPage('dashboard');
    } else {
        showPage('register');
    }

    // Применяем язык
    applyLanguage();
    
    // Назначаем обработчики событий
    setupEventListeners();
}

// Применение языка
function applyLanguage() {
    const lang = state.language;
    const t = translations[lang];
    
    // Обновляем текст на кнопке языка
    if (languageToggle) {
        languageToggle.innerHTML = `<i class="fas fa-globe"></i> ${lang === 'ru' ? 'EN' : 'RU'}`;
    }
    
    // Навигация
    if (navDashboard) navDashboard.innerHTML = `<i class="fas fa-gift"></i> ${t['nav-dashboard']}`;
    if (navSearch) navSearch.innerHTML = `<i class="fas fa-search"></i> ${t['nav-search']}`;
    if (navProfile) navProfile.innerHTML = `<i class="fas fa-user-circle"></i> ${t['nav-profile']}`;
    if (navLogout) navLogout.innerHTML = `<i class="fas fa-sign-out-alt"></i> ${t['nav-logout']}`;
    
    // Заголовки страниц
    const dashboardTitle = document.querySelector('#dashboard-page h2');
    if (dashboardTitle) dashboardTitle.innerHTML = `<i class="fas fa-gift"></i> ${t['dashboard-title']}`;
    
    const searchTitle = document.querySelector('#search-page h2');
    if (searchTitle) searchTitle.innerHTML = `<i class="fas fa-search"></i> ${t['search-title']}`;
    
    const profileTitle = document.querySelector('#profile-page h2');
    if (profileTitle) profileTitle.innerHTML = `<i class="fas fa-user-circle"></i> ${t['profile-title']}`;
    
    // Кнопки
    if (createCardBtn) createCardBtn.innerHTML = `<i class="fas fa-plus"></i> ${t['create-card-btn']}`;
    
    const searchBtn = document.querySelector('#search-form button');
    if (searchBtn) searchBtn.innerHTML = `<i class="fas fa-search"></i> ${t['search-btn']}`;
    
    // Плейсхолдеры
    const searchInput = document.getElementById('search-user-id');
    if (searchInput) searchInput.placeholder = t['search-placeholder'];
    
    const cardTitleInput = document.getElementById('card-title-input');
    if (cardTitleInput) cardTitleInput.placeholder = t['card-title-placeholder'];
    
    // Формы
    const registerTitle = document.querySelector('#register-page h2');
    if (registerTitle) registerTitle.innerHTML = `<i class="fas fa-user-plus"></i> ${t['register-title']}`;
    
    const loginTitle = document.querySelector('#login-page h2');
    if (loginTitle) loginTitle.innerHTML = `<i class="fas fa-sign-in-alt"></i> ${t['login-title']}`;
    
    // Обновляем подсказки поиска
    const searchTips = document.querySelector('.search-tips p');
    if (searchTips) {
        searchTips.innerHTML = `<i class="fas fa-lightbulb"></i> ${t['search-tip']}`;
    }
    
    // Обновляем текст в переключении форм
    const registerToggle = document.querySelector('#register-page .toggle-auth');
    if (registerToggle) {
        registerToggle.innerHTML = `${t['have-account']} <a href="#" id="show-login">${t['login-link']}</a>`;
    }
    
    const loginToggle = document.querySelector('#login-page .toggle-auth');
    if (loginToggle) {
        loginToggle.innerHTML = `${t['no-account']} <a href="#" id="show-register">${t['register-link']}</a>`;
    }
    
    // Обновляем метки в форме регистрации
    const regLabels = {
        'reg-firstname': t['firstname'],
        'reg-lastname': t['lastname'],
        'reg-email': t['email'],
        'reg-password': t['password'],
        'reg-birthdate': t['birthdate']
    };
    
    Object.keys(regLabels).forEach(id => {
        const label = document.querySelector(`label[for="${id}"]`);
        if (label) {
            const iconType = id.includes('firstname') ? 'user' : 
                            id.includes('lastname') ? 'user' : 
                            id.includes('email') ? 'envelope' : 
                            id.includes('password') ? 'lock' : 
                            id.includes('birthdate') ? 'calendar' : 'user';
            label.innerHTML = `<i class="fas fa-${iconType}"></i> ${regLabels[id]}`;
        }
    });
    
    // Обновляем кнопки в форме
    const registerBtn = document.querySelector('#register-form button');
    if (registerBtn) registerBtn.innerHTML = `<i class="fas fa-user-check"></i> ${t['register-btn']}`;
    
    const loginBtn = document.querySelector('#login-form button');
    if (loginBtn) loginBtn.innerHTML = `<i class="fas fa-sign-in-alt"></i> ${t['login-btn']}`;
    
    // Футер
    const footerDesc = document.querySelector('.footer-description');
    if (footerDesc) footerDesc.textContent = t['footer-description'];
    
    const footerAbout = document.querySelector('.footer-section:nth-child(2) h3');
    if (footerAbout) footerAbout.innerHTML = `<i class="fas fa-info-circle"></i> ${t['footer-about']}`;
    
    const footerLinksHeader = document.querySelector('.footer-section:nth-child(3) h3');
    if (footerLinksHeader) footerLinksHeader.innerHTML = `<i class="fas fa-link"></i> ${t['footer-links']}`;
    
    const footerLinks = {
        'footer-home': t['footer-home'],
        'footer-faq': t['footer-faq'],
        'footer-support': t['footer-support'],
        'footer-privacy': t['footer-privacy'],
        'footer-terms': t['footer-terms']
    };
    
    Object.keys(footerLinks).forEach(id => {
        const link = document.getElementById(id);
        if (link) {
            const icon = link.querySelector('i');
            if (icon) {
                link.innerHTML = `<i class="${icon.className}"></i> ${footerLinks[id]}`;
            }
        }
    });
    
    const footerCopyright = document.querySelector('.footer-bottom p');
    if (footerCopyright) {
        footerCopyright.innerHTML = `&copy; 2023 WishMap. ${t['footer-copyright']}`;
    }
    
    // Обновляем опции тем карточек
    const themeOptions = {
        'birthday': t['theme-birthday'],
        'newyear': t['theme-newyear'],
        'christmas': t['theme-christmas'],
        'easter': t['theme-easter'],
        'valentine': t['theme-valentine'],
        'halloween': t['theme-halloween'],
        'general': t['theme-general']
    };
    
    const themeSelect = document.getElementById('card-theme');
    if (themeSelect) {
        Array.from(themeSelect.options).forEach(option => {
            if (themeOptions[option.value]) {
                option.textContent = themeOptions[option.value];
            }
        });
    }
    
    // Обновляем метки в модальном окне карточки
    const cardTitleLabel = document.querySelector('label[for="card-title-input"]');
    if (cardTitleLabel) cardTitleLabel.innerHTML = `<i class="fas fa-heading"></i> ${t['card-title-label']}`;
    
    const cardThemeLabel = document.querySelector('label[for="card-theme"]');
    if (cardThemeLabel) cardThemeLabel.innerHTML = `<i class="fas fa-palette"></i> ${t['card-theme-label']}`;
    
    const cardWishesLabel = document.querySelector('#card-form .form-group:nth-child(3) label');
    if (cardWishesLabel) cardWishesLabel.innerHTML = `<i class="fas fa-wishlist"></i> ${t['card-wishes-label']}`;
    
    if (addWishBtn) addWishBtn.innerHTML = `<i class="fas fa-plus"></i> ${t['add-wish']}`;
    
    const cardSubmitBtn = document.querySelector('#card-form button[type="submit"]');
    if (cardSubmitBtn) cardSubmitBtn.innerHTML = `<i class="fas fa-save"></i> ${t['save-card']}`;
    
    // Обновляем метки в профиле
    const profileBioLabel = document.querySelector('#profile-page .profile-section h3');
    if (profileBioLabel) profileBioLabel.innerHTML = `<i class="fas fa-edit"></i> ${t['profile-bio']}`;
    
    if (profileBio) profileBio.placeholder = t['profile-bio-placeholder'];
    if (saveBioBtn) saveBioBtn.innerHTML = `<i class="fas fa-save"></i> ${t['save-bio']}`;
    
    // Обновляем статистику
    const statLabels = document.querySelectorAll('.stat-label');
    if (statLabels.length >= 3) {
        statLabels[0].textContent = t['stats-cards'];
        statLabels[1].textContent = t['stats-wishes'];
        statLabels[2].textContent = t['stats-days'];
    }
}

// Показать UI для авторизованного пользователя
function showAuthenticatedUI() {
    if (userInfo) userInfo.classList.remove('hidden');
    if (userIdDisplay) userIdDisplay.textContent = state.currentUser.id;
    if (usernameDisplay) usernameDisplay.textContent = state.currentUser.username || state.currentUser.email;
}

// Назначение обработчиков событий
function setupEventListeners() {
    // Навигация
    if (navDashboard) navDashboard.addEventListener('click', (e) => {
        e.preventDefault();
        showPage('dashboard');
    });
    
    if (navSearch) navSearch.addEventListener('click', (e) => {
        e.preventDefault();
        showPage('search');
    });
    
    if (navProfile) navProfile.addEventListener('click', (e) => {
        e.preventDefault();
        showPage('profile');
    });
    
    if (navLogout) navLogout.addEventListener('click', (e) => {
        e.preventDefault();
        logout();
    });
    
    // Переключение языка
    if (languageToggle) languageToggle.addEventListener('click', (e) => {
        e.preventDefault();
        state.language = state.language === 'ru' ? 'en' : 'ru';
        localStorage.setItem('wishlist_language', state.language);
        applyLanguage();
        
        // Обновляем карточки если они отображены
        if (pages.dashboard && !pages.dashboard.classList.contains('hidden')) {
            loadUserCards();
        }
    });
    
    // Переключение между регистрацией и входом
    if (showLogin) showLogin.addEventListener('click', (e) => {
        e.preventDefault();
        showPage('login');
    });
    
    if (showRegister) showRegister.addEventListener('click', (e) => {
        e.preventDefault();
        showPage('register');
    });
    
    // Форма регистрации
    if (registerForm) registerForm.addEventListener('submit', handleRegister);
    
    // Форма входа
    if (loginForm) loginForm.addEventListener('submit', handleLogin);
    
    // Создание карточки
    if (createCardBtn) createCardBtn.addEventListener('click', () => {
        openCardModal();
    });
    
    // Поиск карточек
    if (searchForm) searchForm.addEventListener('submit', (e) => {
        e.preventDefault();
        handleSearch(e);
    });
    
    // Модальное окно
    if (closeModal) closeModal.addEventListener('click', () => {
        cardModal.classList.add('hidden');
    });
    
    // Добавление нового желания
    if (addWishBtn) addWishBtn.addEventListener('click', addWishField);
    
    // Форма карточки
    if (cardForm) cardForm.addEventListener('submit', handleCardSubmit);
    
    // Закрытие модального окна при клике вне его
    if (cardModal) cardModal.addEventListener('click', (e) => {
        if (e.target === cardModal) {
            cardModal.classList.add('hidden');
        }
    });
    
    // Аватар профиля
    if (changeAvatarBtn) changeAvatarBtn.addEventListener('click', () => {
        if (avatarUpload) avatarUpload.click();
    });
    
    if (avatarUpload) avatarUpload.addEventListener('change', handleAvatarUpload);
    
    // Сохранение био
    if (saveBioBtn) saveBioBtn.addEventListener('click', saveBio);
    
    // Футер ссылки
    if (footerHome) footerHome.addEventListener('click', (e) => {
        e.preventDefault();
        showPage('dashboard');
    });
    
    if (footerFaq) footerFaq.addEventListener('click', (e) => {
        e.preventDefault();
        alert(translations[state.language]['footer-faq'] + ': Здесь будет раздел с часто задаваемыми вопросами');
    });
    
    if (footerPrivacy) footerPrivacy.addEventListener('click', (e) => {
        e.preventDefault();
        alert(translations[state.language]['footer-privacy'] + ': Здесь будет политика конфиденциальности');
    });
    
    if (footerTerms) footerTerms.addEventListener('click', (e) => {
        e.preventDefault();
        alert(translations[state.language]['footer-terms'] + ': Здесь будут условия использования');
    });
}

// Обработка регистрации
function handleRegister(e) {
    e.preventDefault();
    
    const firstname = document.getElementById('reg-firstname').value;
    const lastname = document.getElementById('reg-lastname').value;
    const email = document.getElementById('reg-email').value;
    const password = document.getElementById('reg-password').value;
    const birthdate = document.getElementById('reg-birthdate').value;
    
    // Проверяем, не существует ли пользователь с таким email
    const existingUser = users.find(user => user.email === email);
    if (existingUser) {
        alert(state.language === 'ru' ? 'Пользователь с таким email уже существует' : 'User with this email already exists');
        return;
    }
    
    // Создаем нового пользователя
    const newUser = {
        id: generateId(),
        firstname,
        lastname,
        username: email.split('@')[0],
        email,
        password, // В реальном приложении пароль должен быть захеширован
        birthdate: birthdate || null,
        bio: '',
        avatar: null,
        createdAt: new Date().toISOString()
    };
    
    users.push(newUser);
    saveUsers();
    
    // Авторизуем пользователя
    state.currentUser = newUser;
    localStorage.setItem('wishlist_currentUser', JSON.stringify(newUser));
    
    showAuthenticatedUI();
    showPage('dashboard');
    
    // Очищаем форму
    if (registerForm) registerForm.reset();
}

// Обработка входа
function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    
    // Ищем пользователя
    const user = users.find(user => user.email === email && user.password === password);
    
    if (!user) {
        alert(state.language === 'ru' ? 'Неверный email или пароль' : 'Invalid email or password');
        return;
    }
    
    // Авторизуем пользователя
    state.currentUser = user;
    localStorage.setItem('wishlist_currentUser', JSON.stringify(user));
    
    showAuthenticatedUI();
    showPage('dashboard');
    
    // Очищаем форму
    if (loginForm) loginForm.reset();
}

// Выход из системы
function logout() {
    state.currentUser = null;
    localStorage.removeItem('wishlist_currentUser');
    
    if (userInfo) userInfo.classList.add('hidden');
    showPage('register');
}

// Загрузка карточек пользователя
function loadUserCards() {
    if (!myCardsContainer) return;
    
    // Фильтруем карточки текущего пользователя
    state.cards = allCards.filter(card => card.userId === state.currentUser.id);
    
    // Очищаем контейнер
    myCardsContainer.innerHTML = '';
    
    // Если карточек нет, показываем сообщение
    if (state.cards.length === 0) {
        const t = translations[state.language];
        myCardsContainer.innerHTML = `
            <div style="text-align: center; grid-column: 1/-1; padding: 40px;">
                <i class="fas fa-gift" style="font-size: 60px; color: #ddd; margin-bottom: 20px;"></i>
                <h3>${t['no-cards']}</h3>
                <p>${t['no-cards-sub']}</p>
            </div>
        `;
        return;
    }
    
    // Отображаем карточки
    state.cards.forEach(card => {
        myCardsContainer.appendChild(createCardElement(card, true));
    });
}

// Создание элемента карточки
function createCardElement(card, isEditable = false) {
    const cardElement = document.createElement('div');
    cardElement.className = 'wish-card';
    cardElement.dataset.cardId = card.id;
    
    // Определяем тему карточки
    const themeClass = `${card.theme}-theme`;
    const t = translations[state.language];
    
    cardElement.innerHTML = `
        <div class="card-header ${themeClass}">
            ${isEditable ? `
                <div class="card-actions">
                    <button class="card-action-btn edit-card-btn" title="${t['edit-btn']}">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="card-action-btn delete-card-btn" title="${t['delete-btn']}">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            ` : ''}
            <div class="card-theme">${getThemeName(card.theme)}</div>
            <h3 class="card-title">${card.title}</h3>
        </div>
        <div class="card-content">
            ${card.wishes.map((wish, index) => `
                <div class="wish-item">
                    <div class="wish-info">
                        <div class="wish-name">${wish.name}</div>
                        ${wish.link ? `<a href="${wish.link}" target="_blank" class="wish-link">${wish.link}</a>` : ''}
                    </div>
                    ${!isEditable ? `
                        <div class="wish-actions">
                            <button class="wish-action-btn reserve-btn" data-card-id="${card.id}" data-wish-index="${index}" title="${wish.reserved ? t['reserved-btn'] : t['reserve-btn']}">
                                <i class="fas ${wish.reserved ? 'fa-check' : 'fa-gift'}"></i>
                            </button>
                        </div>
                    ` : ''}
                </div>
            `).join('')}
        </div>
    `;
    
    // Добавляем обработчики событий для кнопок редактирования/удаления
    if (isEditable) {
        const editBtn = cardElement.querySelector('.edit-card-btn');
        const deleteBtn = cardElement.querySelector('.delete-card-btn');
        
        if (editBtn) editBtn.addEventListener('click', () => {
            openCardModal(card.id);
        });
        
        if (deleteBtn) deleteBtn.addEventListener('click', () => {
            const confirmMessage = state.language === 'ru' 
                ? 'Вы уверены, что хотите удалить эту карточку?' 
                : 'Are you sure you want to delete this card?';
            
            if (confirm(confirmMessage)) {
                deleteCard(card.id);
            }
        });
    } else {
        // Добавляем обработчики для кнопок бронирования подарков
        const reserveBtns = cardElement.querySelectorAll('.reserve-btn');
        reserveBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const cardId = e.target.closest('.reserve-btn').dataset.cardId;
                const wishIndex = e.target.closest('.reserve-btn').dataset.wishIndex;
                reserveWish(cardId, wishIndex);
            });
        });
    }
    
    return cardElement;
}

// Получение названия темы
function getThemeName(theme) {
    const t = translations[state.language];
    const themes = {
        birthday: t['theme-birthday'],
        newyear: t['theme-newyear'],
        christmas: t['theme-christmas'],
        easter: t['theme-easter'],
        valentine: t['theme-valentine'],
        halloween: t['theme-halloween'],
        general: t['theme-general']
    };
    
    return themes[theme] || 'Другое';
}

// Загрузка профиля
function loadProfile() {
    if (!state.currentUser) return;
    
    // Обновляем информацию профиля
    const fullname = `${state.currentUser.firstname || ''} ${state.currentUser.lastname || ''}`.trim() || state.currentUser.email;
    if (profileFullname) profileFullname.textContent = fullname;
    if (profileEmail) profileEmail.textContent = state.currentUser.email;
    
    const t = translations[state.language];
    if (state.currentUser.birthdate && profileBirthdate) {
        const birthDate = new Date(state.currentUser.birthdate);
        profileBirthdate.textContent = `${t['birthdate-label']} ${birthDate.toLocaleDateString(state.language === 'ru' ? 'ru-RU' : 'en-US')}`;
    } else if (profileBirthdate) {
        profileBirthdate.textContent = `${t['birthdate-label']} ${t['birthdate-notset']}`;
    }
    
    if (profileIdDisplay) profileIdDisplay.textContent = state.currentUser.id;
    if (profileBio) profileBio.value = state.currentUser.bio || '';
    
    // Загружаем аватар если есть
    if (state.currentUser.avatar && profileAvatar) {
        profileAvatar.style.backgroundImage = `url(${state.currentUser.avatar})`;
        profileAvatar.style.backgroundSize = 'cover';
        profileAvatar.style.backgroundPosition = 'center';
        profileAvatar.innerHTML = '';
    } else if (profileAvatar) {
        profileAvatar.style.backgroundImage = '';
        profileAvatar.innerHTML = '<i class="fas fa-user"></i>';
    }
    
    // Обновляем статистику
    const userCards = allCards.filter(card => card.userId === state.currentUser.id);
    const totalWishes = userCards.reduce((sum, card) => sum + card.wishes.length, 0);
    
    if (statsCardsCount) statsCardsCount.textContent = userCards.length;
    if (statsWishesCount) statsWishesCount.textContent = totalWishes;
    
    // Вычисляем дни с нами
    if (state.currentUser.createdAt && statsDays) {
        const createdDate = new Date(state.currentUser.createdAt);
        const today = new Date();
        const diffTime = Math.abs(today - createdDate);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        statsDays.textContent = diffDays;
    }
}

// Сохранение био
function saveBio() {
    if (!state.currentUser) return;
    
    if (profileBio) state.currentUser.bio = profileBio.value;
    
    // Обновляем в массиве пользователей
    const userIndex = users.findIndex(u => u.id === state.currentUser.id);
    if (userIndex !== -1) {
        users[userIndex] = state.currentUser;
        saveUsers();
    }
    
    // Сохраняем в localStorage
    localStorage.setItem('wishlist_currentUser', JSON.stringify(state.currentUser));
    
    alert(state.language === 'ru' ? 'Информация сохранена!' : 'Information saved!');
}

// Загрузка аватара
function handleAvatarUpload(e) {
    const file = e.target.files[0];
    if (!file) return;
    
    // Проверяем размер файла (макс 2MB)
    if (file.size > 2 * 1024 * 1024) {
        alert(state.language === 'ru' ? 'Файл слишком большой. Максимальный размер 2MB.' : 'File is too large. Maximum size is 2MB.');
        return;
    }
    
    const reader = new FileReader();
    reader.onload = function(event) {
        state.currentUser.avatar = event.target.result;
        
        // Обновляем в массиве пользователей
        const userIndex = users.findIndex(u => u.id === state.currentUser.id);
        if (userIndex !== -1) {
            users[userIndex] = state.currentUser;
            saveUsers();
        }
        
        // Сохраняем в localStorage
        localStorage.setItem('wishlist_currentUser', JSON.stringify(state.currentUser));
        
        // Обновляем отображение
        if (profileAvatar) {
            profileAvatar.style.backgroundImage = `url(${state.currentUser.avatar})`;
            profileAvatar.style.backgroundSize = 'cover';
            profileAvatar.style.backgroundPosition = 'center';
            profileAvatar.innerHTML = '';
        }
    };
    
    reader.onerror = function() {
        alert(state.language === 'ru' ? 'Ошибка при загрузке изображения' : 'Error loading image');
    };
    
    reader.readAsDataURL(file);
}

// Открытие модального окна для создания/редактирования карточки
function openCardModal(cardId = null) {
    state.editingCardId = cardId;
    
    // Очищаем контейнер с желаниями
    if (wishesContainer) wishesContainer.innerHTML = '';
    
    const t = translations[state.language];
    
    if (cardId) {
        // Редактирование существующей карточки
        const card = allCards.find(c => c.id === cardId);
        if (!card) return;
        
        if (modalTitle) modalTitle.innerHTML = `<i class="fas fa-gift"></i> ${t['card-modal-edit']}`;
        const cardTitleInput = document.getElementById('card-title-input');
        if (cardTitleInput) cardTitleInput.value = card.title;
        
        const cardThemeSelect = document.getElementById('card-theme');
        if (cardThemeSelect) cardThemeSelect.value = card.theme;
        
        // Добавляем поля для желаний
        card.wishes.forEach(wish => {
            addWishField(wish.name, wish.link);
        });
    } else {
        // Создание новой карточки
        if (modalTitle) modalTitle.innerHTML = `<i class="fas fa-gift"></i> ${t['card-modal-new']}`;
        
        const cardTitleInput = document.getElementById('card-title-input');
        if (cardTitleInput) cardTitleInput.value = '';
        
        const cardThemeSelect = document.getElementById('card-theme');
        if (cardThemeSelect) cardThemeSelect.value = 'birthday';
        
        // Добавляем одно пустое поле для желания
        addWishField();
    }
    
    if (cardModal) cardModal.classList.remove('hidden');
}

// Добавление поля для желания
function addWishField(name = '', link = '') {
    if (!wishesContainer) return;
    
    const t = translations[state.language];
    const wishElement = document.createElement('div');
    wishElement.className = 'wish-field';
    wishElement.innerHTML = `
        <div style="display: flex; gap: 10px; margin-bottom: 10px;">
            <input type="text" class="form-control wish-name" placeholder="${t['wish-name-placeholder']}" value="${name || ''}" required>
            <button type="button" class="wish-action-btn remove-wish-btn" style="flex-shrink: 0;">
                <i class="fas fa-times"></i>
            </button>
        </div>
        <input type="url" class="form-control wish-link" placeholder="${t['wish-link-placeholder']}" value="${link || ''}" style="margin-bottom: 15px;">
    `;
    
    wishesContainer.appendChild(wishElement);
    
    // Добавляем обработчик для кнопки удаления
    const removeBtn = wishElement.querySelector('.remove-wish-btn');
    if (removeBtn) {
        removeBtn.addEventListener('click', () => {
            wishElement.remove();
        });
    }
}

// Обработка сохранения карточки
function handleCardSubmit(e) {
    e.preventDefault();
    
    const titleInput = document.getElementById('card-title-input');
    const themeSelect = document.getElementById('card-theme');
    
    if (!titleInput || !themeSelect) return;
    
    const title = titleInput.value;
    const theme = themeSelect.value;
    
    // Собираем желания
    const wishes = [];
    const wishFields = wishesContainer.querySelectorAll('.wish-field');
    
    wishFields.forEach(field => {
        const nameInput = field.querySelector('.wish-name');
        const linkInput = field.querySelector('.wish-link');
        
        if (nameInput && nameInput.value.trim()) {
            wishes.push({
                name: nameInput.value.trim(),
                link: linkInput ? (linkInput.value.trim() || null) : null
            });
        }
    });
    
    if (wishes.length === 0) {
        alert(state.language === 'ru' ? 'Добавьте хотя бы одно желание' : 'Add at least one wish');
        return;
    }
    
    if (state.editingCardId) {
        // Обновляем существующую карточку
        const cardIndex = allCards.findIndex(c => c.id === state.editingCardId);
        if (cardIndex !== -1) {
            allCards[cardIndex].title = title;
            allCards[cardIndex].theme = theme;
            allCards[cardIndex].wishes = wishes;
            allCards[cardIndex].updatedAt = new Date().toISOString();
        }
    } else {
        // Создаем новую карточку
        const newCard = {
            id: generateId(),
            userId: state.currentUser.id,
            title,
            theme,
            wishes,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };
        
        allCards.push(newCard);
    }
    
    // Сохраняем в localStorage
    saveCards();
    
    // Закрываем модальное окно
    if (cardModal) cardModal.classList.add('hidden');
    
    // Обновляем отображение карточек
    loadUserCards();
    
    // Сбрасываем форму
    if (cardForm) cardForm.reset();
    state.editingCardId = null;
}

// Удаление карточки
function deleteCard(cardId) {
    const cardIndex = allCards.findIndex(c => c.id === cardId);
    if (cardIndex !== -1) {
        allCards.splice(cardIndex, 1);
        saveCards();
        loadUserCards();
    }
}

// Обработка поиска карточек
function handleSearch(e, userId = null) {
    e.preventDefault();
    
    let searchId = userId;
    if (!searchId) {
        const searchInput = document.getElementById('search-user-id');
        if (!searchInput) return;
        searchId = searchInput.value.trim();
    }
    
    if (!searchId) {
        alert(state.language === 'ru' ? 'Введите ID пользователя' : 'Enter user ID');
        return;
    }
    
    // Ищем карточки пользователя
    const userCards = allCards.filter(card => card.userId === searchId);
    
    // Очищаем результаты поиска
    if (searchResults) searchResults.innerHTML = '';
    
    const t = translations[state.language];
    
    if (userCards.length === 0) {
        searchResults.innerHTML = `
            <div style="text-align: center; padding: 40px; background-color: var(--white); border-radius: var(--radius); box-shadow: var(--shadow);">
                <i class="fas fa-search" style="font-size: 60px; color: #ddd; margin-bottom: 20px;"></i>
                <h3>${t['no-results']}</h3>
                <p>${t['no-results-sub'].replace('{id}', searchId)}</p>
            </div>
        `;
        return;
    }
    
    // Отображаем карточки пользователя
    const cardsContainer = document.createElement('div');
    cardsContainer.className = 'cards-container';
    
    userCards.forEach(card => {
        cardsContainer.appendChild(createCardElement(card, false));
    });
    
    if (searchResults) searchResults.appendChild(cardsContainer);
}

// Бронирование подарка
function reserveWish(cardId, wishIndex) {
    const card = allCards.find(c => c.id === cardId);
    if (!card) return;
    
    // Обновляем статус бронирования
    if (!card.wishes[wishIndex].reserved) {
        card.wishes[wishIndex].reserved = true;
        
        // Сохраняем изменения
        saveCards();
        
        const message = state.language === 'ru' 
            ? `Вы забронировали подарок: "${card.wishes[wishIndex].name}"\n\nТеперь другие пользователи увидят, что этот подарок уже забронирован.`
            : `You have reserved the gift: "${card.wishes[wishIndex].name}"\n\nNow other users will see that this gift is already reserved.`;
        
        alert(message);
        
        // Обновляем кнопку
        const reserveBtn = document.querySelector(`.reserve-btn[data-card-id="${cardId}"][data-wish-index="${wishIndex}"]`);
        if (reserveBtn) {
            reserveBtn.innerHTML = '<i class="fas fa-check"></i>';
            reserveBtn.title = translations[state.language]['reserved-btn'];
            reserveBtn.style.backgroundColor = 'var(--secondary)';
            reserveBtn.disabled = true;
        }
    }
}

// Инициализация приложения
document.addEventListener('DOMContentLoaded', init);