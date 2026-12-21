// BLACKFORGE Beauty — лендинг: язык, живое демо записи, калькулятор цен.
(() => {
  'use strict';

  const BOT = 'https://t.me/blackforgebeauty_bot';
  const LANGS = ['uk', 'pl', 'en'];
  // Цены те же, что в app/services/plans.py: ₴ для Украины, € для ЕС.
  const PRICES = { UAH: { solo: 349, studio: 899, network: 2499 }, EUR: { solo: 12, studio: 29, network: 69 } };
  const PERIODS = { 1: 1.0, 3: 2.7, 12: 8.4 };

  // Украинский текст берём прямо из разметки, чтобы не дублировать его здесь.
  const T = {
    uk: {},
    pl: {
      skip: 'Przejdź do treści', navLabel: 'Sekcje', navHow: 'Jak to działa', navPrices: 'Ceny', navFaq: 'Pytania',
      ctaShort: 'Wypróbuj', ctaMain: 'Wypróbuj 14 dni za darmo', ctaFine: 'Bez karty. Start w 10 minut, prosto w Telegramie.',
      heroTitle: 'Klienci zapisują się sami. Ty robisz paznokcie, a nie odpisujesz w Direct.',
      heroLead: 'Bot Twojego salonu w Telegramie pokazuje wolne terminy, zapisuje klienta do właściwej stylistki i przypomina o wizycie. Cały dzień widzisz w telefonie, bez zeszytu.',
      demoLabel: 'Demo: zapis klienta', demoBot: 'bot salonu', pingTitle: 'Nowy zapis', demoCaption: 'Sprawdź sam: tak zapis widzi Twój klient.',
      contrastTitle: 'Co zmieni się już w pierwszym tygodniu', colNow: 'Teraz', colBot: 'Z botem',
      now1: '„Jest wolne okienko w sobotę?” o 23:40, a Ty odpisujesz z łóżka', bot1: 'Klient sam widzi wolne terminy i zapisuje się w nocy, kiedy śpisz',
      now2: 'Klientka zapomniała o wizycie i godzina przepadła', bot2: 'Przypomnienie dzień wcześniej i 2 godziny przed, odwołanie zwalnia termin dla innych',
      now3: 'Grafik w zeszycie, numery w notatkach', bot3: 'Grafik każdej stylistki i karta klienta z historią wizyt',
      now4: 'O stałych klientkach przypominasz sobie, gdy już poszły do innej', bot4: 'Bot sam zaprasza na kolejną wizytę, a bonusy i wiadomości masz pod ręką',
      howTitle: 'Start zajmuje jeden wieczór. Tak naprawdę mniej.',
      step1Time: '2 minuty', step1Title: 'Załóż salon', step1Text: 'Otwórz naszego bota i podaj nazwę, rodzaj usług, miasto i walutę.',
      step2Time: '3 minuty', step2Title: 'Podłącz własnego bota', step2Text: 'Utwórz bota w @BotFather i wyślij nam jego token. Klienci zobaczą Twoją nazwę, nie naszą.',
      step3Time: '5 minut', step3Title: 'Dodaj usługi i stylistki', step3Text: 'Ceny, czas trwania, grafik pracy. Wszystko w aplikacji w Telegramie, z telefonu.',
      step4Time: '1 minuta', step4Title: 'Wstaw link do profilu', step4Text: 'Link do bota na Instagramie, wizytówce lub w Google Maps. Dalej klienci zapisują się sami.',
      workTitle: 'Zrobione dla paznokci, brwi, rzęs i barberów',
      workLead: 'To nie uniwersalny CRM, który konfiguruje się miesiąc. Tylko to, czego potrzebuje salon, w którym zapisuje się na usługę do konkretnej osoby.',
      f1t: 'Wolne terminy bez nakładek', f1d: 'Bot uwzględnia czas usługi, grafik i przerwy. Dwóch klientów na tę samą godzinę nie będzie.',
      f2t: 'Przypomnienia', f2d: 'Na 24 godziny i 2 godziny przed wizytą. Klient może odwołać wizytę jednym dotknięciem.',
      f3t: 'Lista oczekujących', f3d: 'Ktoś odwołał, a bot sam proponuje ten termin osobom, które czekały.',
      f4t: 'Baza klientów', f4d: 'Historia wizyt, opinie, bonusy i czarna lista dla tych, którzy nie przychodzą.',
      f5t: 'Cztery języki', f5d: 'Polski, ukraiński, angielski i rosyjski. Klient widzi bota w swoim języku.',
      f6t: 'Bez prowizji od klientów', f6d: 'Płacisz tylko abonament. Nie bierzemy procentu od wizyt i nie pokazujemy Twoim klientom konkurencji.',
      pricesTitle: 'Stała cena, bez prowizji od każdej wizyty', periodLabel: 'Okres płatności', p1: 'Miesiąc', p3: '3 miesiące', p12: 'Rok',
      planSolo: 'Solo', planSoloFor: 'Dla stylistki, która pracuje sama', planStudio: 'Studio', planStudioFor: 'Dla salonu z zespołem',
      planNetwork: 'Sieć', planNetworkFor: 'Dla kilku lokali', planPopular: 'Najczęściej wybierają salony',
      solo1: '1 stylistka', solo2: 'Zapis online i przypomnienia', solo3: 'Lista oczekujących i opinie',
      studio1: 'Do 6 stylistek', studio2: 'Baza klientów i bonusy', studio3: 'Wiadomości do klientów i analityka',
      net1: 'Bez limitu stylistek', net2: 'Kilka lokali w jednym panelu', net3: 'Wszystko z planu Studio',
      pricesNote: 'Przez pierwsze 14 dni wszystkie funkcje planu Studio za darmo. Płatność gwiazdkami Telegram w bocie albo kartą przez monobank z paragonem fiskalnym.',
      faqTitle: 'Najczęstsze pytania',
      q1: 'Czy klienci potrzebują osobnej aplikacji?', a1: 'Nie. Zapis odbywa się w Telegramie, który mają w telefonie. Jeśli Twoi klienci piszą głównie na WhatsAppie, napisz do nas przed startem.',
      q2: 'Przechodzę z Booksy lub innego systemu. Co z moją bazą?', a2: 'Napisz do nas, pomożemy przenieść usługi, stylistki i klientów, żeby nie wpisywać wszystkiego ręcznie.',
      q3: 'Jak płacić za abonament?', a3: 'Gwiazdkami Telegram w bocie albo kartą przez monobank. Przy płatności kartą dostajesz paragon fiskalny na e-mail.',
      q4: 'Co jeśli nie przedłużę abonamentu?', a4: 'Zapisy dla klientów zostaną wstrzymane, ale usługi, stylistki i baza klientów zostaną zachowane. Po przedłużeniu wszystko działa dalej.',
      q5: 'Kto widzi dane moich klientów?', a5: 'Tylko Ty i Twoje stylistki. Nie sprzedajemy danych i nie używamy ich do reklamy.',
      q6: 'Czy można z moim designem, domeną i na naszym serwerze?', a6: 'Tak, robimy osobną wersję pod Twoją markę dla sieci i agencji. Napisz do nas, omówimy zadanie i cenę.',
      finalTitle: 'Następny klient może zapisać się jeszcze dziś wieczorem',
      contactLine: 'Masz pytanie albo potrzebujesz osobnej wersji?', contactLink: 'Napisz do nas na Telegramie',
      footMade: 'Zrobione w Ukrainie.', footPhotos: 'Zdjęcia w demo to ilustracje z Pexels.',
      title: 'BLACKFORGE Beauty — zapis online w Telegramie dla salonów beauty'
    },
    en: {
      skip: 'Skip to content', navLabel: 'Sections', navHow: 'How it works', navPrices: 'Pricing', navFaq: 'Questions',
      ctaShort: 'Try it', ctaMain: 'Try it free for 14 days', ctaFine: 'No card needed. Set up in 10 minutes, right inside Telegram.',
      heroTitle: 'Clients book themselves. You do nails, not replies in your DMs.',
      heroLead: 'Your studio’s Telegram bot shows open slots, books the client with the right specialist and reminds them before the visit. You see your day on your phone, no paper diary.',
      demoLabel: 'Demo: a client booking', demoBot: 'studio bot', pingTitle: 'New booking', demoCaption: 'Try it: this is what your client sees.',
      contrastTitle: 'What changes in the first week', colNow: 'Today', colBot: 'With the bot',
      now1: '“Any slot on Saturday?” at 11:40 pm, and you reply from bed', bot1: 'Clients see open slots and book at night while you sleep',
      now2: 'A client forgot the appointment and the hour is lost', bot2: 'Reminders a day before and 2 hours before; a cancellation frees the slot for others',
      now3: 'Schedule in a notebook, numbers in your notes app', bot3: 'Every specialist’s schedule and a client card with visit history',
      now4: 'You remember regulars only after they’ve gone elsewhere', bot4: 'The bot invites them back, and bonuses and broadcasts are at hand',
      howTitle: 'Setup takes one evening. Actually less.',
      step1Time: '2 minutes', step1Title: 'Create your studio', step1Text: 'Open our bot and enter the name, type of services, city and currency.',
      step2Time: '3 minutes', step2Title: 'Connect your own bot', step2Text: 'Create a bot in @BotFather and send us its token. Clients see your name, not ours.',
      step3Time: '5 minutes', step3Title: 'Add services and staff', step3Text: 'Prices, durations, working hours. All in the app inside Telegram, from your phone.',
      step4Time: '1 minute', step4Title: 'Put the link in your profile', step4Text: 'Bot link in Instagram, on your card or in Google Maps. From there clients book themselves.',
      workTitle: 'Made for nails, brows, lashes and barbers',
      workLead: 'Not a do-everything CRM that takes a month to set up. Only what a studio needs when clients book a service with a specific person.',
      f1t: 'Open slots, no double bookings', f1d: 'The bot accounts for service length, schedules and breaks. Two clients never get the same time.',
      f2t: 'Reminders', f2d: '24 hours and 2 hours before the visit. Clients can cancel with one tap.',
      f3t: 'Waitlist', f3d: 'Someone cancels, and the bot offers the slot to people who were waiting.',
      f4t: 'Client base', f4d: 'Visit history, reviews, bonuses and a blacklist for no-shows.',
      f5t: 'Four languages', f5d: 'English, Ukrainian, Polish and Russian. Clients see the bot in their language.',
      f6t: 'No commission on clients', f6d: 'You pay only the subscription. We take no cut from bookings and never show your clients other studios.',
      pricesTitle: 'A flat price, no cut from your bookings', periodLabel: 'Billing period', p1: 'Monthly', p3: '3 months', p12: 'Yearly',
      planSolo: 'Solo', planSoloFor: 'For a specialist working alone', planStudio: 'Studio', planStudioFor: 'For a salon with a team',
      planNetwork: 'Network', planNetworkFor: 'For several locations', planPopular: 'Most studios pick this',
      solo1: '1 specialist', solo2: 'Online booking and reminders', solo3: 'Waitlist and reviews',
      studio1: 'Up to 6 specialists', studio2: 'Client base and bonuses', studio3: 'Broadcasts and analytics',
      net1: 'Unlimited specialists', net2: 'Several locations in one dashboard', net3: 'Everything in Studio',
      pricesNote: 'Every Studio feature is free for the first 14 days. Pay with Telegram Stars in the bot or by card via monobank with a fiscal receipt.',
      faqTitle: 'Common questions',
      q1: 'Do clients need a separate app?', a1: 'No. Booking happens in Telegram, which they already have. If your clients mostly use WhatsApp, message us before you start.',
      q2: 'I’m moving from another booking system. What about my data?', a2: 'Message us and we’ll help move your services, staff and clients so you don’t retype everything.',
      q3: 'How do I pay for the subscription?', a3: 'With Telegram Stars in the bot or by card via monobank. Card payments come with a fiscal receipt by email.',
      q4: 'What if I don’t renew?', a4: 'Client booking pauses, but your services, staff and client base are kept. Renew and everything works again.',
      q5: 'Who sees my clients’ data?', a5: 'Only you and your staff. We don’t sell the data or use it for advertising.',
      q6: 'Can I have my own design, domain and server?', a6: 'Yes, we build a separate branded version for chains and agencies. Message us to discuss scope and price.',
      finalTitle: 'Your next client could book tonight',
      contactLine: 'Have a question or need your own version?', contactLink: 'Message us on Telegram',
      footMade: 'Made in Ukraine.', footPhotos: 'Demo photos are illustrations from Pexels.',
      title: 'BLACKFORGE Beauty — Telegram booking for beauty studios'
    }
  };

  // Данные демо по языкам: услуги, мастера, тексты чата.
  const DEMO = {
    uk: { cur: 'UAH', services: [['Манікюр з покриттям', 650, '1 год 30 хв', 'gel-french'], ['Ламінування брів', 550, '1 год', 'brow-lamination'], ['Нарощування вій', 900, '2 год', 'lashes-volume']],
      masters: [['Олена', 'master-olena'], ['Софія', 'master-sofia'], ['Катерина', 'master-kateryna']],
      hi: 'Вітаю! Я запишу вас до Olena Nails. Оберіть послугу:', who: 'До кого записати?', when: 'Оберіть зручний час:', today: 'Сьогодні', tomorrow: 'Завтра',
      done: 'Ви записані', remind: 'Нагадаю за добу і за 2 години до візиту.', again: 'Записатися ще раз', client: 'Марина', at: 'о' },
    pl: { cur: 'EUR', services: [['Manicure hybrydowy', 30, '1 h 30 min', 'gel-french'], ['Laminacja brwi', 25, '1 h', 'brow-lamination'], ['Przedłużanie rzęs', 45, '2 h', 'lashes-volume']],
      masters: [['Olena', 'master-olena'], ['Zofia', 'master-sofia'], ['Katarzyna', 'master-kateryna']],
      hi: 'Dzień dobry! Zapiszę Cię do Olena Nails. Wybierz usługę:', who: 'Do kogo się zapisać?', when: 'Wybierz godzinę:', today: 'Dziś', tomorrow: 'Jutro',
      done: 'Zapisano', remind: 'Przypomnę dzień wcześniej i 2 godziny przed wizytą.', again: 'Zapisz się jeszcze raz', client: 'Marta', at: 'o' },
    en: { cur: 'EUR', services: [['Gel manicure', 30, '1 h 30 min', 'gel-french'], ['Brow lamination', 25, '1 h', 'brow-lamination'], ['Lash extensions', 45, '2 h', 'lashes-volume']],
      masters: [['Olena', 'master-olena'], ['Sofia', 'master-sofia'], ['Kate', 'master-kateryna']],
      hi: 'Hi! I’ll book you in at Olena Nails. Pick a service:', who: 'Who would you like to see?', when: 'Pick a time:', today: 'Today', tomorrow: 'Tomorrow',
      done: 'You’re booked', remind: 'I’ll remind you a day before and 2 hours before.', again: 'Book again', client: 'Anna', at: 'at' }
  };
  const SLOTS = [['today', ['14:30', '16:00', '18:30']], ['tomorrow', ['10:00', '12:30', '15:00']]];

  const PERIOD_TEXT = {
    uk: { mo: '/міс', monthly: 'Оплата щомісяця', for3: 'за 3 місяці', for12: 'за рік' },
    pl: { mo: '/mies.', monthly: 'Płatność co miesiąc', for3: 'za 3 miesiące', for12: 'za rok' },
    en: { mo: '/mo', monthly: 'Billed monthly', for3: 'for 3 months', for12: 'per year' }
  };

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  let lang = 'uk';
  let months = 1;
  // Метка из ссылки (ft_12 — подпись в боте студии, ref_7 — приглашение коллеги)
  // уходит в бота вместо lp_<язык>: так бот засчитает реферала и источник.
  const SRC = (() => {
    const raw = new URLSearchParams(location.search).get('src') || '';
    return /^[A-Za-z0-9_-]{1,64}$/.test(raw) ? raw : '';
  })();

  $$('[data-t]').forEach((el) => { T.uk[el.dataset.t] = el.textContent; });
  $$('[data-t-aria]').forEach((el) => { T.uk[el.dataset.tAria] = el.getAttribute('aria-label'); });
  T.uk.title = document.title;

  function money(value, cur) {
    const n = Math.round(value).toLocaleString(lang === 'en' ? 'en-US' : lang === 'pl' ? 'pl-PL' : 'uk-UA').replace(/\u202f|\u00a0/g, ' ');
    if (cur === 'UAH') return `${n} ₴`;
    return lang === 'en' ? `€${n}` : `${n} €`;
  }

  function pickLang() {
    const q = new URLSearchParams(location.search).get('lang');
    if (LANGS.includes(q)) return q;
    try { const saved = localStorage.getItem('bf-beauty-lang'); if (LANGS.includes(saved)) return saved; } catch (e) { /* приватный режим */ }
    const nav = (navigator.language || '').toLowerCase();
    if (nav.startsWith('pl')) return 'pl';
    if (nav.startsWith('uk') || nav.startsWith('ru')) return 'uk';
    return 'en';
  }

  function applyLang(next) {
    lang = next;
    const dict = T[lang];
    document.documentElement.lang = lang;
    document.title = dict.title;
    $$('[data-t]').forEach((el) => { const v = dict[el.dataset.t]; if (v) el.textContent = v; });
    $$('[data-t-aria]').forEach((el) => { const v = dict[el.dataset.tAria]; if (v) el.setAttribute('aria-label', v); });
    $$('.langs button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    // Метка источника в deep-link: бот узнает, с какого лендинга пришла студия.
    $$('[data-cta]').forEach((a) => { a.href = `${BOT}?start=${SRC || `lp_${lang}`}`; });
    try { localStorage.setItem('bf-beauty-lang', lang); } catch (e) { /* приватный режим */ }
    renderPrices();
    startDemo();
  }

  function renderPrices() {
    const cur = lang === 'uk' ? 'UAH' : 'EUR';
    const pt = PERIOD_TEXT[lang];
    $$('.plan').forEach((card) => {
      const base = PRICES[cur][card.dataset.plan];
      const total = Math.round(base * PERIODS[months]);
      $('.amount', card).textContent = money(total / months, cur);
      $('.per', card).textContent = pt.mo;
      $('.total', card).textContent = months === 1 ? pt.monthly : `${money(total, cur)} ${months === 3 ? pt.for3 : pt.for12}`;
    });
  }

  $$('.period button').forEach((b) => b.addEventListener('click', () => {
    months = Number(b.dataset.months);
    $$('.period button').forEach((x) => x.setAttribute('aria-checked', String(x === b)));
    renderPrices();
  }));
  $('.period').addEventListener('keydown', (e) => {
    if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
    const btns = $$('.period button');
    const i = btns.findIndex((x) => x.getAttribute('aria-checked') === 'true');
    const next = btns[(i + (e.key === 'ArrowRight' ? 1 : btns.length - 1)) % btns.length];
    next.click(); next.focus();
  });

  // ---- Живое демо записи ----
  const chat = $('#chat');
  const ping = $('#ping');
  let pick = {};

  function el(tag, cls, text) { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  function scrollChat() { requestAnimationFrame(() => { chat.scrollTop = chat.scrollHeight; }); }
  function say(text, me) { chat.append(el('div', me ? 'msg me' : 'msg', text)); scrollChat(); }
  function lockChoices() { $$('.choices', chat).forEach((c) => c.remove()); }

  function choiceButton(label, meta, img, round, onPick) {
    const b = el('button', round ? 'choice round' : 'choice');
    b.type = 'button';
    if (img) { const i = el('img'); i.src = `img/${img}.jpg`; i.alt = ''; i.width = 42; i.height = 42; b.append(i); }
    b.append(el('span', null, label));
    if (meta) b.append(el('span', 'meta', meta));
    b.addEventListener('click', onPick);
    return b;
  }

  function startDemo() {
    const d = DEMO[lang];
    pick = {};
    chat.replaceChildren();
    ping.hidden = true;
    say(d.hi);
    const box = el('div', 'choices hint');
    d.services.forEach(([name, price, dur, img]) => box.append(choiceButton(name, `${money(price, d.cur)}`, img, false, () => {
      pick.service = name; lockChoices(); say(`${name}, ${dur}`, true); setTimeout(askMaster, 380);
    })));
    chat.append(box);
  }

  function askMaster() {
    const d = DEMO[lang];
    say(d.who);
    const box = el('div', 'choices');
    d.masters.forEach(([name, img]) => box.append(choiceButton(name, null, img, true, () => {
      pick.master = name; lockChoices(); say(name, true); setTimeout(askTime, 380);
    })));
    chat.append(box); scrollChat();
  }

  function askTime() {
    const d = DEMO[lang];
    say(d.when);
    const box = el('div', 'choices slots');
    SLOTS.forEach(([day, times]) => {
      box.append(el('span', 'slot-day', d[day]));
      times.forEach((t) => box.append(choiceButton(t, null, null, false, () => {
        pick.when = `${d[day].toLowerCase()} ${d.at} ${t}`; pick.time = t; lockChoices(); say(`${d[day]}, ${t}`, true); setTimeout(confirm, 420);
      })));
    });
    chat.append(box); scrollChat();
  }

  function confirm() {
    const d = DEMO[lang];
    const card = el('div', 'confirm');
    card.append(el('strong', null, d.done));
    card.append(el('span', null, `${pick.service}, ${pick.master}, ${pick.when}. ${d.remind}`));
    chat.append(card);
    const again = el('button', 'restart', d.again);
    again.type = 'button';
    again.addEventListener('click', startDemo);
    chat.append(again);
    scrollChat();
    // Мастер тут же видит новый запис.
    $('#ping-text').textContent = `${d.client}, ${pick.service.toLowerCase()}, ${pick.time}`;
    ping.hidden = false;
    ping.style.animation = 'none'; void ping.offsetWidth; ping.style.animation = '';
  }

  // ---- Шапка и язык ----
  const top = $('.top');
  const onScroll = () => top.classList.toggle('scrolled', scrollY > 8);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  $$('.langs button').forEach((b) => b.addEventListener('click', () => {
    applyLang(b.dataset.lang);
    const url = new URL(location.href); url.searchParams.set('lang', lang); history.replaceState(null, '', url);
  }));

  applyLang(pickLang());
})();
