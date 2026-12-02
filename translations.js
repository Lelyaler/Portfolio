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
      contactsBtn: "Контакты"
    },
    about: {
      title: "Обо мне",
      p1: "<strong>Full-Stack WordPress Developer</strong> с <strong>4 годами коммерческого опыта</strong> (iGaming-продукт и фриланс с 2022 года). Пишу кастомные темы, плагины и интеграции на <strong>PHP (ООП, PSR-4, REST API)</strong> без конструкторов, магазины на <strong>WooCommerce (HPOS)</strong> и блоки <strong>Gutenberg (Block API, ACF Pro)</strong> — с упором на безопасность и <strong>Core Web Vitals</strong>.",
      p2: "Работала в <strong>MaxBitSolution (iGaming, ПВТ Беларуси)</strong> в связке с SEO-командой: закрывала критические баги индексации и ранжирования за <strong>2–4 часа</strong>, разрабатывала кастомные плагины, блоки Gutenberg на ACF Pro и микроразметку <strong>Schema.org (JSON-LD)</strong>.",
      p3: "Параллельно веду клиентские проекты под ключ. В ежедневной работе использую <strong>Claude Code</strong> и AI-агентов для прототипирования, бойлерплейта и проверок, при этом архитектуру проектирую сама и лично валидирую весь код. Закрываю полный цикл запуска: <strong>Vite/Webpack</strong>, <strong>Docker</strong> и деплой на <strong>VPS (Linux/SSH, SSL, DNS)</strong>.",
      comp1Title: "Кастомный WordPress & PHP",
      comp1Desc: "Темы и плагины с нуля (ООП, PSR-4, хуки/фильтры), кастомные REST API эндпоинты, интеграция внешних API и платёжек, безопасность WP (nonce, $wpdb->prepare, санитизация).",
      comp2Title: "Gutenberg (Block API) & Админка",
      comp2Desc: "Нативные блоки Gutenberg (Block API v3) и гибкие паттерны на ACF Pro. Проектирование удобной админ-панели, чтобы контент-команда собирала страницы без риска сломать вёрстку.",
      comp3Title: "Frontend, Performance & CWV",
      comp3Desc: "Mobile-First (90%+ трафика), чистый CSS3 и JavaScript (ES6+) без лишнего оверхеда, SCSS, Tailwind CSS и БЭМ. Оптимизация критического рендеринга, LCP, INP и CLS.",
      comp4Title: "Деплой, Кэширование & SEO",
      comp4Desc: "VPS (Linux/SSH), Docker, GitLab CI, Cloudflare, кэширование (Transients / Object Cache), DNS/SSL, zero-downtime миграции, техническое SEO и Schema.org JSON-LD."
    },
    skills: {
      title: "Навыки",
      groupWp: "WordPress & Backend",
      groupFrontend: "Frontend & Интерфейсы",
      groupTooling: "Инструменты & Деплой"
    },
    projects: {
      title: "Проекты",
      groupWpTitle: "WordPress & Инженерные решения",
      groupWpDesc: "Кастомные темы и плагины на PHP без конструкторов, нативный Gutenberg (Block API), WooCommerce и инструменты технического SEO/GEO.",
      groupFrontendTitle: "Фронтенд-проекты",
      groupFrontendDesc: "Интерактивные интерфейсы на чистом JavaScript (ES6+), SCSS и Tailwind CSS: iGaming-лобби, e-commerce каталоги и быстрые сайты с оптимизацией Core Web Vitals.",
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
          badge: "AI / GEO / SEO",
          title: "SEO Sentinel — AI Search & GEO Copilot",
          desc: "Мультиагентная платформа глубокого технического аудита, анализа поисковых лидеров и Generative Engine Optimization (GEO). Оценка цитируемости нейросетями (Perplexity/ChatGPT), автогенерация Schema.org JSON-LD и аудит защищённых ресурсов и HTTP-заголовков.",
          tech: "PHP 8.2, PSR-4, Agentic Coding, GEO, Schema.org, Tailwind CSS, Docker"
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
          badge: "React & TypeScript",
          title: "Cybersecurity Operations Center",
          desc: "Панель мониторинга сетевой безопасности и сетевого трафика на React и TypeScript с интерактивными графиками Recharts, фильтрацией инцидентов и аналитикой в реальном времени.",
          tech: "React, TypeScript, Recharts, REST API, Vite"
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
      subtitle: "Открыта к предложениям на позицию Full-Stack Developer, сложной коммерческой разработке на PHP/WooCommerce и продуктовым проектам.",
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
      contactsBtn: "Contacts"
    },
    about: {
      title: "About Me",
      p1: "<strong>Full-Stack WordPress Developer</strong> with <strong>4 years of commercial experience</strong> (iGaming product team &amp; freelance since 2022). I build custom <strong>PHP (OOP, PSR-4, REST API)</strong> themes and plugins without page builders, <strong>WooCommerce (HPOS)</strong> stores, and <strong>Gutenberg (Block API, ACF Pro)</strong> blocks focused on security and <strong>Core Web Vitals</strong>.",
      p2: "At <strong>MaxBitSolution (iGaming, Belarus HTP resident)</strong>, I partnered closely with the SEO team — resolving critical indexing and ranking bugs within <strong>2–4 hours</strong>, engineering custom plugins, ACF Pro Gutenberg blocks, and <strong>Schema.org (JSON-LD)</strong> structured data.",
      p3: "Alongside product work, I deliver end-to-end client projects. I integrate <strong>Claude Code</strong> and AI agents into daily prototyping, boilerplate, and QA while designing the architecture and validating every line myself. Full launch cycle: <strong>Vite/Webpack</strong>, <strong>Docker</strong>, and <strong>VPS deployment (Linux/SSH, SSL, DNS)</strong>.",
      comp1Title: "Custom WordPress & PHP",
      comp1Desc: "Themes & plugins from scratch (OOP, PSR-4, hooks/filters), custom REST API endpoints, external API & payment integrations, and WP security (nonces, $wpdb->prepare, sanitization).",
      comp2Title: "Gutenberg (Block API) & Admin UI",
      comp2Desc: "Native Gutenberg blocks (Block API v3) and flexible ACF Pro patterns. Intuitive editorial workflows so content teams can build pages without breaking layouts.",
      comp3Title: "Frontend, Performance & CWV",
      comp3Desc: "Mobile-First (90%+ traffic), clean CSS3 and vanilla JS (ES6+) with zero overhead, SCSS, Tailwind CSS, and BEM. Critical rendering path, LCP, INP, and CLS optimization.",
      comp4Title: "Deployment, Caching & SEO",
      comp4Desc: "VPS (Linux/SSH), Docker, GitLab CI, Cloudflare, caching (Transients / Object Cache), DNS/SSL, zero-downtime migrations, technical SEO, and Schema.org JSON-LD."
    },
    skills: {
      title: "Skills",
      groupWp: "WordPress & Backend",
      groupFrontend: "Frontend & Interfaces",
      groupTooling: "Tools & Deployment"
    },
    projects: {
      title: "Projects",
      groupWpTitle: "WordPress & Engineering",
      groupWpDesc: "Custom PHP themes & plugins without page builders, native Gutenberg (Block API), WooCommerce, and technical SEO/GEO tooling.",
      groupFrontendTitle: "Frontend Projects",
      groupFrontendDesc: "Interactive interfaces built with vanilla JavaScript (ES6+), SCSS, and Tailwind CSS: iGaming lobbies, e-commerce catalogs, and fast websites optimized for Core Web Vitals.",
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
          badge: "AI / GEO / SEO",
          title: "SEO Sentinel — AI Search & GEO Copilot",
          desc: "Multi-agent technical SEO & Generative Engine Optimization (GEO) platform. Evaluates AI search citation readiness (Perplexity, ChatGPT, Google AI Overviews), generates Schema.org JSON-LD, detects SERP content gaps, and audits HTTP headers and edge protection.",
          tech: "PHP 8.2, PSR-4, Agentic Coding, GEO, Schema.org, Tailwind CSS, Docker"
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
          badge: "React & TypeScript",
          title: "Cybersecurity Operations Center",
          desc: "Network security and traffic monitoring dashboard built with React and TypeScript featuring interactive Recharts visualization, incident filtering, and real-time analytics.",
          tech: "React, TypeScript, Recharts, REST API, Vite"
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
      subtitle: "Open to Full-Stack Developer roles, complex PHP/WooCommerce engineering, and product teams.",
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
