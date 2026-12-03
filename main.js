gsap.registerPlugin(ScrollTrigger);

const isMobileDevice = typeof window !== "undefined" && (window.innerWidth < 768 || "ontouchstart" in window);

// язык определяется inline-скриптом в <head>, чтобы не мигал контент
let currentLang = window.__initialLang || "ru";

function t(path, lang = currentLang) {
  return path.split(".").reduce((acc, key) => (acc ? acc[key] : undefined), translations[lang]);
}

// typewriter
const typeText = document.querySelector(".information__subtitle-text");
const pipe = document.querySelector(".pipe");
let textInterval = null;
let pipeInterval = null;
let phaseTimeout = null;
let counter = 0;
let symbolCounter = 0;
let pipeCheck = true;
let phraseArray = t("hero.roles");

function getPipe() {
  pipeCheck = !pipeCheck;
  pipe.style.display = pipeCheck ? "inline-block" : "none";
}

function changeTypeText() {
  if (counter >= phraseArray.length) counter = 0;
  clearTimeout(phaseTimeout);
  if (symbolCounter === 0) {
    pipeCheck = true;
    pipe.style.display = "inline-block";
    phaseTimeout = setTimeout(() => {
      clearInterval(pipeInterval);
      textInterval = setInterval(printText, 75, 1);
    }, 350);
  } else {
    pipeCheck = true;
    pipe.style.display = "inline-block";
    clearInterval(pipeInterval);
    pipeInterval = setInterval(getPipe, 500);
    phaseTimeout = setTimeout(() => {
      clearInterval(pipeInterval);
      pipe.style.display = "inline-block";
      textInterval = setInterval(printText, 40, -1);
    }, 4500);
  }
  function typeTextAnimation(phrase) {
    if (symbolCounter >= phrase.length + 1) {
      clearInterval(textInterval);
      changeTypeText();
    }
    if (symbolCounter < 0) {
      counter++;
      symbolCounter = 0;
      clearInterval(textInterval);
      changeTypeText();
    }
  }
  function printText(num) {
    const phrase = phraseArray[counter];
    typeText.textContent = phrase.slice(0, symbolCounter);
    symbolCounter += num;
    typeTextAnimation(phrase);
  }
}

function restartTypewriter() {
  clearInterval(textInterval);
  clearInterval(pipeInterval);
  clearTimeout(phaseTimeout);
  counter = 0;
  const initialPhrase = phraseArray[0] || "";
  typeText.textContent = initialPhrase;
  symbolCounter = initialPhrase.length + 1;
  changeTypeText();
}

// i18n
function setMeta(selector, value) {
  const el = document.querySelector(selector);
  if (el && value) el.setAttribute("content", value);
}

function applyTranslations(lang) {
  document.documentElement.lang = lang;
  document.title = t("meta.title", lang);
  setMeta('meta[name="description"]', t("meta.description", lang));
  setMeta('meta[property="og:title"]', t("meta.ogTitle", lang));
  setMeta('meta[property="og:description"]', t("meta.ogDesc", lang));
  setMeta('meta[property="og:locale"]', lang === "ru" ? "ru_RU" : "en_US");
  setMeta('meta[name="twitter:title"]', t("meta.twitterTitle", lang));
  setMeta('meta[name="twitter:description"]', t("meta.twitterDesc", lang));

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const val = t(el.dataset.i18n, lang);
    if (typeof val !== "string") return;
    if (el.dataset.i18nHtml === "true") {
      el.innerHTML = val;
    } else {
      el.textContent = val;
    }
  });

  // формат: data-i18n-attr="href:contacts.resumeLink,aria-label:contacts.resumeAria"
  document.querySelectorAll("[data-i18n-attr]").forEach((el) => {
    el.dataset.i18nAttr.split(",").forEach((pair) => {
      const [attr, key] = pair.split(":").map((s) => s.trim());
      const val = t(key, lang);
      if (typeof val === "string") el.setAttribute(attr, val);
    });
  });

  document.querySelectorAll(".lang-switch__btn").forEach((btn) => {
    const isActive = btn.dataset.lang === lang;
    btn.classList.toggle("is-active", isActive);
    btn.setAttribute("aria-pressed", isActive);
  });

  phraseArray = t("hero.roles", lang);
}

