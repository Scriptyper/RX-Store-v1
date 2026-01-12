// app.js
(() => {
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  // ---- DATA ----
  const quickLaunch = [
    { title: "Counter-Strike 2", hue: 18 },
    { title: "The Last of Us™ Part I", hue: 210 },
    { title: "Warframe", hue: 150 },
    { title: "Dota 2", hue: 12 },
  ];

  const featured = [
    { title: "Red Dead Evil: Requiem", sub: "Цена", hue: 28 },
    { title: "Hogwarts Legacy", sub: "Цена", hue: 205 },
    { title: "Cyberpunk 2077", sub: "Цена", hue: 315 },
    { title: "Dead by Daylight", sub: "Цена", hue: 340 },
    { title: "Cronos: The New Dawn", sub: "Цена", hue: 165 },
    { title: "Resident of Chaos", sub: "Цена", hue: 8 },
  ];

  const recommendations = [
    { title: "Buckshot Roulette", price: "Цена", hue: 35 },
    { title: "No, I'm Not Human", price: "Цена", hue: 190 },
    { title: "Silent Hill 1", price: "Цена", hue: 300 },
    { title: "Spider-Man: Netseeker", price: "Цена", hue: 10 },
    { title: "Cronos", price: "Цена", hue: 160 },
    { title: "Resident of Chaos", price: "Цена", hue: 6 },
  ];

  const discounts = [
    { title: "Sons Of The Forest", off: "-65%", tags: ["G-OG", "18+"], hue: 18 },
    { title: "Phasmophobia", off: "-36%", tags: ["CO-OP", "VR"], hue: 260 },
    { title: "Dispatch", off: "-10%", tags: ["NEW", "INDIE"], hue: 42 },
  ];

  const newReleases = [
    { title: "Ready or Not", price: "Цена", hue: 12 },
    { title: "ARC Raiders", price: "Цена", hue: 215 },
    { title: "REMATCH", price: "Цена", hue: 175 },
    { title: "Borderlands 4", price: "Цена", hue: 28 },
    { title: "Dying Light: The Beast", price: "Цена", hue: 95 },
    { title: "Hell is Us", price: "Цена", hue: 330 },
  ];

  const categories = [
    { label: "Экшен", hue: 18 },
    { label: "РПГ", hue: 200 },
    { label: "Инди", hue: 280 },
    { label: "Хоррор", hue: 8 },
  ];

  const freeGames = [
    { title: "Amnesia: The Bunker", sub: "Бесплатно с «дата» до «дата»", hue: 160 },
    { title: "Hollow Knight: Silksong", sub: "Бесплатно с «дата» до «дата»", hue: 18 },
  ];

  const lists = [
    {
      title: "Самые популярные",
      items: [
        { title: "Grand Theft Auto V", price: "Цена", hue: 40 },
        { title: "Hogwarts Legacy", price: "Цена", hue: 205 },
        { title: "Fortnite", price: "Цена", hue: 315 },
        { title: "Battlefield 6", price: "Цена", hue: 210 },
        { title: "Dying Light: The Beast", price: "Цена", hue: 95 },
        { title: "The Crew: Motorfest", price: "Цена", hue: 18 },
      ],
    },
    {
      title: "Самые покупаемые",
      items: [
        { title: "Red Dead Redemption 2", price: "Цена", hue: 25 },
        { title: "Grand Theft Auto V", price: "Цена", hue: 40 },
        { title: "Fall Guys", price: "Цена", hue: 320 },
        { title: "ARC Raiders", price: "Цена", hue: 215 },
        { title: "Hogwarts Legacy", price: "Цена", hue: 205 },
        { title: "The Witcher 3", price: "Цена", hue: 160 },
      ],
    },
    {
      title: "Лидеры списка желаемого",
      items: [
        { title: "Resident Evil: Requiem", price: "Цена", hue: 10 },
        { title: "Tides of Annihilation", price: "Цена", hue: 300 },
        { title: "Phantom Blade Zero", price: "Цена", hue: 30 },
        { title: "Lords of the Fallen II", price: "Цена", hue: 100 },
        { title: "The Wolf Among Us 2", price: "Цена", hue: 210 },
        { title: "Silent Hill 2", price: "Цена", hue: 350 },
      ],
    },
  ];

  const trending = [
    { title: "It Takes Two", price: "Цена", hue: 28 },
    { title: "Forza Horizon 5", price: "Цена", hue: 190 },
    { title: "Halo: The Master Chief Collection", price: "Цена", hue: 120 },
    { title: "Silent Hill 2", price: "Цена", hue: 350 },
  ];

  const updates = [
    { title: "S.T.A.L.K.E.R. 2", price: "Цена", hue: 110 },
    { title: "Fortnite", price: "Цена", hue: 315 },
    { title: "Dead by Daylight", price: "Цена", hue: 340 },
    { title: "Warframe", price: "Цена", hue: 150 },
    { title: "World of Warships", price: "Цена", hue: 215 },
    { title: "Dota 2", price: "Цена", hue: 12 },
  ];

  // ---- RENDER HELPERS ----
  function el(html) {
    const t = document.createElement("template");
    t.innerHTML = html.trim();
    return t.content.firstElementChild;
  }

  function renderQuick() {
    const root = $("#quickLaunch");
    if (!root) return;
    root.innerHTML = "";
    quickLaunch.forEach((g) => {
      root.appendChild(
        el(`
          <div class="quick__item" role="button" tabindex="0" aria-label="${escapeHtml(g.title)}">
            <div class="quick__cover" style="--h:${g.hue}"></div>
            <div class="quick__name">${escapeHtml(g.title)}</div>
          </div>
        `)
      );
    });
  }

  function renderFeatured() {
    const root = $("#featuredList");
    if (!root) return;
    root.innerHTML = "";
    featured.forEach((g) => {
      root.appendChild(
        el(`
          <div class="featured__row" role="button" tabindex="0" aria-label="${escapeHtml(g.title)}">
            <div class="featured__cover" style="--h:${g.hue}"></div>
            <div>
              <div class="featured__name">${escapeHtml(g.title)}</div>
              <div class="featured__sub">${escapeHtml(g.sub)}</div>
            </div>
          </div>
        `)
      );
    });
  }

  function renderGameCards(rootId, items, opts = {}) {
    const root = document.getElementById(rootId);
    if (!root) return;
    root.innerHTML = "";
    items.forEach((g) => {
      root.appendChild(
        el(`
          <article class="game-card card card--hover" style="--h:${g.hue}" aria-label="${escapeHtml(g.title)}">
            <div class="game-card__inner">
              <div class="game-card__cover" aria-hidden="true"></div>
              <div class="game-card__body">
                <h3 class="game-card__name">${escapeHtml(g.title)}</h3>
                <div class="game-card__price">${escapeHtml(g.price ?? opts.fallbackPrice ?? "Цена")}</div>
              </div>
            </div>
          </article>
        `)
      );
    });
  }

  function renderDiscounts() {
    const root = $("#discounts");
    if (!root) return;
    root.innerHTML = "";
    discounts.forEach((d) => {
      root.appendChild(
        el(`
          <article class="deal card card--hover" style="--h:${d.hue}">
            <div class="deal__inner">
              <div class="deal__art" aria-hidden="true"></div>
              <div class="deal__info">
                <h3 class="deal__name">${escapeHtml(d.title)}</h3>
                <div class="deal__badges">
                  <span class="badge badge--mini">${escapeHtml(d.tags?.[0] ?? "TAG")}</span>
                  <span class="badge badge--mini">${escapeHtml(d.tags?.[1] ?? "TAG")}</span>
                  <span class="badge badge--accent">${escapeHtml(d.off)}</span>
                </div>
              </div>
            </div>
          </article>
        `)
      );
    });
  }

  function renderCategories() {
    const root = $("#categories");
    if (!root) return;
    root.innerHTML = "";
    categories.forEach((c) => {
      root.appendChild(
        el(`
          <article class="cat card card--hover" style="--h:${c.hue}" aria-label="${escapeHtml(c.label)}">
            <div class="cat__inner">
              <div class="cat__placeholder" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M4 7h16v12H4z" fill="none" stroke="currentColor" stroke-width="2" opacity=".9"/>
                  <path d="M8 12l2-2 3 3 3-3 2 2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" opacity=".75"/>
                </svg>
              </div>
            </div>
          </article>
        `)
      );
    });
  }

  function renderFree() {
    const root = $("#freeGames");
    if (!root) return;
    root.innerHTML = "";
    freeGames.forEach((g) => {
      root.appendChild(
        el(`
          <article class="free-card card card--hover" style="--h:${g.hue}" aria-label="${escapeHtml(g.title)}">
            <div class="free-card__art" aria-hidden="true"></div>
            <div class="free-card__body">
              <h3 class="free-card__title">${escapeHtml(g.title)}</h3>
              <div class="free-card__sub">${escapeHtml(g.sub)}</div>
            </div>
          </article>
        `)
      );
    });
  }

  function renderRankLists() {
    const root = $("#rankLists");
    if (!root) return;
    root.innerHTML = "";
    lists.forEach((col) => {
      const card = el(`
        <section class="rank card" aria-label="${escapeHtml(col.title)}">
          <div class="rank__head">
            <h3 class="rank__title">${escapeHtml(col.title)}</h3>
          </div>
          <div class="rank__list"></div>
        </section>
      `);
      const listRoot = $(".rank__list", card);
      col.items.forEach((it) => {
        listRoot.appendChild(
          el(`
            <div class="rank__row" role="button" tabindex="0" aria-label="${escapeHtml(it.title)}">
              <div class="rank__cover" style="--h:${it.hue}"></div>
              <div class="rank__meta">
                <div class="rank__name">${escapeHtml(it.title)}</div>
                <div class="rank__price">${escapeHtml(it.price)}</div>
              </div>
            </div>
          `)
        );
      });
      root.appendChild(card);
    });
  }

  function renderTrending() {
    const root = $("#trending");
    if (!root) return;
    root.innerHTML = "";
    trending.forEach((g) => {
      root.appendChild(
        el(`
          <article class="poster card card--hover" style="--h:${g.hue}" aria-label="${escapeHtml(g.title)}">
            <div class="poster__art" aria-hidden="true"></div>
            <div class="poster__body">
              <h3 class="poster__title">${escapeHtml(g.title)}</h3>
              <div class="poster__price">${escapeHtml(g.price)}</div>
            </div>
          </article>
        `)
      );
    });
  }

  function escapeHtml(s) {
    return String(s)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  // ---- CAROUSEL CONTROLS ----
  function setupCarousels() {
    $$("[data-carousel]").forEach((carousel) => {
      const track = $("[data-carousel-track]", carousel);
      const prev = $("[data-carousel-prev]", carousel);
      const next = $("[data-carousel-next]", carousel);
      if (!track || !prev || !next) return;

      const getStep = () => {
        const first = track.children[0];
        if (!first) return Math.max(240, Math.round(track.clientWidth * 0.75));
        const styles = window.getComputedStyle(track);
        const gap = parseFloat(styles.columnGap || styles.gap || "0") || 0;
        return Math.round(first.getBoundingClientRect().width + gap) * 2; // 1–2 cards
      };

      const updateButtons = () => {
        const max = track.scrollWidth - track.clientWidth - 2;
        const atStart = track.scrollLeft <= 2;
        const atEnd = track.scrollLeft >= max;
        prev.classList.toggle("is-hidden", atStart);
        next.classList.toggle("is-hidden", atEnd);
      };

      prev.addEventListener("click", () => {
        track.scrollBy({ left: -getStep(), behavior: "smooth" });
      });
      next.addEventListener("click", () => {
        track.scrollBy({ left: getStep(), behavior: "smooth" });
      });

      track.addEventListener("scroll", () => updateButtons(), { passive: true });
      window.addEventListener("resize", () => updateButtons(), { passive: true });

      // Initial
      requestAnimationFrame(updateButtons);
    });
  }

  // ---- MOBILE DRAWER ----
  function setupDrawer() {
    const sidebar = $(".sidebar");
    const backdrop = $(".backdrop");
    const openBtn = $('[data-action="toggle-sidebar"]');

    if (!sidebar || !backdrop || !openBtn) return;

    const open = () => {
      sidebar.classList.add("is-open");
      backdrop.classList.add("is-show");
      document.body.classList.add("drawer-open");
    };

    const close = () => {
      sidebar.classList.remove("is-open");
      backdrop.classList.remove("is-show");
      document.body.classList.remove("drawer-open");
    };

    openBtn.addEventListener("click", () => {
      const isOpen = sidebar.classList.contains("is-open");
      isOpen ? close() : open();
    });

    backdrop.addEventListener("click", close);

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") close();
    });

    // Close drawer when switching to desktop
    const mq = window.matchMedia("(min-width: 769px)");
    const onChange = () => {
      if (mq.matches) close();
    };
    mq.addEventListener?.("change", onChange);
    onChange();
  }

  // ---- INIT ----
  function init() {
    renderQuick();
    renderFeatured();
    renderGameCards("recommendations", recommendations);
    renderDiscounts();
    renderGameCards("newReleases", newReleases);
    renderCategories();
    renderFree();
    renderRankLists();
    renderTrending();
    renderGameCards("updates", updates, { fallbackPrice: "Цена" });

    setupCarousels();
    setupDrawer();
  }

  init();
})();