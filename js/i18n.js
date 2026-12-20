(() => {
  "use strict";

  const STORAGE_KEY = "cal-gabriel-language";

  // English lives in index.html. Russian is applied on demand without reloading.
  const ru = {
    "meta.title": "Cal Gabriel v5 — мрачное расширение для Kenshi 1.0.68",
    "meta.description": "Cal Gabriel v5 — большое расширение для Kenshi 1.0.68. Живой Хаб, пять наёмных странников со своими историями, две новые лавки, фракция «Возрождение», русские диалоги и исправленные патрули. Скачай мод напрямую.",
    "meta.ogTitle": "Cal Gabriel v5 — дорога не прощает",
    "meta.ogDescription": "Живой Хаб. Пять наёмных странников со своим прошлым. Возрождение. Русские диалоги и торговля. Тёмное расширение для Kenshi 1.0.68.",
    "skip": "Перейти к содержанию",
    "brand.home": "Cal Gabriel v5 — на главную",
    "brand.subFooter": "версия 5 · декабрь 2026",
    "nav.main": "Основная навигация",
    "nav.footer": "Навигация в подвале",
    "nav.preview": "Превью",
    "nav.features": "Содержимое",
    "nav.proof": "Проверка",
    "nav.install": "Установка",
    "nav.download": "Скачать",
    "nav.open": "Открыть меню",
    "nav.close": "Закрыть меню",
    "lang.label": "Язык",

    "hero.title": `<span class="hero-line">Дорога</span><span class="hero-line hero-line--accent">не прощает</span>`,
    "hero.lead": "Мрачное расширение для Kenshi, в котором Хаб перестаёт быть перевалочным пунктом. Пять наёмных странников со своим прошлым, новые лавки, фракция авантюристов «Возрождение» и голоса обитателей пустошей — теперь по-русски.",
    "hero.statsAria": "Мод в цифрах",
    "hero.downloadTitle": "Скачать мод v5",
    "hero.downloadMeta": ".mod · 121 КБ · Kenshi 1.0.68",
    "hero.preview": "Смотреть превью",
    "hero.stat1": "записей",
    "hero.stat2": "наёмных странников",
    "hero.stat3": "новые лавки",
    "hero.stat4": "битых ссылок",
    "hero.artAlt": "Череп дорожной стражи и два скрещённых клинка на фоне багрового солнца",
    "hero.scroll": "прокрути вниз",

    "ticker.hub": "Живой Хаб",
    "ticker.revival": "Возрождение",
    "ticker.guard": "Дорожная стража",
    "ticker.shops": "Две новые лавки",
    "ticker.wanderers": "Пять наёмных странников",
    "ticker.dialogue": "Русские диалоги",
    "ticker.heal": "Лечение ×2",
    "ticker.xp": "Опыт ×5",
    "ticker.patrols": "Патрули исправлены",

    "preview.kicker": "<span>01</span> Превью",
    "preview.title": "Взгляни на Хаб <em>иначе</em>",
    "preview.lead": "Официальная обложка v5. Багровое солнце, костяной сторож и два клинка — коротко о том, каким стал тракт.",
    "preview.label": "Cal Gabriel v5 · обложка",
    "preview.openAria": "Открыть превью в полном размере",
    "preview.zoom": "Открыть крупно",
    "preview.alt": "Тёмное превью Cal Gabriel v5: череп дорожной стражи и скрещённые клинки на фоне багрового солнца, надпись «Дорога не прощает».",
    "dialog.title": `Cal Gabriel v5 <span>· обложка 1600 × 900</span>`,
    "dialog.closeAria": "Закрыть превью",
    "dialog.alt": "Увеличенное превью Cal Gabriel v5",

    "features.kicker": "<span>02</span> Что внутри",
    "features.title": "Пустоши стали <em>живыми</em>",
    "features.lead": "Шесть направлений v5: живой Хаб, изменившиеся пустоши и пять новых странников со своими историями.",

    "hub.tag": "город",
    "hub.title": "Хаб просыпается",
    "hub.lead": "Больше жителей, сильнее отряды в баре, гарнизон дорожной стражи и новые обитатели, которые занимают пустые дома.",
    "hub.m1": "лимит населения",
    "hub.m2": "resident-отрядов",
    "hub.m3": "бродячих отряда",

    "balance.tag": "баланс",
    "balance.title": "Выживать легче,<br>расти быстрее",
    "balance.lead": "Лечение идёт вдвое быстрее, а опыт капает в пять раз щедрее. Остальное в пустошах по-прежнему против тебя.",
    "balance.heal": "скорость лечения",
    "balance.xp": "получаемый опыт",

    "revival.tag": "новая фракция",
    "revival.title": "Возрождение",
    "revival.lead": "Авантюристы и мастера, которые хотят вернуть Хабу имя. Их штаб — в городе, но их вылазки уходят далеко в руины: за хламом, опытом и шансом вернуться сильнее.",
    "revival.quote": "«Новички гибнут — выжившие становятся ветеранами».",
    "revival.note": "Три готовых ступени снаряжения и AI-патрули. Это псевдопрогрессия, а не индивидуальная прокачка конкретного NPC.",
    "revival.tier1name": "Новички",
    "revival.tier1size": "5–6 бойцов",
    "revival.tier1desc": "Слабый шаблон и базовое снаряжение.",
    "revival.tier2name": "Бывалые",
    "revival.tier2size": "5–7 бойцов",
    "revival.tier2desc": "Броня grade 2. Оружие уровня 1057.",
    "revival.tier3name": "Ветераны",
    "revival.tier3size": "4–5 бойцов",
    "revival.tier3desc": "Броня grade 3. Оружие уровня 927.",
    "revival.fact1": "<b>8</b> персонажей",
    "revival.fact2": "<b>3</b> вылазки",
    "revival.fact3": "<b>+5</b> отношений за помощь",

    "dialogue.tag": "наёмные странники",
    "dialogue.title": "Пять незнакомцев.<br>Пять историй.",
    "dialogue.lead": "Трое наёмных странников ходят по Хабу, ещё двое ждут в баре. Все пятеро появляются в каждой новой игре. У каждого своя история, русский диалог с ветвлением и цена в кошачьих — от 700 до 1200.",
    "dialogue.boxAria": "Пример диалога",
    "dialogue.speaker": "Тихон Коса · бывший батрак",
    "dialogue.npc": "«Тихон Коса. Раньше батрачил на чужом поле, теперь ищу и работу, и своё место. Ты, я вижу, человек дорожный. Может, сойдёмся».",
    "dialogue.choice": "<span>Нанять Тихона за 800 кошачьих.</span><b>−800</b>",
    "dialogue.footnote": "Сделка идёт через диалог: 800 кошачьих уходят из кошелька, а Тихон присоединяется к отряду. Если денег не хватает, он просит вернуться позже.",

    "shops.tag": "торговля",
    "shops.title": "Две лавки. Один Хаб.",
    "shops.lead": "Обе работают в живой игре. Занимают существующие пустые дома, скупают краденое и обновляют ассортимент.",
    "shops.travelTitle": "Лавка странника",
    "shops.travelDesc": "Еда, аптечки, рюкзаки и всё необходимое в дорогу.",
    "shops.travelMeta1": "наполнение 70",
    "shops.travelMeta2": "коэффициент 1.25",
    "shops.armsTitle": "Оружейная лавка",
    "shops.armsDesc": "Оружие, броня, болты, арбалеты и редкий тяжёлый товар.",
    "shops.armsMeta1": "наполнение 100",
    "shops.armsMeta2": "касса 12 000",

    "patrol.tag": "порядок",
    "patrol.title": "Патрули в строю",
    "patrol.lead": "Убран разброс численности 5–100 и 8–100. Состав дорожной стражи теперь можно посчитать.",
    "patrol.name1": "Патруль",
    "patrol.formula1": "<b>4–6</b> стражников <i>+</i> <b>1–2</b> тяжёлых <i>+</i> капитан",
    "patrol.name2": "Облава",
    "patrol.formula2": "<b>7–9</b> стражников <i>+</i> <b>2–3</b> тяжёлых <i>+</i> капитан",
    "patrol.total": "всего",

    "proof.kicker": "<span>03</span> Проверка",
    "proof.title": "Не на слово.<br><em>На проверку.</em>",
    "proof.lead": "Структуру v5 проверяет автоматический валидатор: ссылки, условия найма и привязку к городу и бару. Стабильность и магазины подтверждены в живой игре на v4; новых странников ещё предстоит проверить в игре.",
    "proof.terminalAria": "Результат автоматической проверки: VERIFY OK",
    "proof.stat1label": "записей в моде",
    "proof.stat1small": "195 новых · 2 изменённые",
    "proof.stat2label": "битых ссылок",
    "proof.stat2small": "ссылки и диалоги проверены",
    "proof.stat3label": "разговоров",
    "proof.stat3small": "116 реплик · 88 у новых странников",
    "proof.stat4label": "проверенная сборка",
    "proof.stat4small": "стабильность и лавки v4",

    "download.kicker": "<span>04</span> Загрузка",
    "download.title": "Тракт ждёт.<br><em>Забери свой Хаб.</em>",
    "download.lead": "Один файл, никаких лаунчеров и обязательных зависимостей. Скачай Cal Gabriel v5 и начни новую историю в пустошах.",
    "download.btnTitle": "Скачать Cal Gabriel v5",
    "download.btnMeta": "Cal Gabriel.mod · 120 815 байт",
    "download.checksumOk": "совпадает с установленной версией",
    "download.installTitle": "Установка за три шага",
    "download.step1title": "Скачай файл",
    "download.step1text": "Нажми на кнопку слева. Сохранится <code>Cal Gabriel.mod</code> размером 120 815 байта.",
    "download.step2title": "Положи в папку модов",
    "download.step2text": "Создай папку, если её ещё нет, и положи туда <code>Cal Gabriel.mod</code>. Полный путь: <code>Kenshi\\mods\\Cal Gabriel\\</code>.",
    "download.step3title": "Включи в лаунчере",
    "download.step3text": "Запусти Kenshi, отметь <strong>Cal Gabriel.mod</strong> и загружайся. Для лавок, штаба и новых странников начни новую игру или сделай импорт сохранения.",
    "download.note": "<strong>Старые сохранения.</strong> Если просто продолжить старую игру, новые странники и resident-отряды могут не появиться. Нужна новая игра или импорт.",

    "footer.legal1": "Фанатская модификация. Не связана с Lo-Fi Games."
  };

  const dynamicEn = {
    "nav.open": "Open menu",
    "nav.close": "Close menu"
  };

  const textNodes = [...document.querySelectorAll("[data-i18n]")];
  const attrBindings = [["alt", "data-i18n-alt"], ["aria-label", "data-i18n-aria-label"], ["title", "data-i18n-title"]];
  const attrNodes = [...document.querySelectorAll(attrBindings.map(([, source]) => `[${source}]`).join(","))];
  const originalText = new Map();
  const originalAttrs = new Map();
  const getMeta = (selector) => document.querySelector(selector);
  let captured = false;
  let current = "en";
  const missing = new Set();

  function capture() {
    if (captured) return;
    textNodes.forEach((el) => originalText.set(el, el.innerHTML));
    attrNodes.forEach((el) => {
      const values = {};
      attrBindings.forEach(([attr, source]) => {
        if (el.hasAttribute(source)) values[attr] = el.getAttribute(attr);
      });
      originalAttrs.set(el, values);
    });
    originalMeta.title = document.title;
    originalMeta.description = getMeta('meta[name="description"]')?.getAttribute("content") || "";
    originalMeta.ogTitle = getMeta('meta[property="og:title"]')?.getAttribute("content") || "";
    originalMeta.ogDescription = getMeta('meta[property="og:description"]')?.getAttribute("content") || "";
    captured = true;
  }
  const originalMeta = {};

  function setMeta(selector, attribute, value) {
    const el = getMeta(selector);
    if (el) el.setAttribute(attribute, value);
  }

  function detectLanguage() {
    try {
      const query = new URLSearchParams(window.location.search).get("lang");
      if (query === "ru" || query === "en") return query;
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "ru" || saved === "en") return saved;
    } catch (_) {
      // Storage and URL APIs can be unavailable for local files in strict browsers.
    }
    return "en";
  }

  function setLanguage(language, options = {}) {
    const { save = true, updateUrl = true, notify = true } = options;
    capture();
    const lang = language === "ru" ? "ru" : "en";
    const isRu = lang === "ru";

    textNodes.forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (isRu) {
        if (Object.prototype.hasOwnProperty.call(ru, key)) el.innerHTML = ru[key];
        else missing.add(key);
      } else {
        el.innerHTML = originalText.get(el);
      }
    });

    attrNodes.forEach((el) => {
      const originals = originalAttrs.get(el);
      attrBindings.forEach(([attr, source]) => {
        const key = el.getAttribute(source);
        if (!key) return;
        if (isRu) {
          if (Object.prototype.hasOwnProperty.call(ru, key)) el.setAttribute(attr, ru[key]);
          else missing.add(key);
        } else if (Object.prototype.hasOwnProperty.call(originals, attr)) {
          el.setAttribute(attr, originals[attr]);
        }
      });
    });

    document.documentElement.lang = lang;
    document.title = isRu ? ru["meta.title"] : originalMeta.title;
    setMeta('meta[name="description"]', "content", isRu ? ru["meta.description"] : originalMeta.description);
    setMeta('meta[property="og:title"]', "content", isRu ? ru["meta.ogTitle"] : originalMeta.ogTitle);
    setMeta('meta[property="og:description"]', "content", isRu ? ru["meta.ogDescription"] : originalMeta.ogDescription);
    setMeta('meta[property="og:locale"]', "content", isRu ? "ru_RU" : "en_US");

    document.querySelectorAll(".lang-switch [data-lang]").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.getAttribute("data-lang") === lang));
    });

    current = lang;
    if (save) {
      try { window.localStorage.setItem(STORAGE_KEY, lang); } catch (_) { /* ignore private mode */ }
    }
    if (updateUrl) {
      try {
        const url = new URL(window.location.href);
        if (lang === "en") url.searchParams.delete("lang");
        else url.searchParams.set("lang", lang);
        window.history.replaceState(null, "", url);
      } catch (_) { /* file protocol may reject history updates */ }
    }
    if (notify) document.dispatchEvent(new CustomEvent("language:changed", { detail: { lang } }));
  }

  document.addEventListener("click", (event) => {
    const button = event.target.closest(".lang-switch [data-lang]");
    if (button) setLanguage(button.getAttribute("data-lang"));
  });

  window.SiteI18n = {
    get lang() { return current; },
    get missing() { return [...missing]; },
    t(key) {
      if (current === "ru") {
        if (Object.prototype.hasOwnProperty.call(ru, key)) return ru[key];
        if (Object.prototype.hasOwnProperty.call(dynamicEn, key)) return dynamicEn[key];
        return key;
      }
      return dynamicEn[key] || key;
    },
    setLanguage
  };

  setLanguage(detectLanguage(), { save: false, updateUrl: false });
})();