applyTranslations(currentLang);

document.querySelectorAll(".lang-switch__btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const lang = btn.dataset.lang;
    if (lang === currentLang) return;
    currentLang = lang;

    try {
      localStorage.setItem("portfolio_lang", lang);
    } catch (e) {
      // приватный режим Safari
    }
    const url = new URL(window.location.href);
    url.searchParams.set("lang", lang);
    history.replaceState(null, "", url);

    applyTranslations(lang);
    updateExpandButton();

    // после смены текста Splitting нужно перезапустить
    if (isMobileDevice) {
      Splitting({ target: "h2[data-splitting]", force: true });
    } else {
      Splitting({ target: "[data-splitting]", force: true });
    }
    document.querySelectorAll(".char, .word").forEach((el) => {
      el.style.opacity = "1";
    });
    ScrollTrigger.refresh();
    restartTypewriter();
  });
});

if (isMobileDevice) {
  Splitting({ target: "h2[data-splitting]" });
} else {
  Splitting();
}
restartTypewriter();

// smooth scroll
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let lenis = null;

if (!prefersReducedMotion && !isMobileDevice) {
  lenis = new Lenis({
    duration: 0.8,
    smoothWheel: true,
  });

  lenis.on("scroll", ScrollTrigger.update);

  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);
}

function scrollToTarget(target, offset = 0) {
  if (lenis) {
    lenis.scrollTo(target, { offset });
  } else {
    const el = typeof target === "number" ? null : document.querySelector(target);
    window.scrollTo({ top: el ? el.offsetTop + offset : target, behavior: "smooth" });
  }
}

// анимации
if (!isMobileDevice) {
  const heroTl = gsap.timeline({ defaults: { ease: "power2.inOut", duration: 0.6 } });
  heroTl.fromTo(".header", { opacity: 0 }, { opacity: 1 });
  heroTl.fromTo(".information", { opacity: 0 }, { opacity: 1 }, "-=0.3");
}

function revealTitle(selector) {
  if (isMobileDevice) {
    gsap.to(selector, { opacity: 1, duration: 0.3 });
  } else {
    gsap.to(selector, { stagger: 0.03, opacity: 1, ease: "power2.inOut" });
  }
}

function slideUp(selector, extra = {}) {
  const dur = isMobileDevice ? 0.5 : 0.8;
  gsap.to(selector, { y: 0, opacity: 1, ease: "circ.out", duration: dur, ...extra });
}

function onReveal(trigger, offset, callback) {
  const el = document.querySelector(trigger);
  if (!el) return;
  let done = false;
  const run = () => {
    if (done) return;
    done = true;
    callback();
  };
  ScrollTrigger.create({
    trigger: el,
    start: `top bottom-=${offset}`,
    once: true,
    onEnter: run,
    onEnterBack: run,
  });
  // если страница открылась сразу по якорной ссылке (#projects, #contacts и т.д.)
  if (el.getBoundingClientRect().top < window.innerHeight) {
    run();
  }
}

onReveal(".about", 100, () => {
  revealTitle(".about .title .char");
  if (isMobileDevice) {
    gsap.to(".about .about__description", { opacity: 1, duration: 0.4 });
    document.querySelectorAll(".about .about__description .word").forEach(w => w.style.opacity = "1");
  } else {
    gsap.to(".about .about__description .word", { stagger: 0.015, opacity: 1, ease: "power2.inOut" });
  }
});
onReveal(".cases", 140, () => {
  revealTitle(".cases h2 .char");
});
onReveal(".skills", 150, () => {
  revealTitle(".skills h2 .char");
  slideUp(".skills__list");
});
onReveal(".projects", 150, () => {
  revealTitle(".projects h2 .char");
});
onReveal(".contacts", 150, () => {
  revealTitle(".contacts h2 .char");
  slideUp(".contacts__list li", { stagger: 0.05 });
});

