/* ==========================================================================
   PHOENIX 24/7 — Интерактивная логика страницы
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  /* ------------------------------------------------------------------------
     1. МОБИЛЬНОЕ МЕНЮ И ВЫПАДАЮЩИЕ ПУНКТЫ ШАПКИ
     ------------------------------------------------------------------------ */
  const burgerBtn = document.getElementById('burgerBtn');
  const mainNav = document.getElementById('mainNav');
  const subToggles = document.querySelectorAll('.nav__sub-toggle');

  if (burgerBtn && mainNav) {
    burgerBtn.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('is-open');
      burgerBtn.setAttribute('aria-expanded', String(isOpen));
    });
  }

  subToggles.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const parent = btn.closest('.nav__item--has-sub');
      const wasOpen = parent.classList.contains('is-open');
      document.querySelectorAll('.nav__item--has-sub.is-open').forEach((el) => {
        el.classList.remove('is-open');
        const toggle = el.querySelector('.nav__sub-toggle');
        if (toggle) toggle.setAttribute('aria-expanded', 'false');
      });
      if (!wasOpen) {
        parent.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  document.addEventListener('click', () => {
    document.querySelectorAll('.nav__item--has-sub.is-open').forEach((el) => {
      el.classList.remove('is-open');
      const toggle = el.querySelector('.nav__sub-toggle');
      if (toggle) toggle.setAttribute('aria-expanded', 'false');
    });
  });

  mainNav?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('is-open');
      burgerBtn?.setAttribute('aria-expanded', 'false');
    });
  });

  /* ------------------------------------------------------------------------
     2. СЛАЙДЕР «НАШИ ИГРЫ» (РУЧНОЕ ПЕРЕКЛЮЧЕНИЕ ПО СТРЕЛКАМ)
     ------------------------------------------------------------------------ */
  const gamesList = [
    { title: 'Counter-Strike 2', img: 'assets/game-cs2.jpg' },
    { title: 'Valorant', img: 'assets/game-valorant.jpg' },
    { title: 'Dota 2', img: 'assets/game-dota2.jpg' },
    { title: 'PUBG: BATTLEGROUNDS', img: 'assets/game-pubg.jpg' },
    { title: 'osu!', img: 'assets/game-osu.jpg' }
  ];

  const gamesTrack = document.getElementById('gamesTrack');
  const gamesDashes = document.getElementById('gamesDashes');
  const gamesPrev = document.getElementById('gamesPrev');
  const gamesNext = document.getElementById('gamesNext');

  let gameIndex = 0;
  const totalGameSlides = gamesList.length;

  if (gamesTrack && gamesDashes) {
    gamesList.forEach((game, idx) => {
      const card = document.createElement('article');
      card.className = `game-card${idx === 0 ? ' is-current' : ''}`;
      card.innerHTML = `
        <div class="game-card__media">
          <img src="${game.img}" alt="${game.title}" class="game-card__poster" loading="lazy" />
        </div>
        <div class="game-card__footer">
          <h3 class="game-card__title">${game.title}</h3>
        </div>
      `;
      gamesTrack.appendChild(card);
    });

    for (let i = 0; i < totalGameSlides; i += 1) {
      const dash = document.createElement('span');
      dash.className = `game-dash${i === 0 ? ' is-active' : ''}`;
      gamesDashes.appendChild(dash);
    }
  }

  function updateGamesSlider() {
    if (!gamesTrack) return;
    const cards = Array.from(gamesTrack.children);
    if (!cards.length) return;

    const cardWidth = cards[0].getBoundingClientRect().width;
    const gap = 20;
    const viewportWidth = gamesTrack.parentElement.getBoundingClientRect().width;
    const maxOffset = Math.max(0, totalGameSlides * (cardWidth + gap) - gap - viewportWidth);
    const rawOffset = gameIndex * (cardWidth + gap);
    const clampedOffset = Math.min(rawOffset, maxOffset);

    gamesTrack.style.transform = `translateX(-${clampedOffset}px)`;

    cards.forEach((c, idx) => c.classList.toggle('is-current', idx === gameIndex));
    gamesDashes?.querySelectorAll('.game-dash').forEach((d, idx) => {
      d.classList.toggle('is-active', idx === gameIndex);
    });
  }

  function stepGame(delta) {
    gameIndex = (gameIndex + delta + totalGameSlides) % totalGameSlides;
    updateGamesSlider();
  }

  gamesPrev?.addEventListener('click', () => stepGame(-1));
  gamesNext?.addEventListener('click', () => stepGame(1));

  window.addEventListener('resize', updateGamesSlider);

  /* ------------------------------------------------------------------------
     3. МОДАЛЬНЫЕ ОКНА (ЗАПИСЬ, ОТЗЫВ И ПРАВИЛА)
     ------------------------------------------------------------------------ */
  const signupModal = document.getElementById('signupModal');
  const feedbackModal = document.getElementById('feedbackModal');
  const infoModal = document.getElementById('infoModal');

  function closeAllModals() {
    [signupModal, feedbackModal, infoModal].forEach((m) => {
      if (m) m.hidden = true;
    });
    document.body.style.overflow = '';
  }

  function openModal(modalEl) {
    closeAllModals();
    if (!modalEl) return;
    modalEl.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  document.querySelectorAll('.js-close-modals').forEach((btn) => {
    btn.addEventListener('click', closeAllModals);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllModals();
  });

  // Запись в клуб (кнопка «Записаться» внизу)
  const signupForm = document.getElementById('signupForm');
  const signupDone = document.getElementById('signupDone');
  const signupDoneText = document.getElementById('signupDoneText');
  const signupZone = document.getElementById('signupZone');
  const signupTariff = document.getElementById('signupTariff');
  const signupSeats = document.getElementById('signupSeats');
  const signupArrival = document.getElementById('signupArrival');
  const signupTotalPrice = document.getElementById('signupTotalPrice');

  const tariffPrices = {
    game: { '1h': 60, '2h': 115, '3h': 170, '5h': 280, night_wd: 290, night_we: 340, morning: 185 },
    arena: { '1h': 80, '2h': 155, '3h': 230, '5h': 360, night_wd: 390, night_we: 440, morning: 235 },
    cyber: { '1h': 100, '2h': 195, '3h': 280, '5h': 440, night_wd: 490, night_we: 540, morning: 285 },
    pro360: { '1h': 120, '2h': 235, '3h': 330, '5h': 520, night_wd: 590, night_we: 640, morning: 335 },
    ps4: { '1h': 100, '3h': 200 },
    ps5: { '1h': 250, '3h': 600 }
  };

  function syncSignupTariffs() {
    if (!signupZone || !signupTariff) return;
    const zone = signupZone.value;
    const available = tariffPrices[zone] || {};
    Array.from(signupTariff.options).forEach((opt) => {
      opt.hidden = !(opt.value in available);
    });
    if (!(signupTariff.value in available)) {
      signupTariff.value = '1h';
    }
    const base = available[signupTariff.value] || 0;
    const seats = Number(signupSeats?.value || 1);
    const isConsole = zone === 'ps4' || zone === 'ps5';
    const total = isConsole ? base : base * seats;
    if (signupTotalPrice) {
      signupTotalPrice.textContent = `${total} ₽`;
    }
  }

  if (signupArrival) {
    const now = new Date();
    now.setHours(now.getHours() + 1, 0, 0, 0);
    signupArrival.value = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
  }

  signupZone?.addEventListener('change', syncSignupTariffs);
  signupTariff?.addEventListener('change', syncSignupTariffs);
  signupSeats?.addEventListener('change', syncSignupTariffs);

  document.querySelectorAll('.js-open-signup').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (signupForm && signupDone) {
        signupForm.hidden = false;
        signupDone.hidden = true;
      }
      syncSignupTariffs();
      openModal(signupModal);
    });
  });

  signupForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const phoneInput = document.getElementById('signupPhone');
    const phoneErr = document.getElementById('signupPhoneErr');
    const digits = (phoneInput?.value || '').replace(/\D/g, '');
    if (digits.length < 10) {
      if (phoneErr) phoneErr.hidden = false;
      phoneInput?.focus();
      return;
    }
    if (phoneErr) phoneErr.hidden = true;

    const zoneText = signupZone?.options[signupZone.selectedIndex]?.text || '';
    const tariffText = signupTariff?.options[signupTariff.selectedIndex]?.text || '';
    const seatsText = signupSeats?.options[signupSeats.selectedIndex]?.text || '';
    const arrivalText = (signupArrival?.value || '').replace('T', ' ');
    const priceText = signupTotalPrice?.textContent || '';

    if (signupDoneText) {
      signupDoneText.textContent = `${zoneText} • ${tariffText} (${seatsText}) • Приход: ${arrivalText} • К оплате в клубе: ${priceText}. Ждём вас по адресу: г. Барнаул, Красноармейский пр-т, 69Б, 2 этаж.`;
    }
    signupForm.hidden = true;
    if (signupDone) signupDone.hidden = false;
  });

  // Открытие окна отзыва
  const feedbackForm = document.getElementById('feedbackForm');
  const feedbackDone = document.getElementById('feedbackDone');

  document.querySelectorAll('.js-open-feedback').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (feedbackForm && feedbackDone) {
        feedbackForm.hidden = false;
        feedbackDone.hidden = true;
      }
      openModal(feedbackModal);
    });
  });

  feedbackForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    feedbackForm.hidden = true;
    if (feedbackDone) feedbackDone.hidden = false;
    feedbackForm.reset();
  });

  // Документы футера (правила клуба и политика)
  const infoModalTitle = document.getElementById('infoModalTitle');
  const infoModalBody = document.getElementById('infoModalBody');

  const docsMap = {
    rules: {
      title: 'Правила клуба PHOENIX',
      html: '<p>1. Клубы сети PHOENIX работают круглосуточно (24/7).</p><p>2. Ночное посещение (после 22:00) доступно только совершеннолетним гостям (18+) при наличии оригинала документа, удостоверяющего личность.</p><p>3. Бережно относитесь к периферии и оборудованию игрового места.</p>'
    },
    visit: {
      title: 'Правила посещения клуба',
      html: '<p>Бронирование удерживается в течение 15 минут от выбранного времени начала сессии. При опоздании предупредите администратора по телефону +7 (983) 548-48-43.</p>'
    },
    privacy: {
      title: 'Политика обработки персональных данных',
      html: '<p>Данные телефона и имени используются исключительно для регистрации аккаунта в системе клуба, начисления бонусов лояльности и подтверждения бронирования игровых станций.</p>'
    }
  };

  document.querySelectorAll('.js-open-rules').forEach((btn) => {
    btn.addEventListener('click', () => {
      const docKey = btn.getAttribute('data-doc') || 'rules';
      const doc = docsMap[docKey] || docsMap.rules;
      if (infoModalTitle) infoModalTitle.textContent = doc.title;
      if (infoModalBody) infoModalBody.innerHTML = doc.html;
      openModal(infoModal);
    });
  });

  /* ------------------------------------------------------------------------
     6. ПЛАВАЮЩИЕ ВИДЖЕТЫ: COOKIES И ОНЛАЙН-ЧАТ
     ------------------------------------------------------------------------ */
  const cookieBar = document.getElementById('cookieBar');
  const cookieAcceptBtn = document.getElementById('cookieAcceptBtn');

  cookieAcceptBtn?.addEventListener('click', () => {
    if (cookieBar) cookieBar.hidden = true;
  });

  const chatTabBtn = document.getElementById('chatTabBtn');
  const chatWindow = document.getElementById('chatWindow');
  const chatCloseBtn = document.getElementById('chatCloseBtn');

  chatTabBtn?.addEventListener('click', () => {
    if (!chatWindow) return;
    const willOpen = chatWindow.hidden;
    chatWindow.hidden = !willOpen;
    chatTabBtn.setAttribute('aria-expanded', String(willOpen));
  });

  chatCloseBtn?.addEventListener('click', () => {
    if (chatWindow) chatWindow.hidden = true;
    chatTabBtn?.setAttribute('aria-expanded', 'false');
  });

  document.querySelector('.js-chat-to-contacts')?.addEventListener('click', () => {
    if (chatWindow) chatWindow.hidden = true;
    chatTabBtn?.setAttribute('aria-expanded', 'false');
  });

  /* ------------------------------------------------------------------------
     7. ПЛАВНОЕ ПОЯВЛЕНИЕ И ВЫЕЗД ЗОН КЛУБА С БОКОВ ПРИ ПРОКРУТКЕ
     ------------------------------------------------------------------------ */
  const zonesSection = document.getElementById('zones');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (zonesSection && !reducedMotion && 'IntersectionObserver' in window) {
    zonesSection.classList.add('js-zones-anim');
    const animatedEls = zonesSection.querySelectorAll(
      '.club-zones__title-left, .club-zones__title-right, .club-zones__item'
    );

    const zonesObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            zonesObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.18, rootMargin: '0px 0px -60px 0px' }
    );

    animatedEls.forEach((el) => zonesObserver.observe(el));
  }
});
