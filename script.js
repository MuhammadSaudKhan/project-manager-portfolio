(function () {
  const grid = document.getElementById("grid");
  const chipsEl = document.getElementById("chips");
  const studioListEl = document.getElementById("studioList");

  const studioById = Object.fromEntries(STUDIOS.map((s) => [s.id, s]));

  const externalIcon = `<svg viewBox="0 0 24 24" fill="none"><path d="M7 17L17 7M9 7h8v8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

  function cardHTML(app, index) {
    const studio = studioById[app.studio];
    const tileInner = app.verified && app.art
      ? `<img src="${app.art}" alt="" loading="lazy" />`
      : ICONS[app.icon] || "";

    const stats = app.verified
      ? `<span class="card-stats">${app.rating ? `★ ${app.rating}` : ""} ${app.installs || ""}</span>`
      : "";

    return `
      <a class="card" href="${app.link}" target="_blank" rel="noopener noreferrer"
         style="animation-delay:${Math.min(index * 35, 400)}ms"
         data-category="${app.category}">
        <div class="card-top">
          <div class="tile">${tileInner}</div>
          <span class="verified-dot ${app.verified ? "" : "unverified"}" title="${app.verified ? "Live data verified from Google Play" : "Live on Google Play"}"></span>
        </div>
        <div>
          <h3 class="card-name">${app.name}</h3>
          <p class="card-blurb">${app.blurb}</p>
        </div>
        <div class="card-meta">
          <span class="card-studio">${studio.name}</span>
          ${stats}
        </div>
      </a>
    `;
  }

  function render(filter) {
    const items = filter === "all" ? APPS : APPS.filter((a) => a.category === filter);
    grid.innerHTML = items.map((app, i) => cardHTML(app, i)).join("");
  }

  function renderChips() {
    chipsEl.innerHTML = CATEGORIES.map(
      (c) => `<button class="chip${c.id === "all" ? " active" : ""}" data-filter="${c.id}" role="tab">${c.label}</button>`
    ).join("");

    chipsEl.querySelectorAll(".chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        chipsEl.querySelectorAll(".chip").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        render(btn.dataset.filter);
      });
    });
  }

  function renderStudios() {
    studioListEl.innerHTML = STUDIOS.map((s) => {
      const count = APPS.filter((a) => a.studio === s.id).length;
      return `
        <div class="studio-card">
          <a href="${s.devUrl}" target="_blank" rel="noopener noreferrer">
            <p class="studio-name">${s.name}</p>
            <p class="studio-count">${count} app${count === 1 ? "" : "s"} managed</p>
            <p class="studio-id">dev · ${s.devId}</p>
          </a>
        </div>
      `;
    }).join("");
  }

  function countUp() {
    const nums = document.querySelectorAll(".stat-num");
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    nums.forEach((el) => {
      const target = parseInt(el.dataset.count, 10);
      if (prefersReduced) {
        el.textContent = target;
        return;
      }
      let current = 0;
      const duration = 900;
      const start = performance.now();
      function tick(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        current = Math.round(eased * target);
        el.textContent = current;
        if (progress < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
  }

  renderChips();
  render("all");
  renderStudios();

  const statRow = document.getElementById("statRow");
  const observer = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting) {
        countUp();
        observer.disconnect();
      }
    },
    { threshold: 0.4 }
  );
  observer.observe(statRow);
})();