window.addEventListener("load", () => ScrollTrigger.refresh());

// навигация
document.querySelectorAll(".header__nav-link, .link-btn").forEach((link) => {
  link.addEventListener("click", (e) => {
    const href = link.getAttribute("href");
    if (!href.startsWith("#")) return;
    e.preventDefault();
    scrollToTarget(href, -30);
  });
});

const navItems = document.querySelectorAll(".header__nav-item");
const navSections = document.querySelectorAll("main section[id]");
const navLinks = Array.from(navItems).map((item) => ({
  item,
  href: item.querySelector(".header__nav-link")?.getAttribute("href") || "",
}));

let sectionOffsets = [];
function computeSectionOffsets() {
  sectionOffsets = Array.from(navSections).map((section) => {
    const rect = section.getBoundingClientRect();
    const top = rect.top + window.scrollY;
    return {
      id: section.id,
      top: top,
      bottom: top + rect.height,
    };
  });
}
computeSectionOffsets();
window.addEventListener("resize", computeSectionOffsets, { passive: true });
window.addEventListener("load", computeSectionOffsets);
ScrollTrigger.addEventListener("refresh", computeSectionOffsets);

let activeNavId = null;
let isScrollTopVisible = false;
const scrollTopBtn = document.getElementById("scroll-top-btn");

function handleScrollUpdate(scrollY) {
  const pos = scrollY + 250;
  let currentId = "";
  for (let i = 0; i < sectionOffsets.length; i++) {
    const s = sectionOffsets[i];
    if (pos >= s.top && pos < s.bottom) {
      currentId = s.id;
      break;
    }
  }
  if (currentId !== activeNavId) {
    activeNavId = currentId;
    navLinks.forEach(({ item, href }) => {
      item.classList.toggle("is-active", href === `#${currentId}`);
    });
  }

  const shouldBeVisible = scrollY > 450;
  if (shouldBeVisible !== isScrollTopVisible) {
    isScrollTopVisible = shouldBeVisible;
    scrollTopBtn.classList.toggle("is-visible", shouldBeVisible);
  }
}

if (lenis) {
  lenis.on("scroll", (e) => {
    handleScrollUpdate(typeof e.scroll === "number" ? e.scroll : window.scrollY);
  });
} else {
  let ticking = false;
  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          handleScrollUpdate(window.scrollY);
          ticking = false;
        });
        ticking = true;
      }
    },
    { passive: true }
  );
}
handleScrollUpdate(window.scrollY);

scrollTopBtn.addEventListener("click", () => scrollToTarget(0));

// переворот карточки навыка
document.querySelectorAll(".skills__list-item-inner").forEach((skill) => {
  const flip = () => {
    if (skill.classList.contains("animated-skill")) return;
    skill.classList.add("animated-skill");
    setTimeout(() => skill.classList.remove("animated-skill"), 1500);
  };
  skill.addEventListener("mouseover", flip);
  skill.addEventListener("touchstart", flip, { passive: true });
});

// копирование контактов
document.querySelectorAll(".about__copy-btn").forEach((btn) => {
  let timeoutId = null;
  btn.addEventListener("click", async (e) => {
    e.preventDefault();
    try {
      await navigator.clipboard.writeText(btn.dataset.copy);
    } catch (err) {
      console.error("Не удалось скопировать", err);
      return;
    }
    btn.classList.add("is-copied");
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => btn.classList.remove("is-copied"), 1800);
  });
});

