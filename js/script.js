document.addEventListener("DOMContentLoaded", () => {
  /* Header : fond plein une fois qu'on a scrollé */
  const header = document.querySelector(".site-header");
  if (header) {
    const onScroll = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* Menu mobile */
  const toggle = document.querySelector(".nav__toggle");
  const links = document.querySelector(".nav__links");
  if (toggle && links) {
    toggle.addEventListener("click", () => {
      const isOpen = links.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(isOpen));
      toggle.textContent = isOpen ? "✕" : "☰";
    });
    const closeMenu = () => {
      links.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.textContent = "☰";
    };

    links.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeMenu));

    document.addEventListener("click", (e) => {
      if (links.classList.contains("is-open") && !links.contains(e.target) && e.target !== toggle) {
        closeMenu();
      }
    });
  }

  /* Aperçu agrandi des photos (lightbox) */
  let lightboxEl, lightboxImg, lightboxFrame, activeGallery = null;

  const ensureLightbox = () => {
    if (lightboxEl) return;
    lightboxEl = document.createElement("div");
    lightboxEl.className = "lightbox";
    lightboxEl.innerHTML = `
      <button type="button" class="lightbox__close" aria-label="Fermer">&times;</button>
      <div class="lightbox__frame">
        <img class="lightbox__img" alt="">
        <button type="button" class="lightbox__arrow lightbox__arrow--prev" aria-label="Précédent">‹</button>
        <button type="button" class="lightbox__arrow lightbox__arrow--next" aria-label="Suivant">›</button>
      </div>
    `;
    document.body.appendChild(lightboxEl);
    lightboxImg = lightboxEl.querySelector(".lightbox__img");
    lightboxFrame = lightboxEl.querySelector(".lightbox__frame");

    const close = () => {
      lightboxEl.classList.remove("is-open");
      activeGallery = null;
    };
    lightboxEl.querySelector(".lightbox__close").addEventListener("click", close);
    lightboxEl.addEventListener("click", (e) => { if (e.target === lightboxEl) close(); });
    lightboxEl.querySelector(".lightbox__arrow--prev").addEventListener("click", () => activeGallery?.show(activeGallery.index - 1));
    lightboxEl.querySelector(".lightbox__arrow--next").addEventListener("click", () => activeGallery?.show(activeGallery.index + 1));
    document.addEventListener("keydown", (e) => {
      if (!lightboxEl.classList.contains("is-open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") activeGallery?.show(activeGallery.index - 1);
      if (e.key === "ArrowRight") activeGallery?.show(activeGallery.index + 1);
    });
  };

  const openLightbox = (galleryApi, i) => {
    ensureLightbox();
    activeGallery = galleryApi;
    lightboxEl.classList.remove("is-single");
    lightboxFrame.classList.remove("lightbox__frame--natural");
    galleryApi.show(i);
    lightboxImg.src = galleryApi.slides[galleryApi.index].querySelector("img").src;
    lightboxEl.classList.add("is-open");
  };

  /* Zoom sur les autres photos du site (hors carrousel), sans recadrage ni cadre imposé */
  const openPhotoLightbox = (img) => {
    ensureLightbox();
    activeGallery = null;
    lightboxEl.classList.add("is-single");
    lightboxFrame.classList.add("lightbox__frame--natural");
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt || "";
    lightboxEl.classList.add("is-open");
  };

  document.querySelectorAll(".ph img").forEach((img) => {
    img.addEventListener("click", () => openPhotoLightbox(img));
  });

  /* Carrousel de la galerie "Découvrez l'âme de la maison" */
  document.querySelectorAll("[data-gallery]").forEach((gallery) => {
    const slides = Array.from(gallery.querySelectorAll(".gallery__slide"));
    if (slides.length < 2) return;
    let index = slides.findIndex((s) => s.classList.contains("is-active"));
    if (index < 0) index = 0;

    const galleryApi = { slides, get index() { return index; } };

    const show = (i) => {
      slides[index].classList.remove("is-active");
      index = (i + slides.length) % slides.length;
      slides[index].classList.add("is-active");
      if (activeGallery === galleryApi && lightboxImg) {
        lightboxImg.src = slides[index].querySelector("img").src;
      }
    };
    galleryApi.show = show;

    gallery.querySelector(".gallery__arrow--prev")?.addEventListener("click", () => show(index - 1));
    gallery.querySelector(".gallery__arrow--next")?.addEventListener("click", () => show(index + 1));

    let timer = setInterval(() => show(index + 1), 6000);
    gallery.addEventListener("mouseenter", () => clearInterval(timer));
    gallery.addEventListener("mouseleave", () => {
      timer = setInterval(() => show(index + 1), 6000);
    });

    slides.forEach((slide, i) => {
      slide.querySelector("img")?.addEventListener("click", () => openLightbox(galleryApi, i));
    });
  });

  /* Simulateur de prix (Disponibilités et tarifs) */
  const simulator = document.querySelector("[data-price-simulator]");
  if (simulator) {
    const resultEl = simulator.querySelector("[data-price-result]");
    const selectedEl = simulator.querySelector("[data-selected-dates]");
    const monthsEl = simulator.querySelector("[data-cal-months]");
    const prevBtn = simulator.querySelector("[data-cal-prev]");
    const nextBtn = simulator.querySelector("[data-cal-next]");

    // Périodes tarifaires (jour/mois, récurrentes chaque année) — voir css/style.css .pricing-table pour l'affichage de référence
    const PERIODS = [
      { from: [11, 19], to: [0, 4], rate: 120, wrap: true }, // 19 déc – 4 jan
      { from: [1, 6], to: [2, 8], rate: 120 }, // 6 fév – 8 mars
      { from: [5, 12], to: [5, 25], rate: 120 }, // 12 juin – 25 juin
      { from: [5, 26], to: [8, 2], rate: 160 }, // 26 juin – 2 sept
      { from: [8, 3], to: [8, 25], rate: 120 }, // 3 sept – 25 sept
      { from: [9, 17], to: [10, 2], rate: 120 }, // 17 oct – 2 nov
    ];
    const DEFAULT_RATE = 95;
    const CLEANING_FEE = 80;
    const CLEANING_FEE_SHORT = 40;
    const SHORT_STAY_NIGHTS = 3;

    const parseISODate = (value) => {
      const [y, m, d] = value.split("-").map(Number);
      return new Date(y, m - 1, d);
    };

    // Dates déjà réservées à bloquer dans le calendrier (format "AAAA-MM-JJ", dates réelles avec l'année, bornes incluses).
    // Pour ajouter une réservation : ajouter une ligne { from: "2026-09-10", to: "2026-09-17" },
    // Pour la retirer une fois terminée : supprimer la ligne correspondante.
    const BLOCKED_RANGES = [
      { from: "2026-08-27", to: "2026-09-02" },
      { from: "2026-09-12", to: "2026-09-19" },
    ].map((r) => ({ from: parseISODate(r.from), to: parseISODate(r.to) }));

    const isBlocked = (date) =>
      BLOCKED_RANGES.some((r) => date >= r.from && date <= r.to);

    const hasBlockedBetween = (start, end) => {
      const cursor = new Date(start);
      while (cursor <= end) {
        if (isBlocked(cursor)) return true;
        cursor.setDate(cursor.getDate() + 1);
      }
      return false;
    };

    const I18N = {
      fr: {
        locale: "fr-FR",
        invalid: "La date de départ doit être après la date d'arrivée.",
        blocked: "Ces dates ne sont pas disponibles à la réservation.",
        nights: (n) => `${n} ${n > 1 ? "nuits" : "nuit"}`,
        accommodation: "Hébergement",
        cleaning: "Ménage",
        total: "Total",
        format: (amount) => `${amount} €`,
        from: "Du",
        to: "au",
        reset: "Réinitialiser",
      },
      en: {
        locale: "en-GB",
        invalid: "The check-out date must be after the check-in date.",
        blocked: "These dates are not available for booking.",
        nights: (n) => `${n} ${n > 1 ? "nights" : "night"}`,
        accommodation: "Accommodation",
        cleaning: "Cleaning fee",
        total: "Total",
        format: (amount) => `€${amount}`,
        from: "From",
        to: "to",
        reset: "Reset",
      },
      nl: {
        locale: "nl-NL",
        invalid: "De vertrekdatum moet na de aankomstdatum liggen.",
        blocked: "Deze data zijn niet beschikbaar voor reservering.",
        nights: (n) => `${n} ${n > 1 ? "nachten" : "nacht"}`,
        accommodation: "Verblijf",
        cleaning: "Schoonmaak",
        total: "Totaal",
        format: (amount) => `${amount} €`,
        from: "Van",
        to: "tot",
        reset: "Opnieuw beginnen",
      },
    };
    const lang = document.documentElement.lang;
    const t = I18N[lang] || I18N.fr;

    const getNightlyRate = (date) => {
      const val = date.getMonth() * 100 + date.getDate();
      for (const p of PERIODS) {
        const start = p.from[0] * 100 + p.from[1];
        const end = p.to[0] * 100 + p.to[1];
        if (p.wrap ? val >= start || val <= end : val >= start && val <= end) {
          return p.rate;
        }
      }
      return DEFAULT_RATE;
    };

    const sameDay = (a, b) => a && b && a.getTime() === b.getTime();
    const todayMidnight = new Date();
    todayMidnight.setHours(0, 0, 0, 0);

    const placeholderText = resultEl.querySelector(".price-simulator__placeholder")?.textContent || "";
    const selectedPlaceholder = selectedEl.textContent;

    const state = {
      viewYear: todayMidnight.getFullYear(),
      viewMonth: todayMidnight.getMonth(),
      start: null,
      end: null,
    };

    const updateResult = () => {
      if (!state.start || !state.end) {
        resultEl.innerHTML = `<p class="price-simulator__placeholder">${placeholderText}</p>`;
        return;
      }
      const nights = Math.round((state.end - state.start) / 86400000);
      if (nights <= 0) {
        resultEl.innerHTML = `<p class="price-simulator__error">${t.invalid}</p>`;
        return;
      }
      if (hasBlockedBetween(state.start, state.end)) {
        resultEl.innerHTML = `<p class="price-simulator__error">${t.blocked}</p>`;
        return;
      }
      let accommodation = 0;
      const cursor = new Date(state.start);
      for (let i = 0; i < nights; i++) {
        accommodation += getNightlyRate(cursor);
        cursor.setDate(cursor.getDate() + 1);
      }
      const cleaning = nights < SHORT_STAY_NIGHTS ? CLEANING_FEE_SHORT : CLEANING_FEE;
      const total = accommodation + cleaning;

      resultEl.innerHTML = `
        <div class="price-simulator__line">
          <span>${t.nights(nights)} — ${t.accommodation}</span>
          <span>${t.format(accommodation)}</span>
        </div>
        <div class="price-simulator__line">
          <span>${t.cleaning}</span>
          <span>${t.format(cleaning)}</span>
        </div>
        <div class="price-simulator__line price-simulator__line--total">
          <span>${t.total}</span>
          <span>${t.format(total)}</span>
        </div>
      `;
    };

    const updateSelectedText = () => {
      const fmt = (d) => d.toLocaleDateString(t.locale, { day: "numeric", month: "long", year: "numeric" });
      if (state.start && state.end) {
        selectedEl.innerHTML = `${t.from} ${fmt(state.start)} ${t.to} ${fmt(state.end)} — <button type="button" class="price-simulator__reset" data-cal-reset>${t.reset}</button>`;
        selectedEl.querySelector("[data-cal-reset]").addEventListener("click", () => {
          state.start = null;
          state.end = null;
          renderAll();
        });
      } else if (state.start) {
        selectedEl.textContent = `${t.from} ${fmt(state.start)} — ${selectedPlaceholder}`;
      } else {
        selectedEl.textContent = selectedPlaceholder;
      }
    };

    const onDayClick = (date) => {
      if (!state.start || (state.start && state.end)) {
        state.start = date;
        state.end = null;
      } else if (date < state.start) {
        state.start = date;
        state.end = null;
      } else if (sameDay(date, state.start)) {
        state.start = null;
        state.end = null;
      } else if (hasBlockedBetween(state.start, date)) {
        // La période traverse des dates déjà réservées : on repart d'une sélection vierge.
        state.start = date;
        state.end = null;
      } else {
        state.end = date;
      }
      renderAll();
    };

    const WEEKDAY_REF = [5, 6, 7, 8, 9, 10, 11]; // 2026-01-05 = Monday
    const weekdayLabels = WEEKDAY_REF.map((d) =>
      new Date(2026, 0, d).toLocaleDateString(t.locale, { weekday: "short" })
    );

    const renderMonth = (monthDate) => {
      const monthEl = document.createElement("div");
      monthEl.className = "calendar-month";

      const title = document.createElement("div");
      title.className = "calendar-month__title";
      title.textContent = monthDate.toLocaleDateString(t.locale, { month: "long", year: "numeric" });
      monthEl.appendChild(title);

      const grid = document.createElement("div");
      grid.className = "calendar-month__grid";
      weekdayLabels.forEach((w) => {
        const el = document.createElement("div");
        el.className = "calendar-month__weekday";
        el.textContent = w;
        grid.appendChild(el);
      });

      const year = monthDate.getFullYear();
      const month = monthDate.getMonth();
      const firstDay = new Date(year, month, 1);
      const startOffset = (firstDay.getDay() + 6) % 7; // lundi = 0
      const daysInMonth = new Date(year, month + 1, 0).getDate();

      for (let i = 0; i < startOffset; i++) {
        const empty = document.createElement("div");
        empty.className = "calendar-day calendar-day--empty";
        grid.appendChild(empty);
      }

      for (let d = 1; d <= daysInMonth; d++) {
        const dayDate = new Date(year, month, d);
        const cell = document.createElement("button");
        cell.type = "button";
        cell.className = "calendar-day";
        cell.textContent = String(d);

        if (dayDate < todayMidnight) {
          cell.classList.add("calendar-day--disabled");
          cell.disabled = true;
        } else if (isBlocked(dayDate)) {
          cell.classList.add("calendar-day--blocked");
          cell.disabled = true;
          cell.title = t.blocked;
        } else {
          cell.addEventListener("click", () => onDayClick(dayDate));
        }
        if (sameDay(dayDate, state.start)) cell.classList.add("calendar-day--start");
        if (sameDay(dayDate, state.end)) cell.classList.add("calendar-day--end");
        if (state.start && state.end && dayDate > state.start && dayDate < state.end) {
          cell.classList.add("calendar-day--in-range");
        }
        grid.appendChild(cell);
      }

      monthEl.appendChild(grid);
      return monthEl;
    };

    const renderCalendar = () => {
      monthsEl.innerHTML = "";
      for (let i = 0; i < 2; i++) {
        monthsEl.appendChild(renderMonth(new Date(state.viewYear, state.viewMonth + i, 1)));
      }
      const isCurrentMonth =
        state.viewYear === todayMidnight.getFullYear() && state.viewMonth === todayMidnight.getMonth();
      prevBtn.disabled = isCurrentMonth;
    };

    const renderAll = () => {
      renderCalendar();
      updateSelectedText();
      updateResult();
    };

    prevBtn.addEventListener("click", () => {
      state.viewMonth -= 1;
      if (state.viewMonth < 0) {
        state.viewMonth = 11;
        state.viewYear -= 1;
      }
      renderAll();
    });
    nextBtn.addEventListener("click", () => {
      state.viewMonth += 1;
      if (state.viewMonth > 11) {
        state.viewMonth = 0;
        state.viewYear += 1;
      }
      renderAll();
    });

    renderAll();
  }
});
