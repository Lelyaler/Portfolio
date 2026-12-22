const translations = {
  ru: {
    meta: {
      title: "Валерия Чернявская - Full-Stack WordPress Developer Portfolio",
      description: "Портфолио Full-Stack WordPress разработчика Валерии Чернявской. Кастомные темы и плагины на PHP, нативный Gutenberg (Block API), WooCommerce, безопасность и оптимизация Core Web Vitals.",
      ogTitle: "Валерия Чернявская - Full-Stack WordPress Developer Portfolio",
      ogDesc: "Портфолио Full-Stack WordPress разработчика. Кастомные темы и плагины на PHP, нативный Gutenberg, WooCommerce, REST API, безопасность и оптимизация Core Web Vitals.",
      twitterTitle: "Валерия Чернявская - Full-Stack WordPress Developer Portfolio",
      twitterDesc: "Портфолио Full-Stack WordPress разработчика. Кастомные темы и плагины на PHP, нативный Gutenberg, WooCommerce, REST API, безопасность и оптимизация Core Web Vitals."
    },
    nav: {
      about: "Обо мне",
      cases: "Кейсы",
      skills: "Навыки",
      projects: "Проекты",
      contacts: "Контакты",
      resume: "Резюме"
    },
    hero: {
      title: "Привет, меня зовут Лера",
      subtitlePrefix: "Я -",
      roles: [
        "Full-Stack WordPress разработчик",
        "PHP & WooCommerce инженер"
      ],
      projectsBtn: "Проекты",
      contactsBtn: "Контакты",
      contactCta: "Написать",
      downloadCv: "Скачать CV (PDF)"
    },
    about: {
      title: "Обо мне",
      metaFormat: "Удалённо / Гибрид (Минск) · Full-time / Проектно",
      metaTz: "Часовой пояс: UTC+3 (пересечение с ЕС)",
      metaLang: "Языки: RU / BY (родной) · EN (B1)",
      p1: "<strong>Full-Stack WordPress Developer</strong> с <strong>4 годами коммерческого опыта</strong> (продуктовая команда и клиентские проекты с 2022 года). Пишу кастомные темы, плагины и интеграции на <strong>PHP (ООП, PSR-4, REST API)</strong> без конструкторов, магазины на <strong>WooCommerce (HPOS)</strong> и блоки <strong>Gutenberg (Block API, ACF Pro)</strong> с упором на безопасность и <strong>Core Web Vitals</strong>.",
      p2: "Работала в продуктовой компании <strong>MaxBitSolution (резидент ПВТ Беларуси, iGaming-направление)</strong> в связке с SEO-командой: закрывала критические баги индексации и ранжирования за <strong>2–4 часа</strong>, разрабатывала кастомные плагины и блоки Gutenberg на ACF Pro, настраивала мультиязычность (<code>canonical</code> / <code>hreflang</code>), кэширование и оптимизацию под 90%+ мобильного трафика.",
      p3: "Параллельно веду клиентские проекты под ключ (под NDA): проектирую архитектуру, закрываю полный цикл сборки и деплоя (<strong>Vite/Webpack</strong>, <strong>Docker</strong>, <strong>VPS Linux/SSH, SSL, DNS</strong>). Веду <strong>AI-driven разработку</strong> (Claude Code, AI-агенты) для прототипирования, бойлерплейта и тестов, при этом архитектуру проектирую сама и провожу строгое ручное ревью безопасности каждого коммита.",
      comp1Title: "Кастомный WordPress & PHP",
      comp1Desc: "Темы и плагины с нуля (ООП, PSR-4, хуки/фильтры), кастомные REST API эндпоинты, интеграция внешних API и платёжек, безопасность WP (nonce, $wpdb->prepare, санитизация).",
      comp2Title: "Gutenberg (Block API) & Админка",
      comp2Desc: "Нативные блоки Gutenberg (Block API v3) и гибкие паттерны на ACF Pro. Проектирование удобной админ-панели, чтобы контент-команда собирала страницы без риска сломать вёрстку.",
      comp3Title: "Frontend, Performance & CWV",
      comp3Desc: "Mobile-First (90%+ трафика), чистый CSS3 и JavaScript (ES6+) без лишнего оверхеда, SCSS, Tailwind CSS и БЭМ. Оптимизация критического рендеринга, LCP, INP и CLS.",
      comp4Title: "Деплой, Кэширование & SEO",
      comp4Desc: "VPS (Linux/SSH), Docker, GitLab CI, Cloudflare, кэширование (Transients / Object Cache), DNS/SSL, zero-downtime миграции, техническое SEO и Schema.org JSON-LD. Чистый семантический HTML без конструкторов и структурированные данные дают надёжную базу как для классического SEO, так и для AI-поиска (GEO)."
    },
    cases: {
      title: "Коммерческие кейсы",
      subtitle: "Реальные продуктовые и клиентские задачи (NDA): проблема, инженерное решение и измеримый бизнес-результат.",
      labels: {
        problem: "Задача",
        solution: "Что сделала",
        result: "Результат"
      },
      c1: {
        badge: "Продукт · Резидент ПВТ",
        company: "MaxBitSolution · 2024–2026",
        title: "Оптимизация Core Web Vitals высоконагруженной медиа-сетки",
        m1Label: "LCP (Mobile)",
        m2Label: "CLS сдвиг",
        m3Label: "PageSpeed Mobile",
        problem: "На мобильном трафике (90%+ аудитории) посадочные теряли позиции из-за долгой отрисовки первого экрана (LCP 3.6 с), тяжёлых скриптов и сдвигов вёрстки от динамических блоков.",
        solution: "Выделила Critical CSS, убрала блокирующие JS-зависимости, перевела графику в WebP/AVIF с fetchpriority и фиксированными пропорциями, настроила страничный кэш и правила Edge Cache в Cloudflare.",
        result: "Первичная загрузка на ключевых шаблонах ускорилась на <strong>39%</strong> (LCP 3.6 → 2.2 с), повторные визиты за счёт кэширования ускорились на <strong>50%</strong>; страницы вышли в «зелёную зону» Core Web Vitals."
      },
      c2: {
        badge: "Technical SEO · Multi-GEO",
        company: "MaxBitSolution · 10+ ГЕО",
        title: "Мультиязычная индексация и рост CTR за счёт Schema.org",
        m1Label: "Органический CTR",
        m2Label: "Индексация в GSC",
        m3Label: "SLA хотфиксов",
        m3Value: "2–4 ч",
        problem: "На мультиязычной сетке сайтов (Polylang / WPML) возникали конфликты hreflang и canonical, часть региональных страниц выпадала из индекса, а обычные сниппеты уступали конкурентам по CTR.",
        solution: "Написала PHP-модуль синхронизации canonical/hreflang и валидации sitemap.xml, внедрила автогенерацию JSON-LD (FAQPage, Review, BreadcrumbList) через нативные хуки и настроила быстрый выкат фиксов в GitLab CI.",
        result: "Целевые страницы вышли на <strong>100% индексацию</strong> в GSC, расширенные сниппеты подняли органический CTR на <strong>26%</strong>, критические баги ранжирования закрывались за <strong>2–4 часа</strong>."
      },
      c3: {
        badge: "E-Commerce · Под ключ",
        company: "Клиентский проект · NDA",
        title: "Отказ от Elementor: кастомная тема с Gutenberg и WooCommerce (HPOS)",
        m1Label: "LCP каталога",
        m1Value: "4.3 с → ~1.9 с",
        m2Label: "Сборка промо-лендинга",
        m2Value: "1–2 дн → 30 мин",
        m3Label: "Активных плагинов",
        problem: "Магазин на Elementor и 25+ плагинах тормозил на мобильной фильтрации (TTFB > 1.1 с, LCP 4.3 с), а запуск каждой акционной страницы требовал 1–2 дней работы разработчика.",
        solution: "Разработала кастомную тему на PHP с поддержкой WooCommerce (HPOS), AJAX-фильтрами на REST API и кэшем в Transients, собрала кастомные блоки Gutenberg + ACF Pro и перенесла проект на VPS (Docker) без простоя.",
        result: "Каталог ускорился <strong>более чем в 2 раза</strong> (LCP до ~<strong>1.9 с</strong>), контент-менеджеры сами собирают лендинги за <strong>30 минут</strong> без правок кода, а число активных плагинов сократилось с 25+ до 5."
      }
    },
    skills: {
      title: "Навыки",
      groupWp: "WordPress & Backend",
      groupFrontend: "Frontend & Интерфейсы",
      groupTooling: "Инструменты & Деплой"
    },
    imgAlt: {
      photo: "Валерия Чернявская — Full-Stack WordPress разработчица, фото",
      seoSentinel: "Интерфейс SEO Sentinel: отчёт технического SEO-аудита и оценка готовности страницы к AI-поиску",
      multigeo: "Админ-панель плагина MultiGEO: настройки регионального таргетинга, canonical/hreflang и ключ REST API",
      sneakmax: "Главная страница WooCommerce-магазина кроссовок Sneakmax с промо-баннером",
      legal: "Корпоративный сайт юридической компании на теме с кастомными блоками Gutenberg",
      metaTags: "Настройки плагина Custom Meta Tags Manager: canonical, robots, OpenGraph и JSON-LD",
      techwear: "Главный экран магазина экипировки Techwear на кастомной WordPress-теме",
      cyberpunk: "Промо-сайт в стиле киберпанк на кастомной WordPress-теме с неоновым дизайном",
      spinpulse: "Игровое лобби SpinPulse: сетка слотов, джекпот-счётчик и турниры",
      novapay: "Финтех-лендинг NOVA Pay в тёмной теме с интерактивной банковской картой",
      gamevault: "Игровой портал GameVault: каталог игр с фильтрами по жанрам",
      crypto: "Маркетплейс криптостикеров Crypto-sticky: главный экран и статистика торгов",
      soc: "Дашборд центра кибербезопасности: метрики запросов, график трафика и коды ответов",
      linkflow: "Главный экран SaaS-платформы LinkFlow с анимированным пейзажем"
    },
    projects: {
      title: "Open-Source проекты",
      lead: "Личные инженерные проекты с открытым кодом и живыми демо в браузере: коммерческий код закрыт NDA, поэтому архитектуру PHP/WP показываю на собственных модулях.",
      petBadge: "Личные проекты · Open Source",
      groupWpTitle: "WordPress & Инженерные решения",
      groupWpDesc: "Кастомные темы и плагины на PHP без конструкторов, нативный Gutenberg (Block API), WooCommerce и инструменты технического SEO/GEO.",
      groupFrontendTitle: "Фронтенд-проекты",
      groupFrontendDesc: "Быстрые интерфейсы для SaaS, финтеха и аналитики с упором на архитектуру CSS/JS, плавные анимации и Core Web Vitals.",
      visitBtn: "Live Demo",
      githubBtn: "GitHub",
      demoBtn: "▶ Видео-демо",
      demoCloseAria: "Закрыть демо",
      expandOpen: "Свернуть",
      expandClosed: (count) => `Показать остальные проекты (ещё ${count})`,
      cards: {
        cyberpunkTheme: {
          badge: "Кастомная тема",
          title: "Cyberpunk Promo Theme",
          desc: "Кастомная тема WordPress с чистой архитектурой шаблонов на PHP без конструкторов (Elementor). Кастомайзер темы (WP Theme Customizer) для изменения цветов из админки, гибкие поля ACF Pro с автосинхронизацией Local JSON и 98+ PageSpeed.",
          tech: "WordPress, PHP, ACF Pro, Customizer API, WebP"
        },
        techwearWp: {
          badge: "Кастомная тема",
          title: "Techwear Store WP",
          desc: "Кастомная WordPress-тема интернет-магазина на PHP 8.1+ (ООП, PSR-4) без конструкторов: CPT-каталог с кэшированием Transients API, AJAX-фильтрация и чекаут через REST API с Nonce-защитой, нативный блок Gutenberg Block API v3 и тесты PHPUnit."
        },
        sneakmaxTheme: {
          badge: "WooCommerce",
          title: "Sneakmax WooCommerce Theme",
          desc: "Полнофункциональная кастомная тема для WooCommerce на чистом PHP без Elementor. Поддержка High-Performance Order Storage (HPOS), динамический AJAX-каталог товаров с фильтрацией цен на лету и модальный просмотр.",
          tech: "WordPress, WooCommerce, HPOS Ready, AJAX Catalog, PHP"
        },
        legalTheme: {
          badge: "Gutenberg Тема",
          title: "Legal Corporate Theme",
          desc: "Корпоративная тема на 6 нативных Gutenberg-блоках (Block API) с поддержкой прямого inline-редактирования RichText на странице, слайдерами отзывов Swiper и автоматической JSON-LD микроразметкой Schema.org.",
          tech: "WordPress, Block API, Gutenberg, JSON-LD Schema, PHP"
        },
        cookieNotice: {
          badge: "Плагин WP",
          title: "WP Cookie Notice",
          desc: "Легковесный плагин предупреждения о куках (GDPR). Страница настроек на нативном WordPress Settings API, встроенный wp-color-picker, чистый Vanilla JS (~1.2 КБ) и нулевой сдвиг макета (CLS).",
          tech: "Plugin API, PHP, Settings API, Vanilla JS, CSS3"
        },
        seoSentinel: {
          badge: "GEO / Technical SEO",
          title: "SEO Sentinel - Technical SEO & GEO Toolkit",
          desc: "Инструмент глубокого технического SEO-аудита и оптимизации под AI-поиск (GEO): оценка готовности страницы к цитированию в Perplexity, ChatGPT Search и Google AI Overviews, проверка /llms.txt и HTTP-заголовков, автогенерация Schema.org JSON-LD, защита от SSRF и PHPUnit-тесты.",
          tech: "PHP 8.2, PSR-4, PHPUnit, GEO, Schema.org, Docker"
        },
        metaTags: {
          badge: "SEO-плагин",
          title: "Custom Meta Tags Manager",
          desc: "Плагин технического SEO и микроразметки. Управление директивами индексации (noindex/follow), canonical, hreflang, OpenGraph, Twitter Cards и генерация валидного JSON-LD через хук wp_head.",
          tech: "WordPress Plugin, PHP, SEO, OpenGraph, JSON-LD"
        },
        multigeo: {
          badge: "MultiGEO / Multi-Site",
          title: "MultiGEO & Multi-Site Engine",
          desc: "Модуль мультиязычной и мультирегиональной локализации для международных веб-сеток. Автоматическое клонирование и синхронизация посадочных страниц под целевые ГЕО, управление canonical и hreflang под требования поисковых систем (Google/Yandex) и защищённый REST API.",
          tech: "PHP, REST API, ACF Pro Sync, Hreflang, Multi-Site"
        },
        cyberpunkFrontend: {
          badge: "Promo / Анимации",
          title: "Cyberpunk Promo",
          desc: "Промо-лендинг с неоновым киберпанк-интерфейсом: кастомные параллакс-слайдеры Swiper, интерактивные формы, звуковые эффекты и адаптивная семантическая вёрстка по БЭМ.",
          tech: "JavaScript (ES6+), SCSS, Swiper, Canvas, БЭМ"
        },
        sneakmaxFrontend: {
          badge: "E-Commerce / Quiz",
          title: "Sneakmax Sneaker Store",
          desc: "Фронтенд интернет-магазина обуви: интерактивный квиз подбора кроссовок, динамическая фильтрация цены на noUiSlider, модальное быстрое превью и корзина.",
          tech: "JavaScript (ES6+), SCSS, Swiper, noUiSlider, БЭМ"
        },
        animation: {
          badge: "iGaming / Анимации",
          title: "House of Gambling",
          desc: "Промо-лендинг для iGaming и партнёрских программ с плавной CSS-анимацией слота, интерактивным калькулятором дохода и мультиязычностью.",
          tech: "HTML5, CSS3 Animations, JavaScript (ES6+), Mobile-First"
        },
        linkflow: {
          badge: "SaaS / Enterprise UI",
          title: "LinkFlow Platform",
          desc: "Многостраничный enterprise-лендинг платформы оркестрации сигналов и рабочих процессов: бесшовный canvas-бумеранг 30 FPS, методология БЭМ, модульный SCSS, чистый JS и производительность 98+ в Google Lighthouse.",
          tech: "JavaScript (ES6+), BEM, SCSS, HTML5 Canvas, Web Vitals"
        },
        spinpulse: {
          badge: "iGaming / Casino Lobby",
          title: "SpinPulse Gaming Lobby",
          desc: "Интерфейс игрового лобби онлайн-казино на чистом JavaScript (ES6+): запуск официальных демо-слотов (Pragmatic Play), живой тикер джекпотов, виртуальный кошелёк, турниры и звуковой пул Web Audio API.",
          tech: "JavaScript (ES6+), Web Audio API, HTML5 Canvas, BEM, Vite"
        },
        nova: {
          badge: "Fintech / UI",
          title: "NOVA Pay Fintech Landing",
          desc: "Современный посадочный интерфейс финтех-сервиса с тёмной темой, интерактивной визуализацией платёжных карт и микроанимациями UI-компонентов.",
          tech: "JavaScript (ES6+), SCSS, Vite, Mobile-First"
        },
        security: {
          badge: "Enterprise Dashboard",
          title: "Cybersecurity Operations Center",
          desc: "Панель мониторинга сетевой безопасности и сетевого трафика на чистом JavaScript (ES6+) и Tailwind CSS: живой график на HTML5 Canvas, фильтрация инцидентов и журнал действий оператора.",
          tech: "JavaScript (ES6+), HTML5, Tailwind CSS, HTML5 Canvas, Vite"
        },
        edufree: {
          badge: "Tailwind CSS",
          title: "Edufree EdTech Landing",
          desc: "Адаптивный лендинг образовательной платформы на Tailwind CSS с интерактивной фильтрацией курсов и оптимизацией Core Web Vitals.",
          tech: "Tailwind CSS, HTML5, JavaScript (ES6+), Vite"
        },
        gamevault: {
          badge: "Gaming Community",
          title: "GameVault Portal",
          desc: "Каталог и комьюнити-хаб для геймеров с динамическим каталогом релизов, карточками игровых серверов и неоновым визуальным стилем.",
          tech: "JavaScript, SCSS, CSS Flexbox/Grid, BEM"
        },
        techwear: {
          badge: "E-Commerce UI",
          title: "Techwear Store",
          desc: "Концепт интернет-магазина технологичной одежды с асимметричной типографикой, фильтрами категорий и интерактивной галереей лукбука.",
          tech: "React, TypeScript, Vite, Web Audio API"
        },
        cryptosticky: {
          badge: "Scroll Experience",
          title: "Crypto-sticky Platform",
          desc: "Интерфейс крипто-платформы с фиксацией секций при скролле (sticky scroll experience), интерактивными таблицами курсов и анимацией переходов.",
          tech: "CSS Sticky, JavaScript, CSS3 Animations, BEM"
        },
        legalFrontend: {
          badge: "Корпоративный сайт",
          title: "Legal Services",
          desc: "Корпоративный сайт юридической компании: адаптивная семантическая вёрстка по БЭМ, слайдер отзывов Swiper, аккордеон FAQ и модальные формы заявок.",
          tech: "JavaScript (ES6+), SCSS, Swiper, HTML5, БЭМ"
        },
        survive505: {
          badge: "Gaming / Promo",
          title: "Survive at all costs (505)",
          desc: "Промо-лендинг для ПК-игры в жанре survival с переключением языков (ENG/RU), интерактивным блоком системных требований, аккордеонами и адаптивной семантической вёрсткой.",
          tech: "JavaScript (ES6+), SCSS, Multilingual, BEM, Responsive"
        },
        travel: {
          badge: "Travel / Booking",
          title: "2rism Travel Platform",
          desc: "Интерфейс платформы для путешествий и бронирования с автозаполнением поиска направлений (AutoComplete.js), кастомными селектами и адаптивной сеткой отелей и туров.",
          tech: "JavaScript (ES6+), AutoComplete.js, CSS3 Flexbox, Custom Select, Mobile-First"
        }
      }
    },
    contacts: {
      title: "Контакты",
      subtitle: "Открыта к предложениям на позицию Full-Stack WordPress Developer, сложной коммерческой разработке на PHP/WooCommerce и продуктовым проектам.",
      nameLabel: "Имя",
      nameValue: "Валерия Чернявская",
      copyNameAria: "Скопировать имя",
      telegramLabel: "Телеграм",
      telegramAria: "Написать в Telegram",
      githubLabel: "GitHub",
      githubAria: "Профиль на GitHub",
      copyGithubAria: "Скопировать ссылку на GitHub",
      emailLabel: "Почта",
      emailAria: "Отправить email",
      emailCopyAria: "Скопировать email в буфер обмена",
      copyEmailAria: "Скопировать email",
      copyTelegramAria: "Скопировать Telegram",
      phoneLabel: "Телефон",
      phoneAria: "Позвонить по телефону",
      copyPhoneAria: "Скопировать телефон",
      linkedinLabel: "LinkedIn",
      linkedinAria: "Профиль в LinkedIn",
      resumeTitle: "Резюме",
      resumeDesc: "Открыть резюме",
      resumeLink: "https://lelyaler.github.io/anketa/",
      resumeAria: "Открыть резюме онлайн",
      resumePdfLink: "./cv/резюме.pdf",
      resumePdfName: "Valeriya_Cherniavskaya_CV_RU.pdf",
      resumePdfAria: "Скачать резюме в PDF",
      resumePdfTitle: "Скачать PDF",
      copied: "Скопировано!"
    },
    footer: {
      copy: "© 2026 Валерия Чернявская. Full-Stack WordPress Developer Portfolio."
    },
    ui: {
      scrollTop: "Наверх",
      langSwitchLabel: "Выбор языка",
      menuOpen: "Открыть меню",
      menuClose: "Закрыть меню"
    }
  },
  en: {
    meta: {
      title: "Valeriya Cherniavskaya - Full-Stack WordPress Developer Portfolio",
      description: "Portfolio of Full-Stack WordPress Developer Valeriya Cherniavskaya. Custom PHP themes & plugins, native Gutenberg (Block API), WooCommerce, WP security, and Core Web Vitals.",
      ogTitle: "Valeriya Cherniavskaya - Full-Stack WordPress Developer Portfolio",
      ogDesc: "Portfolio of Full-Stack WordPress Developer. Custom PHP themes & plugins, native Gutenberg, WooCommerce, REST API, WP security, and Core Web Vitals optimization.",
      twitterTitle: "Valeriya Cherniavskaya - Full-Stack WordPress Developer Portfolio",
      twitterDesc: "Portfolio of Full-Stack WordPress Developer. Custom PHP themes & plugins, native Gutenberg, WooCommerce, REST API, WP security, and Core Web Vitals optimization."
    },
    nav: {
      about: "About",
      cases: "Cases",
      skills: "Skills",
      projects: "Projects",
      contacts: "Contacts",
      resume: "CV"
    },
    hero: {
      title: "Hi, I'm Valeriya",
      subtitlePrefix: "I'm a",
      roles: [
        "Full-Stack WordPress Developer",
        "PHP & WooCommerce Engineer"
      ],
      projectsBtn: "Projects",
      contactsBtn: "Contacts",
      contactCta: "Contact Me",
      downloadCv: "Download CV (PDF)"
    },
    about: {
      title: "About Me",
      metaFormat: "Remote (Worldwide) / Hybrid (Minsk) · Full-time / Contract",
      metaTz: "Timezone: UTC+3 (EU & UK overlap)",
      metaLang: "Languages: English (B1) · RU / BY (Native)",
      p1: "<strong>Full-Stack WordPress Developer</strong> with <strong>4 years of commercial experience</strong> (product engineering &amp; client projects since 2022). I build custom <strong>PHP (OOP, PSR-4, REST API)</strong> themes and plugins without page builders, <strong>WooCommerce (HPOS)</strong> stores, and <strong>Gutenberg (Block API, ACF Pro)</strong> blocks focused on security and <strong>Core Web Vitals</strong>.",
      p2: "At <strong>MaxBitSolution (Belarus HTP resident, iGaming product)</strong>, I partnered closely with the SEO team: resolving critical indexing and ranking bugs within <strong>2–4 hours</strong>, engineering custom plugins and ACF Pro Gutenberg blocks, configuring multilingual <code>canonical</code> / <code>hreflang</code> architecture, and tuning caching for 90%+ mobile traffic.",
      p3: "Alongside product work, I deliver end-to-end client projects (under NDA): architecting systems and handling the full build &amp; deployment cycle (<strong>Vite/Webpack</strong>, <strong>Docker</strong>, <strong>VPS Linux/SSH, SSL, DNS</strong>). I practice <strong>AI-driven development</strong> (Claude Code, AI agents) for rapid prototyping, boilerplate, and test scaffolding, while owning system architecture and performing strict manual security &amp; code review on every commit.",
      comp1Title: "Custom WordPress & PHP",
      comp1Desc: "Themes & plugins from scratch (OOP, PSR-4, hooks/filters), custom REST API endpoints, external API & payment integrations, and WP security (nonces, $wpdb->prepare, sanitization).",
      comp2Title: "Gutenberg (Block API) & Admin UI",
      comp2Desc: "Native Gutenberg blocks (Block API v3) and flexible ACF Pro patterns. Intuitive editorial workflows so content teams can build pages without breaking layouts.",
      comp3Title: "Frontend, Performance & CWV",
      comp3Desc: "Mobile-First (90%+ traffic), clean CSS3 and vanilla JS (ES6+) with zero overhead, SCSS, Tailwind CSS, and BEM. Critical rendering path, LCP, INP, and CLS optimization.",
      comp4Title: "Deployment, Caching & SEO",
      comp4Desc: "VPS (Linux/SSH), Docker, GitLab CI, Cloudflare, caching (Transients / Object Cache), DNS/SSL, zero-downtime migrations, technical SEO, and Schema.org JSON-LD. Clean semantic HTML without page builders and structured data provide a solid foundation for both classic SEO and AI search (GEO)."
    },
    cases: {
      title: "Commercial Cases",
      subtitle: "Production & client engineering impact (under NDA): problem, architecture, and measurable business metrics.",
      labels: {
        problem: "Challenge",
        solution: "What I Built",
        result: "Impact"
      },
      c1: {
        badge: "Product · HTP Resident",
        company: "MaxBitSolution · 2024–2026",
        title: "Core Web Vitals Optimization for High-Traffic Media Network",
        m1Label: "Mobile LCP",
        m2Label: "CLS Score",
        m3Label: "PageSpeed Mobile",
        problem: "Across mobile traffic (90%+ share), key landing pages lost search visibility due to slow initial paint (3.6s LCP), render-blocking scripts, and layout shifts caused by dynamic widgets.",
        solution: "Extracted Critical CSS, deferred non-essential JS, migrated media to WebP/AVIF with fetchpriority and explicit aspect ratios, and tuned full-page caching plus Cloudflare Edge rules.",
        result: "Accelerated initial load on priority templates by <strong>39%</strong> (LCP 3.6s → 2.2s) and repeat visits by <strong>50%</strong> via caching, moving pages into Google Search Console's green Core Web Vitals zone."
      },
      c2: {
        badge: "Technical SEO · Multi-GEO",
        company: "MaxBitSolution · 10+ Locales",
        title: "Multi-Regional Indexation & Organic CTR Growth via Schema.org",
        m1Label: "Organic CTR",
        m2Label: "GSC Indexation",
        m3Label: "Hotfix SLA",
        m3Value: "2–4 h",
        problem: "A multilingual network (Polylang / WPML) suffered from hreflang/canonical conflicts and dropped regional pages in Google, while plain SERP snippets underperformed competitors on CTR.",
        solution: "Engineered a custom PHP canonical/hreflang sync and sitemap validation module, automated JSON-LD generation (FAQPage, Review, BreadcrumbList) via native hooks, and streamlined fixes via GitLab CI.",
        result: "Reached <strong>100% target indexation</strong> in GSC, boosted organic SERP CTR by <strong>26%</strong> through rich snippets, and maintained a <strong>2–4h SLA</strong> on ranking-critical bugs."
      },
      c3: {
        badge: "E-Commerce · End-to-End",
        company: "Client Store · NDA",
        title: "Replacing Elementor with a Custom Gutenberg & WooCommerce (HPOS) Theme",
        m1Label: "Catalog LCP",
        m1Value: "4.3s → ~1.9s",
        m2Label: "Promo Page Launch",
        m2Value: "1–2 days → 30 min",
        m3Label: "Active Plugins",
        problem: "A WooCommerce store built on Elementor and 25+ plugins lagged during mobile catalog filtering (TTFB > 1.1s, LCP 4.3s), and launching any promo page required 1–2 days of developer time.",
        solution: "Built a custom PHP theme with WooCommerce (HPOS) support, REST API AJAX filters, and Transient caching, created custom ACF Pro Gutenberg blocks, and migrated the store to a Dockerized VPS with zero downtime.",
        result: "Accelerated catalog rendering <strong>more than 2x</strong> (LCP ~<strong>1.9s</strong>), enabled editors to assemble promo pages in <strong>30 minutes</strong> without dev tickets, and trimmed active plugins from 25+ down to 5."
      }
    },
    skills: {
      title: "Skills",
      groupWp: "WordPress & Backend",
      groupFrontend: "Frontend & Interfaces",
      groupTooling: "Tools & Deployment"
    },
    imgAlt: {
      photo: "Valeriya Cherniavskaya, Full-Stack WordPress Developer, portrait",
      seoSentinel: "SEO Sentinel interface: technical SEO audit report and AI search readiness score",
      multigeo: "MultiGEO plugin admin panel: regional targeting settings, canonical/hreflang and REST API key",
      sneakmax: "Sneakmax WooCommerce sneaker store homepage with promo banner",
      legal: "Law firm corporate website built on a theme with custom Gutenberg blocks",
      metaTags: "Custom Meta Tags Manager plugin settings: canonical, robots, OpenGraph and JSON-LD",
      techwear: "Techwear gear store hero section on a custom WordPress theme",
      cyberpunk: "Cyberpunk-style promo website on a custom WordPress theme with neon design",
      spinpulse: "SpinPulse gaming lobby: slot grid, jackpot ticker and tournaments",
      novapay: "NOVA Pay dark-theme fintech landing page with interactive bank card",
      gamevault: "GameVault gaming portal: game catalog with genre filters",
      crypto: "Crypto-sticky marketplace for crypto stickers: hero section and trading stats",
      soc: "Cybersecurity operations dashboard: request metrics, traffic chart and response codes",
      linkflow: "LinkFlow SaaS platform hero section with animated landscape"
    },
    projects: {
      title: "Open-Source Projects",
      lead: "Personal open-source engineering demos with live browser sandboxes: commercial production code is under NDA, so I showcase my PHP/WP architecture through standalone modules.",
      petBadge: "Personal Projects · Open Source",
      groupWpTitle: "WordPress & Engineering",
      groupWpDesc: "Custom PHP themes & plugins without page builders, native Gutenberg (Block API), WooCommerce, and technical SEO/GEO tooling.",
      groupFrontendTitle: "Frontend Projects",
      groupFrontendDesc: "Fast interfaces for SaaS, fintech, and real-time analytics focused on clean CSS/JS architecture, smooth motion, and Core Web Vitals.",
      visitBtn: "Live Demo",
      githubBtn: "GitHub",
      demoBtn: "▶ Watch Demo",
      demoCloseAria: "Close demo",
      expandOpen: "Collapse",
      expandClosed: (count) => `Show remaining projects (${count} more)`,
      cards: {
        cyberpunkTheme: {
          badge: "Custom Theme",
          title: "Cyberpunk Promo Theme",
          desc: "Custom WordPress theme built from scratch in PHP without heavy page builders. Features real-time UI styling via WP Theme Customizer API, ACF Pro with Local JSON sync, and a 98+ Google PageSpeed score.",
          tech: "WordPress, PHP, ACF Pro, Customizer API, WebP"
        },
        techwearWp: {
          badge: "Custom Theme",
          title: "Techwear Store WP",
          desc: "Custom WordPress e-commerce theme in PHP 8.1+ (OOP, PSR-4) without page builders: CPT catalog with Transients API caching, REST API filtering and Nonce-secured checkout, native Gutenberg Block API v3, and PHPUnit tests."
        },
        sneakmaxTheme: {
          badge: "WooCommerce",
          title: "Sneakmax WooCommerce Theme",
          desc: "Full-featured custom e-commerce theme on pure WooCommerce. High-Performance Order Storage (HPOS) ready, dynamic AJAX product catalog with instant price filters, and modal quick view.",
          tech: "WordPress, WooCommerce, HPOS Ready, AJAX Catalog, PHP"
        },
        legalTheme: {
          badge: "Gutenberg Theme",
          title: "Legal Corporate Theme",
          desc: "Corporate theme powered by 6 native Gutenberg blocks (Block API). Features direct inline RichText editing on the page, Swiper testimonials slider, and automated Schema.org FAQPage JSON-LD markup.",
          tech: "WordPress, Block API, Gutenberg, JSON-LD Schema, PHP"
        },
        cookieNotice: {
          badge: "WordPress Plugin",
          title: "WP Cookie Notice",
          desc: "Lightweight GDPR cookie consent plugin. Admin options built with native WordPress Settings API, integrated wp-color-picker, Vanilla JS (~1.2 KB), and zero Cumulative Layout Shift.",
          tech: "Plugin API, PHP, Settings API, Vanilla JS, CSS3"
        },
        seoSentinel: {
          badge: "GEO / Technical SEO",
          title: "SEO Sentinel - Technical SEO & GEO Toolkit",
          desc: "Technical SEO audit and Generative Engine Optimization (GEO) toolkit in PHP 8.2 (OOP, PSR-4). Scores how ready a page is to be cited by AI search (Perplexity, ChatGPT Search, Google AI Overviews), checks /llms.txt and HTTP headers, generates Schema.org JSON-LD, with SSRF protection and PHPUnit tests.",
          tech: "PHP 8.2, PSR-4, PHPUnit, GEO, Schema.org, Docker"
        },
        metaTags: {
          badge: "SEO Plugin",
          title: "Custom Meta Tags Manager",
          desc: "Technical SEO plugin for WordPress. Full control over indexing directives (noindex/follow), canonical tags, hreflang, OpenGraph, Twitter Cards, and valid JSON-LD schema via wp_head.",
          tech: "WordPress Plugin, PHP, SEO, OpenGraph, JSON-LD"
        },
        multigeo: {
          badge: "MultiGEO / Multi-Site",
          title: "MultiGEO & Multi-Site Engine",
          desc: "Multi-region localization and multi-site publishing engine. Automated landing page cloning and content sync across target GEOs, search-engine-specific canonical & hreflang orchestration (Google/Yandex), and a secure REST API.",
          tech: "PHP, REST API, ACF Pro Sync, Hreflang, Multi-Site"
        },
        cyberpunkFrontend: {
          badge: "Promo / Animations",
          title: "Cyberpunk Promo",
          desc: "Interactive promo landing page with a cyberpunk aesthetic: custom Swiper parallax sliders, sound effects, modal popups, and responsive BEM markup.",
          tech: "JavaScript (ES6+), SCSS, Swiper, Canvas, BEM"
        },
        sneakmaxFrontend: {
          badge: "E-Commerce / Quiz",
          title: "Sneakmax Sneaker Store",
          desc: "E-commerce store frontend: interactive sneaker sizing quiz, dynamic noUiSlider price filtering, modal quick view, and cart drawer.",
          tech: "JavaScript (ES6+), SCSS, Swiper, noUiSlider, BEM"
        },
        animation: {
          badge: "iGaming / Animations",
          title: "House of Gambling",
          desc: "iGaming & affiliate promo landing page featuring smooth CSS slot animations, an interactive revenue calculator, and multi-language support.",
          tech: "HTML5, CSS3 Animations, JavaScript (ES6+), Mobile-First"
        },
        linkflow: {
          badge: "SaaS / Enterprise UI",
          title: "LinkFlow Platform",
          desc: "High-performance multi-page enterprise landing site for signal & event orchestration: seamless 30 FPS canvas boomerang loop, strict BEM methodology, modular SCSS, vanilla JS, and a 98+ Mobile Lighthouse score.",
          tech: "JavaScript (ES6+), BEM, SCSS, HTML5 Canvas, Web Vitals"
        },
        spinpulse: {
          badge: "iGaming / Casino Lobby",
          title: "SpinPulse Gaming Lobby",
          desc: "High-performance online casino gaming lobby built with vanilla JavaScript (ES6+): official slot demo launcher (Pragmatic Play), progressive jackpot ticker, virtual wallet session, tournaments, and Web Audio effects.",
          tech: "JavaScript (ES6+), Web Audio API, HTML5 Canvas, BEM, Vite"
        },
        nova: {
          badge: "Fintech / UI",
          title: "NOVA Pay Fintech Landing",
          desc: "Modern fintech banking interface featuring dark theme styling, interactive payment card visualization, and smooth component micro-interactions.",
          tech: "JavaScript (ES6+), SCSS, Vite, Mobile-First"
        },
        security: {
          badge: "Enterprise Dashboard",
          title: "Cybersecurity Operations Center",
          desc: "Network security and traffic monitoring dashboard built with Vanilla JavaScript (ES6+) and Tailwind CSS: live HTML5 Canvas telemetry chart, incident filtering, and operator audit log.",
          tech: "JavaScript (ES6+), HTML5, Tailwind CSS, HTML5 Canvas, Vite"
        },
        edufree: {
          badge: "Tailwind CSS",
          title: "Edufree EdTech Landing",
          desc: "Responsive education platform landing page built with Tailwind CSS, featuring course filtering and Core Web Vitals optimization.",
          tech: "Tailwind CSS, HTML5, JavaScript (ES6+), Vite"
        },
        gamevault: {
          badge: "Gaming Community",
          title: "GameVault Portal",
          desc: "Video game catalog and community hub featuring dynamic release directory, server cards, and custom neon visual aesthetic.",
          tech: "JavaScript, SCSS, CSS Flexbox/Grid, BEM"
        },
        techwear: {
          badge: "E-Commerce UI",
          title: "Techwear Store",
          desc: "Urban techwear e-commerce concept featuring asymmetrical typography, category filters, and an interactive lookbook carousel.",
          tech: "React, TypeScript, Vite, Web Audio API"
        },
        cryptosticky: {
          badge: "Scroll Experience",
          title: "Crypto-sticky Platform",
          desc: "Crypto marketplace interface utilizing CSS sticky scroll sections, interactive exchange rate tables, and smooth reveal animations.",
          tech: "CSS Sticky, JavaScript, CSS3 Animations, BEM"
        },
        legalFrontend: {
          badge: "Corporate Website",
          title: "Legal Services",
          desc: "Corporate website for a legal practice: responsive semantic BEM markup, Swiper testimonials slider, accessible FAQ accordion, and contact modal forms.",
          tech: "JavaScript (ES6+), SCSS, Swiper, HTML5, BEM"
        },
        survive505: {
          badge: "Gaming / Promo",
          title: "Survive at all costs (505)",
          desc: "Promotional landing page for a PC survival game featuring real-time language switching (ENG/RU), interactive system requirements block, feature accordions, and fully responsive layout.",
          tech: "JavaScript (ES6+), SCSS, Multilingual, BEM, Responsive"
        },
        travel: {
          badge: "Travel / Booking",
          title: "2rism Travel Platform",
          desc: "Modern travel booking platform interface featuring smart destination search autocomplete (AutoComplete.js), custom dropdown selectors, and responsive tour grid.",
          tech: "JavaScript (ES6+), AutoComplete.js, CSS3 Flexbox, Custom Select, Mobile-First"
        }
      }
    },
    contacts: {
      title: "Contacts",
      subtitle: "Open to Full-Stack WordPress Developer roles, complex PHP/WooCommerce engineering, and product teams.",
      nameLabel: "Name",
      nameValue: "Valeriya Cherniavskaya",
      copyNameAria: "Copy name",
      telegramLabel: "Telegram",
      telegramAria: "Message on Telegram",
      githubLabel: "GitHub",
      githubAria: "GitHub profile",
      copyGithubAria: "Copy GitHub link",
      emailLabel: "Email",
      emailAria: "Send email",
      emailCopyAria: "Copy email to clipboard",
      copyEmailAria: "Copy email",
      copyTelegramAria: "Copy Telegram",
      phoneLabel: "Phone",
      phoneAria: "Call by phone",
      copyPhoneAria: "Copy phone number",
      linkedinLabel: "LinkedIn",
      linkedinAria: "Open LinkedIn profile",
      resumeTitle: "CV",
      resumeDesc: "Open CV",
      resumeLink: "https://lelyaler.github.io/cv/",
      resumeAria: "Open CV online",
      resumePdfLink: "./cv/cv.pdf",
      resumePdfName: "Valeriya_Cherniavskaya_CV_EN.pdf",
      resumePdfAria: "Download CV as PDF",
      resumePdfTitle: "Download PDF",
      copied: "Copied!"
    },
    footer: {
      copy: "© 2026 Valeriya Cherniavskaya. Full-Stack WordPress Developer Portfolio."
    },
    ui: {
      scrollTop: "Back to top",
      langSwitchLabel: "Language selection",
      menuOpen: "Open menu",
      menuClose: "Close menu"
    }
  }
};