// проекты: центрирование одиночной карточки и кнопка "показать остальные" для каждой секции
const GROUP_INITIAL_LIMIT = 6;
const projectGrids = [...document.querySelectorAll(".wp-solutions__grid")];
const projectGroups = [...document.querySelectorAll(".projects-group")].map((group) => ({
  el: group,
  cards: [...group.querySelectorAll(".wp-card")],
  expandBtn: group.querySelector(".projects__expand-btn"),
  expandText: group.querySelector(".projects__expand-btn-text"),
  moreContainer: group.querySelector(".projects__more-container"),
  isExpanded: false,
}));

function updateLoneCards() {
  const perRow = window.innerWidth > 1024 ? 3 : window.innerWidth > 680 ? 2 : 1;
  projectGrids.forEach((grid) => {
    const visible = [...grid.querySelectorAll(".wp-card:not(.is-hidden)")];
    visible.forEach((card) => card.classList.remove("is-lone-card"));
    if (perRow > 1 && visible.length % perRow === 1) {
      visible[visible.length - 1].classList.add("is-lone-card");
    }
  });
}

function updateGroupExpandButton(group) {
  if (!group.expandBtn || !group.expandText || !group.moreContainer) return;
  const extraCount = group.cards.length - GROUP_INITIAL_LIMIT;
  group.moreContainer.style.display = extraCount > 0 ? "flex" : "none";
  if (extraCount <= 0) return;
  group.expandBtn.classList.toggle("is-open", group.isExpanded);
  group.expandBtn.setAttribute("aria-expanded", String(group.isExpanded));
  group.expandText.textContent = group.isExpanded
    ? t("projects.expandOpen")
    : t("projects.expandClosed")(extraCount);
}

function updateExpandButton() {
  projectGroups.forEach(updateGroupExpandButton);
}

function renderGroupProjects(group, animate = false) {
  group.cards.forEach((card, index) => {
    const isExtra = index >= GROUP_INITIAL_LIMIT;
    card.classList.toggle("wp-card--extra", isExtra);

    if (isExtra && !group.isExpanded) {
      card.classList.add("is-hidden");
      return;
    }

    const wasHidden = card.classList.contains("is-hidden");
    card.classList.remove("is-hidden");
    if (animate && wasHidden) {
      gsap.fromTo(
        card,
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.35, delay: ((index - GROUP_INITIAL_LIMIT) % 3) * 0.05, ease: "power2.out" }
      );
    } else if (!animate) {
      card.style.opacity = "1";
      card.style.transform = "none";
    }
  });

  updateLoneCards();
  updateGroupExpandButton(group);
  setTimeout(() => ScrollTrigger.refresh(), 200);
}

projectGroups.forEach((group) => {
  group.expandBtn?.addEventListener("click", () => {
    group.isExpanded = !group.isExpanded;
    if (!group.isExpanded && group.el.getBoundingClientRect().top < 0) {
      scrollToTarget(`#${group.el.id}`, -30);
    }
    renderGroupProjects(group, group.isExpanded);
  });
  renderGroupProjects(group);
});

window.addEventListener("resize", updateLoneCards);

// ленивое hover-превью видео/анимаций на карточках проектов (data-demo-video="./videos/name.mp4")
if (!prefersReducedMotion && !isMobileDevice) {
  document.querySelectorAll(".wp-card__preview[data-demo-video]").forEach((preview) => {
    const src = preview.dataset.demoVideo;
    if (!src) return;
    const card = preview.closest(".wp-card") || preview;
    let videoEl = null;

    card.addEventListener("pointerenter", () => {
      if (!videoEl) {
        videoEl = document.createElement("video");
        videoEl.className = "wp-card__preview-video";
        videoEl.src = src;
        videoEl.muted = true;
        videoEl.loop = true;
        videoEl.playsInline = true;
        videoEl.preload = "none";
        videoEl.setAttribute("aria-hidden", "true");
        videoEl.addEventListener("playing", () => videoEl.classList.add("is-playing"));
        preview.appendChild(videoEl);
      }
      videoEl.play().catch(() => {});
    });

    card.addEventListener("pointerleave", () => {
      if (!videoEl) return;
      videoEl.pause();
      videoEl.classList.remove("is-playing");
    });
  });
}

// модалка для просмотра видео/GIF-демо проектов (кнопка с data-demo-modal="./videos/name.mp4")
const demoModal = document.getElementById("demo-modal");
const demoModalTitle = document.getElementById("demo-modal-title");
const demoModalMedia = document.getElementById("demo-modal-media");
const demoModalClose = document.getElementById("demo-modal-close");

function closeDemoModal() {
  if (!demoModal || !demoModal.open) return;
  demoModal.close();
  demoModalMedia.innerHTML = "";
}

function openDemoModal(src, title) {
  if (!demoModal || !src) return;
  demoModalTitle.textContent = title || "Demo";
  demoModalMedia.innerHTML = "";

  const isVideo = /\.(mp4|webm|ogg)(\?.*)?$/i.test(src);
  if (isVideo) {
    const video = document.createElement("video");
    video.src = src;
    video.controls = true;
    video.autoplay = true;
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    demoModalMedia.appendChild(video);
  } else {
    const img = document.createElement("img");
    img.src = src;
    img.alt = title || "Project demo";
    demoModalMedia.appendChild(img);
  }

  demoModal.showModal();
}

if (demoModal) {
  document.addEventListener("click", (e) => {
    if (e.target.closest(".wp-card__actions a")) return;
    let trigger = e.target.closest("[data-demo-modal]");
    if (!trigger) {
      const card = e.target.closest(".wp-card");
      trigger = card ? card.querySelector("[data-demo-modal]") : null;
    }
    if (!trigger) return;
    e.preventDefault();
    const cardTitle = trigger.closest(".wp-card")?.querySelector(".wp-card__title")?.textContent?.trim();
    openDemoModal(trigger.dataset.demoModal, trigger.dataset.demoTitle || cardTitle);
  });

  demoModalClose?.addEventListener("click", closeDemoModal);
  demoModal.addEventListener("click", (e) => {
    if (e.target === demoModal) closeDemoModal();
  });
  demoModal.addEventListener("close", () => {
    demoModalMedia.innerHTML = "";
  });
}

// мобильное меню
const burger = document.getElementById("header-burger");
const headerNav = document.getElementById("header-nav");

function toggleMenu(open) {
  burger.classList.toggle("is-open", open);
  headerNav.classList.toggle("is-open", open);
  burger.setAttribute("aria-expanded", open);
  burger.setAttribute("aria-label", t(open ? "ui.menuClose" : "ui.menuOpen"));
}

burger.addEventListener("click", (e) => {
  e.stopPropagation();
  toggleMenu(!burger.classList.contains("is-open"));
});

headerNav.querySelectorAll(".header__nav-link").forEach((link) => {
  link.addEventListener("click", () => toggleMenu(false));
});

document.addEventListener("click", (e) => {
  if (burger.classList.contains("is-open") && !headerNav.contains(e.target)) {
    toggleMenu(false);
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") toggleMenu(false);
});

// ленивая загрузка фонового видео контактов
const contactsVideo = document.querySelector(".contacts__video-media");
if (contactsVideo) {
  contactsVideo.addEventListener("playing", () => {
    contactsVideo.classList.add("is-loaded");
  });

  const loadVideo = () => {
    const source = contactsVideo.querySelector("source");
    if (source && source.dataset.src && !source.src) {
      source.src = source.dataset.src;
      contactsVideo.load();
      contactsVideo.play().catch(() => {});
    }
  };

  if ("IntersectionObserver" in window) {
    const videoObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            loadVideo();
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "300px 0px" }
    );
    videoObserver.observe(contactsVideo);
  } else {
    loadVideo();
  }
}
