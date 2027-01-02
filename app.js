(() => {
  const data = window.CAREER_DATA;
  if (!data) return;

  const state = {
    activeTheme: "all",
    activeRoleId: null,
    activeView: "timeline",   // "timeline" | "impact"
    matrixMode: "tech",       // "tech" | "theme"
    activeArch: "medallion",  // "medallion" | "terraform" | "conceptual"
    activeSnippet: "dbt",
    cmdkIndex: 0
  };

  const el = (id) => document.getElementById(id);
  const esc = (str) =>
    String(str ?? "").replace(/[&<>"']/g, (m) => (
      { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]
    ));

  const themeLabelMap = new Map(data.themes.map((t) => [t.id, t.label]));

  const ICONS = {
    code: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>`,
    cpu: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="2"></rect><rect x="9" y="9" width="6" height="6"></rect><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"></path></svg>`,
    layers: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>`,
    cloud: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"></path></svg>`,
    workflow: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="8" height="8" x="3" y="3" rx="2"></rect><path d="M7 11v4a2 2 0 0 0 2 2h4"></path><rect width="8" height="8" x="13" y="13" rx="2"></rect></svg>`,
    "git-merge": `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="18" r="3"></circle><circle cx="6" cy="6" r="3"></circle><path d="M6 21V9a9 9 0 0 0 9 9"></path></svg>`,
    terminal: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="4 17 10 11 4 5"></polyline><line x1="12" x2="20" y1="19" y2="19"></line></svg>`
  };

  let toastTimer = null;
  let lastFocusedEl = null;

  function storageGet(key) {
    try { return localStorage.getItem(key); } catch (e) { return null; }
  }
  function storageSet(key, val) {
    try { localStorage.setItem(key, val); } catch (e) {}
  }

  function showToast(msg) {
    const t = el("toast");
    t.textContent = msg;
    t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { t.hidden = true; }, 2400);
  }

  function openResume() {
    if (data.profile.resumePdfUrl) {
      window.open(data.profile.resumePdfUrl, "_blank", "noopener,noreferrer");
    } else {
      window.print();
    }
  }

  function copyEmail() {
    const email = data.profile.links.email.replace(/^mailto:/i, "");
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(
        () => showToast(`Copied ${email}`),
        () => showToast(email)
      );
    } else {
      showToast(email);
    }
  }

  // ---------------- Theme ----------------
  function initTheme() {
    const saved = storageGet("portfolio-theme");
    applyTheme(saved === "light" || saved === "dark" ? saved : "dark");
    el("theme-toggle").addEventListener("click", () => {
      const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
      storageSet("portfolio-theme", next);
      showToast(next === "dark" ? "Dark mode" : "Light mode");
    });
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "dark" ? "#07080d" : "#f8f9fc");
  }

  // ---------------- Scroll Progress & Reveals ----------------
  function initScrollEffects() {
    const bar = el("scroll-progress");
    window.addEventListener("scroll", () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      bar.style.width = max > 0 ? `${(doc.scrollTop / max) * 100}%` : "0%";
    }, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: "0px 0px -24px 0px" }
    );
    document.querySelectorAll(".reveal").forEach((n) => observer.observe(n));
  }

  // ---------------- Cursor Spotlight ----------------
  function initSpotlights() {
    document.addEventListener("pointermove", (e) => {
      const card = e.target.closest(".spotlight-card, .project-card, .impact-tile, .metric-card");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    }, { passive: true });
  }

  // ---------------- Profile & Hero ----------------
  function renderProfile() {
    const p = data.profile;
    document.title = `${p.name} — ${p.title} | Dubai & Remote Global`;
    el("brand-initials").textContent = p.initials;
    el("brand-name").textContent = p.name;
    el("hero-availability").textContent = p.availability;
    el("hero-identity").textContent = `${p.name} · ${p.title}`;
    el("hero-exp").textContent = p.experienceLabel;
    el("hero-location").textContent = `Based in ${p.location}`;
    el("hero-summary").textContent = p.summary;

    el("hero-stack-strip").innerHTML = p.coreStack
      .map((item) => `<span class="stack-chip" role="listitem">${esc(item)}</span>`)
      .join("");

    el("resume-action-btn").addEventListener("click", openResume);
    el("hero-resume-btn").addEventListener("click", openResume);
    el("footer-resume-btn").addEventListener("click", openResume);
    el("footer-copy-email").addEventListener("click", copyEmail);

    el("pow-profile-link").href = `${p.links.github}/Data-Engineering`;
    el("footer-email").href = p.links.email;
    el("footer-linkedin").href = p.links.linkedin;
    el("footer-github").href = p.links.github;
    el("footer-copy").textContent = `© 2027 ${p.name} · Senior Data Engineer`;

    el("metrics-grid").innerHTML = data.metrics
      .map(
        (m) => `
        <div class="metric-card spotlight-card reveal">
          <div class="metric-value">${esc(m.value)}</div>
          <div>
            <div class="metric-label">${esc(m.label)}</div>
            ${m.hint ? `<div class="metric-hint">${esc(m.hint)}</div>` : ""}
          </div>
        </div>`
      )
      .join("");
  }

  // ---------------- Career DAG ----------------
  function renderFlowMap() {
    const chrono = [...data.experience].reverse();
    el("flow-map").innerHTML = chrono
      .map((item, idx) => {
        const isActive = state.activeRoleId === item.id;
        const themeMatch = state.activeTheme === "all" || item.themes.includes(state.activeTheme);
        const techHtml = (item.dagStack || [])
          .map((t) => `<span class="dag-tech-pill">${esc(t)}</span>`)
          .join("");
        return `
          <button
            type="button"
            class="flow-node spotlight-card ${isActive ? "is-active" : ""} ${themeMatch ? "" : "is-dimmed"}"
            data-role-id="${esc(item.id)}"
            role="listitem"
          >
            <div class="flow-node__head">
              <span class="flow-node__years">${esc(item.start)} → ${esc(item.end)}</span>
              <span class="flow-node__duration">${esc(item.durationLabel)}</span>
            </div>
            <div class="flow-node__org">${esc(item.organization)}</div>
            <div class="flow-node__role">${esc(item.role)}</div>
            <div class="dag-tech-row">${techHtml}</div>
          </button>
          ${idx < chrono.length - 1 ? `<div class="flow-connector" aria-hidden="true"></div>` : ""}
        `;
      })
      .join("");

    el("flow-map").querySelectorAll(".flow-node").forEach((btn) => {
      btn.addEventListener("click", () => focusRoleCard(btn.dataset.roleId));
    });
  }

  function focusRoleCard(roleId) {
    state.activeRoleId = roleId;
    if (state.activeView !== "timeline") setView("timeline");
    renderFlowMap();
    const card = document.getElementById(`role-card-${roleId}`);
    if (card) {
      card.scrollIntoView({ behavior: "smooth", block: "center" });
      card.classList.add("is-highlighted");
      setTimeout(() => card.classList.remove("is-highlighted"), 1600);
    }
  }

  // ---------------- View Switcher ----------------
  function initViewSwitcher() {
    el("view-timeline-btn").addEventListener("click", () => setView("timeline"));
    el("view-impact-btn").addEventListener("click", () => setView("impact"));
  }

  function setView(view) {
    state.activeView = view;
    const isTimeline = view === "timeline";
    el("view-timeline-btn").classList.toggle("is-active", isTimeline);
    el("view-timeline-btn").setAttribute("aria-selected", String(isTimeline));
    el("view-impact-btn").classList.toggle("is-active", !isTimeline);
    el("view-impact-btn").setAttribute("aria-selected", String(!isTimeline));
    el("timeline").hidden = !isTimeline;
    el("impact-bento").hidden = isTimeline;
    el("clear-filters").hidden = state.activeTheme === "all";
    renderStatus();
  }

  // ---------------- Filters & Status ----------------
  function renderFilters() {
    const chips = [{ id: "all", label: "All Contributions" }, ...data.themes];
    el("filter-bar").innerHTML = chips
      .map(
        (c) => `
        <button
          type="button"
          class="filter-chip ${state.activeTheme === c.id ? "is-active" : ""}"
          data-theme-id="${esc(c.id)}"
          aria-pressed="${state.activeTheme === c.id}"
        >${esc(c.label)}</button>`
      )
      .join("");

    el("filter-bar").querySelectorAll(".filter-chip").forEach((chip) => {
      chip.addEventListener("click", () => setThemeFilter(chip.dataset.themeId));
    });
    el("clear-filters").hidden = state.activeTheme === "all";
  }

  function setThemeFilter(themeId) {
    state.activeTheme = themeId;
    renderFilters();
    renderFlowMap();
    renderTimeline();
    renderImpactWins();
    renderStatus();
  }

  function renderStatus() {
    const active = state.activeTheme;
    const status = el("filter-status");
    const label = themeLabelMap.get(active) || active;
    if (state.activeView === "impact") {
      const wins = data.impactWins || [];
      const count = active === "all" ? wins.length : wins.filter((w) => w.themes.includes(active)).length;
      status.textContent = active === "all"
        ? `SHOWING ALL ${wins.length} VERIFIED IMPACT WINS`
        : `FILTER: ${label.toUpperCase()} · ${count} / ${wins.length} MATCHING WINS`;
      return;
    }

    if (active === "all") {
      status.textContent = `SHOWING ${data.experience.length} / ${data.experience.length} ORGANIZATIONS · REVERSE CHRONOLOGICAL`;
      return;
    }

    let totalBullets = 0;
    let matchedOrgs = 0;
    data.experience.forEach((item) => {
      const hits = item.highlights.filter((h) => h.themes.includes(active)).length;
      if (hits > 0) matchedOrgs++;
      totalBullets += hits;
    });
    status.textContent = `FILTER: ${label.toUpperCase()} · ${totalBullets} HIGHLIGHTS ACROSS ${matchedOrgs} / ${data.experience.length} ORGS`;
  }

  // ---------------- Timeline ----------------
  function renderTimeline() {
    const active = state.activeTheme;
    el("timeline").innerHTML = data.experience
      .map((item) => {
        const bullets = item.highlights;
        const matching = active === "all" ? bullets : bullets.filter((b) => b.themes.includes(active));
        const isMatch = active === "all" || matching.length > 0;
        const tenureBadges = (item.keyTenure || [])
          .map((k) => `<span class="tenure-pill">${esc(k)}</span>`)
          .join("");

        const matchBadge = active === "all"
          ? ""
          : isMatch
          ? `<span class="match-count-pill">${matching.length} of ${bullets.length} match</span>`
          : `<span class="match-count-pill is-none">No direct highlights</span>`;

        const bulletsHtml = bullets
          .map((b) => {
            const bMatch = active === "all" || b.themes.includes(active);
            const cls = active === "all" ? "" : bMatch ? "is-bullet-match" : "is-bullet-dim";
            return `<li class="${cls}">${esc(b.text)}</li>`;
          })
          .join("");

        return `
          <article id="role-card-${esc(item.id)}" class="timeline-item spotlight-card ${isMatch ? "" : "is-dimmed"}">
            <div class="role-top">
              <div>
                <p class="role-org">${esc(item.organization)}${item.industry ? ` · ${esc(item.industry)}` : ""}</p>
                <h3 class="role-title">${esc(item.role)}</h3>
              </div>
              <div class="role-meta-right">
                <div class="role-dates">${esc(item.start)} – ${esc(item.end)}</div>
                <div>${esc(item.durationLabel)} · ${esc(item.location)}</div>
              </div>
            </div>

            <div class="role-meta-row">
              ${tenureBadges}
              ${matchBadge}
            </div>

            <p class="role-headline">${esc(item.headline)}</p>
            <ul class="role-highlights">${bulletsHtml}</ul>

            <div class="role-footer">
              <div class="tag-row">
                ${(item.stack || []).slice(0, 8).map((s) => `<span class="tag">${esc(s)}</span>`).join("")}
                ${item.stack && item.stack.length > 8 ? `<span class="tag tag-more">+${item.stack.length - 8} more</span>` : ""}
              </div>
              <button type="button" class="btn btn-secondary btn-sm open-drawer-btn" data-role-id="${esc(item.id)}">
                Architecture &amp; Story →
              </button>
            </div>
          </article>`;
      })
      .join("");

    el("timeline").querySelectorAll(".open-drawer-btn").forEach((btn) => {
      btn.addEventListener("click", () => openDrawer(btn.dataset.roleId));
    });
  }

  // ---------------- Impact Wins Bento ----------------
  function renderImpactWins() {
    const active = state.activeTheme;
    el("impact-bento").innerHTML = data.impactWins
      .map((w) => {
        const isMatch = active === "all" || w.themes.includes(active);
        return `
        <button type="button" class="impact-tile spotlight-card ${isMatch ? "" : "is-dimmed"}" data-role-id="${esc(w.roleId)}">
          <div>
            <div class="impact-tile__num">${esc(w.metric)}</div>
            <div class="impact-tile__label">${esc(w.label)}</div>
            <div class="impact-tile__detail">${esc(w.detail)}</div>
          </div>
          <div class="impact-tile__org">${esc(w.org)} · Open Story →</div>
        </button>`;
      })
      .join("");

    el("impact-bento").querySelectorAll(".impact-tile").forEach((btn) => {
      btn.addEventListener("click", () => openDrawer(btn.dataset.roleId));
    });
  }

  // ---------------- Contribution Matrix (Tech & Capabilities) ----------------
  function initMatrixToggle() {
    el("matrix-tech-btn").addEventListener("click", () => {
      state.matrixMode = "tech";
      el("matrix-tech-btn").classList.add("is-active");
      el("matrix-tech-btn").setAttribute("aria-selected", "true");
      el("matrix-theme-btn").classList.remove("is-active");
      el("matrix-theme-btn").setAttribute("aria-selected", "false");
      renderMatrix();
    });
    el("matrix-theme-btn").addEventListener("click", () => {
      state.matrixMode = "theme";
      el("matrix-theme-btn").classList.add("is-active");
      el("matrix-theme-btn").setAttribute("aria-selected", "true");
      el("matrix-tech-btn").classList.remove("is-active");
      el("matrix-tech-btn").setAttribute("aria-selected", "false");
      renderMatrix();
    });
  }

  function renderMatrix() {
    const chrono = [...data.experience].reverse();
    const strengthNames = ["—", "Exposure", "Secondary", "Primary"];

    const thead = `
      <thead>
        <tr>
          <th>${state.matrixMode === "tech" ? "Technology / Platform" : "Engineering Capability"}</th>
          ${chrono
            .map(
              (org) =>
                `<th>${esc(org.shortName)}<br><small class="th-dates">${esc(org.start)}–${esc(org.end)}</small></th>`
            )
            .join("")}
        </tr>
      </thead>`;

    let tbody = "";
    if (state.matrixMode === "tech") {
      tbody = `<tbody>
        ${data.techMatrix.rows
          .map(
            (row) => `
          <tr>
            <td>
              <span class="matrix-tech-name">${esc(row.name)}</span>
              <span class="matrix-tech-cat">${esc(row.category)}</span>
            </td>
            ${chrono
              .map((org) => {
                const lvl = row.levels[org.id] || 0;
                return `
                <td>
                  <button
                    type="button"
                    class="matrix-cell-btn lvl-cell-${lvl}"
                    data-role-id="${esc(org.id)}"
                    title="${esc(row.name)} at ${esc(org.organization)}: ${strengthNames[lvl]}"
                  >
                    <span class="strength-bars s-${lvl}" aria-hidden="true"><i></i><i></i><i></i></span>
                    <span>${strengthNames[lvl]}</span>
                  </button>
                </td>`;
              })
              .join("")}
          </tr>`
          )
          .join("")}
      </tbody>`;
    } else {
      tbody = `<tbody>
        ${data.themes
          .map(
            (theme) => `
          <tr>
            <td>${esc(theme.label)}</td>
            ${chrono
              .map((org) => {
                const lvl = (org.themeStrength && org.themeStrength[theme.id]) || 0;
                return `
                <td>
                  <button
                    type="button"
                    class="matrix-cell-btn lvl-cell-${lvl}"
                    data-theme-id="${esc(theme.id)}"
                    data-role-id="${esc(org.id)}"
                    title="${esc(theme.label)} at ${esc(org.organization)}: ${strengthNames[lvl]}"
                  >
                    <span class="strength-bars s-${lvl}" aria-hidden="true"><i></i><i></i><i></i></span>
                    <span>${strengthNames[lvl]}</span>
                  </button>
                </td>`;
              })
              .join("")}
          </tr>`
          )
          .join("")}
      </tbody>`;
    }

    el("matrix-table").innerHTML = thead + tbody;
    el("matrix-table").querySelectorAll(".matrix-cell-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const { themeId, roleId } = btn.dataset;
        if (themeId) setThemeFilter(themeId);
        focusRoleCard(roleId);
      });
    });
  }

  // ---------------- Dedicated Architecture Diagrams ----------------
  const ARCH_DEFS = {
    medallion: {
      badge: "Implemented · Flagship Repository",
      badgeClass: "is-implemented",
      title: "Marketing Attribution Medallion Pipeline (DuckDB + dbt + Dagster)",
      desc: "Actual architecture implemented in projects/marketing_attribution/ with edge SHA-256 PII hashing, dead-letter isolation, blocking 3-sigma/freshness quality gates, incremental + SCD2 modeling, and CI idempotency tests.",
      url: "https://github.com/ashishraj-eng/Data-Engineering/tree/main/projects/marketing_attribution",
      svg: `
        <svg class="arch-svg" viewBox="0 0 980 210" role="img" aria-label="Medallion ELT pipeline diagram">
          <path class="arch-line" d="M165 80 H210 M375 80 H420 M585 80 H630 M795 80 H825" />
          <path class="arch-line-branch" d="M292 120 V158 H330" />
          <path class="arch-line-branch" d="M502 120 V158 H540" />
          <g transform="translate(15,40)"><rect class="an" width="150" height="80" rx="14"/><text x="75" y="28" class="ak">SOURCES</text><text x="75" y="48" class="at">Ad Spend · Web</text><text x="75" y="64" class="as">CRM Leads</text></g>
          <g transform="translate(210,40)"><rect class="an an-accent" width="165" height="80" rx="14"/><text x="82" y="28" class="ak">EDGE INGEST</text><text x="82" y="48" class="at">Validate · SHA-256</text><text x="82" y="64" class="as">Zero Raw PII</text></g>
          <g transform="translate(330,140)"><rect class="an an-warn" width="145" height="44" rx="10"/><text x="72" y="27" class="as">Dead-Letter JSONL</text></g>
          <g transform="translate(420,40)"><rect class="an" width="165" height="80" rx="14"/><text x="82" y="28" class="ak">QUALITY GATE</text><text x="82" y="48" class="at">Dagster Blocking</text><text x="82" y="64" class="as">3-Sigma · Freshness</text></g>
          <g transform="translate(540,140)"><rect class="an an-warn" width="150" height="44" rx="10"/><text x="75" y="27" class="as">Alert &amp; On-Call Runbook</text></g>
          <g transform="translate(630,40)"><rect class="an an-accent" width="165" height="80" rx="14"/><text x="82" y="28" class="ak">DBT 1.10+ · SILVER</text><text x="82" y="48" class="at">Incremental · SCD2</text><text x="82" y="64" class="as">Contracts &amp; Unit Tests</text></g>
          <g transform="translate(825,40)"><rect class="an" width="140" height="80" rx="14"/><text x="70" y="28" class="ak">GOLD MARTS</text><text x="70" y="48" class="at">CPL · CVR · ROAS</text><text x="70" y="64" class="as">BI Ready</text></g>
        </svg>`
    },
    terraform: {
      badge: "Implemented · Terraform IaC Module",
      badgeClass: "is-implemented",
      title: "AWS Medallion Lakehouse Reference Infrastructure (Terraform)",
      desc: "Validated Terraform module in infra/ defining encrypted medallion S3 buckets with lifecycle rules, Glue Data Catalog, a 10 GiB scan-capped Athena workgroup, and least-privilege IAM.",
      url: "https://github.com/ashishraj-eng/Data-Engineering/tree/main/infra",
      svg: `
        <svg class="arch-svg" viewBox="0 0 980 210" role="img" aria-label="AWS Terraform lakehouse architecture diagram">
          <path class="arch-line" d="M225 75 H285 M455 75 H515 M685 75 H745" />
          <path class="arch-line-branch" d="M370 115 V150 M600 115 V150" />
          <g transform="translate(35,35)"><rect class="an" width="190" height="80" rx="14"/><text x="95" y="28" class="ak">TERRAFORM IAC</text><text x="95" y="48" class="at">infra/main.tf</text><text x="95" y="64" class="as">fmt &amp; validate in CI</text></g>
          <g transform="translate(285,35)"><rect class="an an-accent" width="170" height="80" rx="14"/><text x="85" y="28" class="ak">S3 MEDALLION</text><text x="85" y="48" class="at">raw / silver / curated</text><text x="85" y="64" class="as">AES-256 · Versioned</text></g>
          <g transform="translate(515,35)"><rect class="an" width="170" height="80" rx="14"/><text x="85" y="28" class="ak">GLUE CATALOG</text><text x="85" y="48" class="at">Schema Registry</text><text x="85" y="64" class="as">&lt;proj&gt;_&lt;env&gt;_analytics</text></g>
          <g transform="translate(745,35)"><rect class="an an-accent" width="195" height="80" rx="14"/><text x="97" y="28" class="ak">ATHENA WORKGROUP</text><text x="97" y="48" class="at">10 GiB Scan Guard</text><text x="97" y="64" class="as">Encrypted Results</text></g>
          <g transform="translate(285,148)"><rect class="an an-warn" width="170" height="42" rx="10"/><text x="85" y="26" class="as">GLACIER_IR @ 90d</text></g>
          <g transform="translate(515,148)"><rect class="an an-warn" width="170" height="42" rx="10"/><text x="85" y="26" class="as">Least-Privilege IAM</text></g>
        </svg>`
    },
    conceptual: {
      badge: "Conceptual Architecture Example (Not a Specific Repo)",
      badgeClass: "is-conceptual",
      title: "Unified Batch & Streaming Lakehouse Pattern",
      desc: "Illustrative blueprint synthesizing patterns from my production and lakehouse background (Bronze/Silver/Gold, CDC + batch ingestion, Delta Lake / Iceberg exposure, orchestration, governance, and analytics serving).",
      url: "https://github.com/ashishraj-eng/Data-Engineering/tree/main/docs/case_studies",
      svg: `
        <svg class="arch-svg" viewBox="0 0 980 215" role="img" aria-label="Conceptual batch and streaming lakehouse pattern">
          <path class="arch-line" d="M185 60 H255 M185 135 H255 M425 98 H475 M675 98 H735" />
          <g transform="translate(25,28)"><rect class="an" width="160" height="62" rx="12"/><text x="80" y="24" class="ak">STREAMING</text><text x="80" y="44" class="at">Events · CDC</text></g>
          <g transform="translate(25,105)"><rect class="an" width="160" height="62" rx="12"/><text x="80" y="24" class="ak">BATCH</text><text x="80" y="44" class="at">APIs · DB Exports</text></g>
          <g transform="translate(255,48)"><rect class="an an-accent" width="170" height="98" rx="14"/><text x="85" y="28" class="ak">INGEST &amp; COMPUTE</text><text x="85" y="50" class="at">Spark / PySpark</text><text x="85" y="68" class="as">Airflow · Dagster</text><text x="85" y="84" class="as">DQ &amp; PII Controls</text></g>
          <g transform="translate(475,38)"><rect class="an an-accent" width="200" height="118" rx="14"/><text x="100" y="26" class="ak">LAKEHOUSE STORAGE</text><text x="100" y="50" class="at">Bronze → Silver → Gold</text><text x="100" y="72" class="as">Delta Lake / Parquet</text><text x="100" y="90" class="as">Iceberg (conceptual/exp.)</text><text x="100" y="106" class="as">Lineage &amp; Contracts</text></g>
          <g transform="translate(735,48)"><rect class="an" width="215" height="98" rx="14"/><text x="107" y="28" class="ak">SERVING &amp; CONSUMPTION</text><text x="107" y="50" class="at">Snowflake · Redshift · BQ</text><text x="107" y="70" class="as">BI Dashboards · ML</text><text x="107" y="86" class="as">Reverse ETL / CRM</text></g>
        </svg>`
    }
  };

  function initArchitecture() {
    document.querySelectorAll(".arch-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeArch = btn.dataset.arch;
        document.querySelectorAll(".arch-tab").forEach((t) => {
          const active = t === btn;
          t.classList.toggle("is-active", active);
          t.setAttribute("aria-selected", String(active));
        });
        renderArchitecture();
      });
    });
    renderArchitecture();

    el("case-study-grid").innerHTML = data.caseStudies
      .map(
        (cs) => `
        <a class="case-study-card spotlight-card" href="${esc(cs.url)}" target="_blank" rel="noreferrer">
          <span class="cs-num">CASE STUDY ${esc(cs.num)}</span>
          <h4>${esc(cs.title)}</h4>
          <p class="cs-theme">${esc(cs.theme)}</p>
          <span class="cs-link">Read Memo on GitHub ↗</span>
        </a>`
      )
      .join("");
  }

  function renderArchitecture() {
    const def = ARCH_DEFS[state.activeArch];
    const badge = el("arch-badge");
    badge.textContent = def.badge;
    badge.className = `arch-badge ${def.badgeClass}`;
    el("arch-title").textContent = def.title;
    el("arch-desc").textContent = def.desc;
    el("arch-link").href = def.url;
    el("arch-diagram").innerHTML = def.svg;
  }

  // ---------------- Proof of Work ----------------
  function renderProjects() {
    el("project-grid").innerHTML = data.projects
      .map(
        (p) => `
        <article class="project-card spotlight-card reveal ${p.featured ? "is-featured" : ""}">
          <div class="project-head">
            <span class="project-badge">${esc(p.badge)}</span>
            <span class="project-cat">${esc(p.category)}</span>
          </div>
          <h3 class="project-title">
            <a href="${esc(p.repoUrl)}" target="_blank" rel="noreferrer">${esc(p.title)}</a>
          </h3>

          <div class="project-details">
            <div><span class="pd-label">Problem</span><p>${esc(p.problem)}</p></div>
            <div><span class="pd-label">Architecture</span><p>${esc(p.architecture)}</p></div>
            <div>
              <span class="pd-label">Key Engineering Decisions</span>
              <ul>${p.decisions.map((d) => `<li>${esc(d)}</li>`).join("")}</ul>
            </div>
            <div><span class="pd-label">Verified Outcome</span><p>${esc(p.impact)}</p></div>
          </div>

          <div class="project-footer">
            <div class="tag-row">
              ${p.stack.map((s) => `<span class="tag">${esc(s)}</span>`).join("")}
            </div>
            <a href="${esc(p.repoUrl)}" target="_blank" rel="noreferrer" class="btn btn-secondary btn-sm">
              View Code ↗
            </a>
          </div>
        </article>`
      )
      .join("");

    el("secondary-repo-row").innerHTML = data.secondaryRepos
      .map(
        (r) => `
        <a href="${esc(r.url)}" target="_blank" rel="noreferrer" class="sec-repo-chip">
          <strong>${esc(r.name)}</strong>
          <span>${esc(r.language)} — ${esc(r.description)}</span>
        </a>`
      )
      .join("");
  }

  // ---------------- Technical Expertise (7 Categories) ----------------
  function renderSkills() {
    el("skills-grid").innerHTML = data.skillCategories
      .map(
        (cat) => `
        <div class="skill-card spotlight-card reveal">
          <div class="skill-card__head">
            <span class="skill-icon">${ICONS[cat.icon] || ICONS.code}</span>
            <h3>${esc(cat.category)}</h3>
          </div>
          <div class="tag-row">
            ${cat.items
              .map(
                (i) =>
                  `<span class="skill-pill is-${esc(i.level)}" title="${esc(i.level === "prod" ? "Production experience" : i.level === "familiar" ? "Working familiarity" : "Exposure")}">${esc(i.name)}</span>`
              )
              .join("")}
          </div>
        </div>`
      )
      .join("");
  }

  // ---------------- Before → After Impact Visuals ----------------
  function renderImpactVisuals() {
    const grid = el("impact-bars-grid");
    if (!grid || !data.impactVisuals) return;
    grid.innerHTML = data.impactVisuals
      .map(
        (v) => `
        <div class="impact-bar-item">
          <div class="impact-bar-top">
            <div>
              <strong>${esc(v.label)}</strong>
              <span class="impact-bar-org">${esc(v.org)}</span>
            </div>
            <span class="impact-bar-delta">${esc(v.delta)}</span>
          </div>
          <div class="bar-row">
            <span class="bar-lbl">Before</span>
            <div class="bar-track"><div class="bar-fill is-before" style="width:${Number(v.beforePct)}%"></div></div>
            <span class="bar-val">${esc(v.beforeLabel)}</span>
          </div>
          <div class="bar-row">
            <span class="bar-lbl">After</span>
            <div class="bar-track"><div class="bar-fill is-after" style="width:${Number(v.afterPct)}%"></div></div>
            <span class="bar-val is-after-val">${esc(v.afterLabel)}</span>
          </div>
        </div>`
      )
      .join("");
  }

  // ---------------- Interactive Code Peek Viewer ----------------
  function initCodePeek() {
    document.querySelectorAll(".code-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeSnippet = btn.dataset.snippet;
        document.querySelectorAll(".code-tab").forEach((t) => {
          const active = t === btn;
          t.classList.toggle("is-active", active);
          t.setAttribute("aria-selected", String(active));
        });
        renderCodePeek();
      });
    });

    el("copy-code-btn").addEventListener("click", () => {
      const snip = data.codeSnippets && data.codeSnippets[state.activeSnippet];
      if (!snip) return;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(snip.code).then(
          () => showToast("Snippet copied to clipboard"),
          () => showToast("Clipboard unavailable — select & copy manually")
        );
      } else {
        showToast("Clipboard unavailable — select & copy manually");
      }
    });
    renderCodePeek();
  }

  function renderCodePeek() {
    const snip = data.codeSnippets && data.codeSnippets[state.activeSnippet];
    if (!snip) return;
    el("code-peek-title").textContent = snip.title;
    el("code-peek-path").textContent = snip.path;
    el("code-peek-link").href = snip.url;
    el("code-peek-body").textContent = snip.code;
  }

  // ---------------- ?focus= Recruiter Share Links ----------------
  const FOCUS_PRESETS = {
    databricks: { theme: "warehousing", roleId: "accordion-india", label: "Databricks, PySpark & Delta Lake (2+ yrs at Accordion)" },
    spark: { theme: "warehousing", roleId: "accordion-india", label: "Apache Spark / PySpark & Lakehouse Development" },
    snowflake: { theme: "warehousing", roleId: "propertyfinder-uae", label: "Snowflake (2+ yrs), Redshift & GCP Pipelines" },
    dubai: { theme: "pipelines", roleId: "propertyfinder-uae", label: "Dubai / UAE Relocation · MENA Marketplace Experience" },
    dbt: { theme: "pipelines", roleId: "propertyfinder-uae", label: "dbt, Dagster, Airflow & Modern ELT Pipelines" },
    governance: { theme: "governance", roleId: "propertyfinder-uae", label: "Data Quality, Freshness SLAs & Governance" },
    reliability: { theme: "governance", roleId: "propertyfinder-uae", label: "Production Reliability, 3-Sigma Checks & Incident RCA" },
    cloud: { theme: "cloud", roleId: "propertyfinder-uae", label: "AWS, GCP & Cross-Cloud Migrations" },
    aws: { theme: "cloud", roleId: "propertyfinder-uae", label: "AWS (Redshift, S3, Athena, DMS, Glue, IAM)" },
    gcp: { theme: "cloud", roleId: "propertyfinder-uae", label: "GCP (BigQuery, GCS, Cloud Functions)" },
    ml: { theme: "analytics-ml", roleId: "propertyfinder-uae", label: "Analytics Engineering & ML Feature Pipelines" },
    "analytics-ml": { theme: "analytics-ml", roleId: "propertyfinder-uae", label: "Analytics Engineering & ML Feature Pipelines" },
    leadership: { theme: "leadership", roleId: "accordion-india", label: "Technical Leadership & Stakeholder Ownership" }
  };

  function clearFocusState() {
    el("focus-banner").hidden = true;
    state.activeRoleId = null;
    setThemeFilter("all");
    if (window.location && window.location.search && window.history && window.history.replaceState) {
      window.history.replaceState({}, "", window.location.pathname + (window.location.hash || ""));
    }
  }

  function initFocusParam() {
    if (!window.location || !window.location.search) return;
    const params = new URLSearchParams(window.location.search);
    const raw = (params.get("focus") || "").trim().toLowerCase();
    const preset = Object.prototype.hasOwnProperty.call(FOCUS_PRESETS, raw)
      ? FOCUS_PRESETS[raw]
      : null;
    if (!preset) return;

    state.activeRoleId = preset.roleId;
    setThemeFilter(preset.theme);
    el("focus-banner-text").textContent = `Tailored recruiter view · Focus: ${preset.label}`;
    el("focus-banner").hidden = false;
    el("focus-banner-clear").addEventListener("click", clearFocusState);
    const card = document.getElementById(`role-card-${preset.roleId}`);
    if (card && card.classList) {
      card.classList.add("is-highlighted");
    }
  }

  function copyFocusLink(presetKey) {
    const base = "https://ashishraj-eng.github.io/";
    const url = `${base}?focus=${presetKey}`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(
        () => showToast(`Copied ${url}`),
        () => showToast(url)
      );
    } else {
      showToast(url);
    }
  }

  // ---------------- Conversion & Credentials ----------------
  function renderFooterSections() {
    el("next-heading").textContent = data.nextChapter.heading;
    el("next-description").textContent = data.nextChapter.description;
    el("next-preferences").innerHTML = data.nextChapter.preferences
      .map((p) => `<span class="pref-chip">${esc(p)}</span>`)
      .join("");

    el("credentials-list").innerHTML = data.credentials
      .map(
        (c) => `
        <li>
          <div class="cred-title">${esc(c.title)}</div>
          <div class="cred-meta">${esc(c.issuer)} · ${esc(c.period)}</div>
        </li>`
      )
      .join("");
  }

  // ---------------- Role Drawer ----------------
  function trapFocus(container, e) {
    if (e.key !== "Tab" || !container || !container.querySelectorAll) return;
    const focusables = [...container.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])')];
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  function openDrawer(roleId) {
    const idx = data.experience.findIndex((r) => r.id === roleId);
    if (idx === -1) return;
    if (el("role-drawer").hidden) {
      lastFocusedEl = document.activeElement || null;
    }
    const item = data.experience[idx];
    state.activeRoleId = roleId;
    renderFlowMap();

    el("drawer-org").textContent = `${item.organization}${item.industry ? ` · ${item.industry}` : ""}`;
    el("drawer-title").textContent = item.role;
    el("drawer-meta").textContent = `${item.start} – ${item.end} (${item.durationLabel}) · ${item.location}`;

    el("drawer-body").innerHTML = `
      <div class="story-block"><h4>Context</h4><p>${esc(item.story.context)}</p></div>
      <div class="story-block"><h4>Architectural Contributions</h4><ul>${item.story.actions.map((a) => `<li>${esc(a)}</li>`).join("")}</ul></div>
      <div class="story-block"><h4>Measurable Impact</h4><ul>${item.story.impact.map((i) => `<li>${esc(i)}</li>`).join("")}</ul></div>
      <div class="story-block"><h4>Technologies</h4><div class="tag-row">${item.stack.map((s) => `<span class="tag">${esc(s)}</span>`).join("")}</div></div>
      <div class="story-block"><h4>Related Repositories</h4><div class="tag-row">${item.relatedRepos.map((n) => `<a href="https://github.com/ashishraj-eng/${encodeURIComponent(n)}" target="_blank" rel="noreferrer" class="tag tag-theme">${esc(n)} ↗</a>`).join("")}</div></div>
    `;
    el("drawer-body").scrollTop = 0;

    el("drawer-prev").disabled = idx >= data.experience.length - 1;
    el("drawer-next").disabled = idx <= 0;
    el("drawer-prev").onclick = () => openDrawer(data.experience[idx + 1].id);
    el("drawer-next").onclick = () => openDrawer(data.experience[idx - 1].id);

    el("drawer-backdrop").hidden = false;
    el("role-drawer").hidden = false;
    document.body.style.overflow = "hidden";
    el("drawer-close").focus();
  }

  function closeDrawer() {
    el("drawer-backdrop").hidden = true;
    el("role-drawer").hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
      lastFocusedEl = null;
    }
  }

  // ---------------- ⌘K Command Palette ----------------
  function buildCommands() {
    return [
      ...data.experience.map((r) => ({
        group: "Career Stories",
        label: r.organization,
        sub: r.role,
        action: () => openDrawer(r.id)
      })),
      ...data.projects.map((p) => ({
        group: "Projects",
        label: p.title,
        sub: "GitHub",
        action: () => window.open(p.repoUrl, "_blank", "noopener,noreferrer")
      })),
      {
        group: "Sections",
        label: "Architecture & Case Studies",
        sub: "#architecture",
        action: () => el("architecture").scrollIntoView({ behavior: "smooth" })
      },
      {
        group: "Sections",
        label: "Contribution Matrix (Tech × Org)",
        sub: "#impact-matrix",
        action: () => el("impact-matrix").scrollIntoView({ behavior: "smooth" })
      },
      {
        group: "Sections",
        label: "Proof of Work & Code Peek",
        sub: "#proof-of-work",
        action: () => el("proof-of-work").scrollIntoView({ behavior: "smooth" })
      },
      {
        group: "Sections",
        label: "Technical Expertise",
        sub: "#skills",
        action: () => el("skills").scrollIntoView({ behavior: "smooth" })
      },
      {
        group: "Sections",
        label: "Contact & Availability",
        sub: "#contact",
        action: () => el("contact").scrollIntoView({ behavior: "smooth" })
      },
      {
        group: "Actions",
        label: "Download Live Resume PDF",
        sub: "Google Docs",
        action: openResume
      },
      {
        group: "Actions",
        label: "Copy Email Address",
        sub: data.profile.links.email.replace(/^mailto:/i, ""),
        action: copyEmail
      },
      {
        group: "Actions",
        label: "Toggle Dark / Light Theme",
        sub: "Appearance",
        action: () => el("theme-toggle").click()
      },
      {
        group: "Share Tailored Link",
        label: "Copy link: ?focus=dubai",
        sub: "MENA / Dubai",
        action: () => copyFocusLink("dubai")
      },
      {
        group: "Share Tailored Link",
        label: "Copy link: ?focus=snowflake",
        sub: "Snowflake & GCP",
        action: () => copyFocusLink("snowflake")
      },
      {
        group: "Share Tailored Link",
        label: "Copy link: ?focus=databricks",
        sub: "Databricks & Spark",
        action: () => copyFocusLink("databricks")
      },
      ...data.themes.map((t) => ({
        group: "Filter Timeline",
        label: `Filter: ${t.label}`,
        sub: "Career",
        action: () => {
          setView("timeline");
          setThemeFilter(t.id);
          el("career-flow").scrollIntoView({ behavior: "smooth" });
        }
      }))
    ];
  }

  let allCommands = [];
  let filteredCommands = [];

  function openCmdk() {
    lastFocusedEl = document.activeElement || null;
    allCommands = buildCommands();
    el("cmdk-backdrop").hidden = false;
    document.body.style.overflow = "hidden";
    el("cmdk-input").value = "";
    state.cmdkIndex = 0;
    renderCmdkList("");
    el("cmdk-input").focus();
  }

  function closeCmdk() {
    el("cmdk-backdrop").hidden = true;
    document.body.style.overflow = "";
    el("cmdk-input").setAttribute("aria-activedescendant", "");
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
      lastFocusedEl = null;
    }
  }

  function renderCmdkList(query) {
    const q = query.trim().toLowerCase();
    filteredCommands = allCommands.filter(
      (c) => !q || c.label.toLowerCase().includes(q) || c.sub.toLowerCase().includes(q) || c.group.toLowerCase().includes(q)
    );
    if (state.cmdkIndex >= filteredCommands.length) state.cmdkIndex = 0;
    if (!filteredCommands.length) {
      el("cmdk-list").innerHTML = `<div class="cmdk-group" role="presentation">No matching commands</div>`;
      el("cmdk-input").setAttribute("aria-activedescendant", "");
      return;
    }
    let lastGroup = "";
    el("cmdk-list").innerHTML = filteredCommands
      .map((cmd, idx) => {
        const heading = cmd.group !== lastGroup ? `<div class="cmdk-group" role="presentation">${esc(cmd.group)}</div>` : "";
        lastGroup = cmd.group;
        const selected = idx === state.cmdkIndex;
        return `${heading}<button id="cmdk-opt-${idx}" type="button" class="cmdk-item ${selected ? "is-selected" : ""}" data-idx="${idx}" role="option" aria-selected="${selected}">
          <span>${esc(cmd.label)}</span>
          <span class="cmdk-item__sub">${esc(cmd.sub)}</span>
        </button>`;
      })
      .join("");
    el("cmdk-input").setAttribute("aria-activedescendant", `cmdk-opt-${state.cmdkIndex}`);
    const selectedEl = el(`cmdk-opt-${state.cmdkIndex}`);
    if (selectedEl && typeof selectedEl.scrollIntoView === "function") {
      selectedEl.scrollIntoView({ block: "nearest" });
    }
    el("cmdk-list").querySelectorAll(".cmdk-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        const c = filteredCommands[Number(btn.dataset.idx)];
        closeCmdk();
        if (c) c.action();
      });
    });
  }

  function initInteractiveControls() {
    el("drawer-close").addEventListener("click", closeDrawer);
    el("drawer-backdrop").addEventListener("click", closeDrawer);
    el("clear-filters").addEventListener("click", clearFocusState);
    el("cmdk-trigger").addEventListener("click", openCmdk);
    el("cmdk-backdrop").addEventListener("click", (e) => {
      if (e.target === el("cmdk-backdrop")) closeCmdk();
    });
    el("cmdk-input").addEventListener("input", (e) => {
      state.cmdkIndex = 0;
      renderCmdkList(e.target.value);
    });
    document.addEventListener("keydown", (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (el("cmdk-backdrop").hidden) openCmdk();
        else closeCmdk();
        return;
      }
      if (!el("cmdk-backdrop").hidden) {
        if (e.key === "Escape") closeCmdk();
        else if (e.key === "Tab") trapFocus(el("cmdk-modal"), e);
        else if (e.key === "ArrowDown") {
          e.preventDefault();
          state.cmdkIndex = (state.cmdkIndex + 1) % Math.max(1, filteredCommands.length);
          renderCmdkList(el("cmdk-input").value);
        } else if (e.key === "ArrowUp") {
          e.preventDefault();
          state.cmdkIndex = (state.cmdkIndex - 1 + filteredCommands.length) % Math.max(1, filteredCommands.length);
          renderCmdkList(el("cmdk-input").value);
        } else if (e.key === "Enter" && filteredCommands[state.cmdkIndex]) {
          e.preventDefault();
          const c = filteredCommands[state.cmdkIndex];
          closeCmdk();
          c.action();
        }
        return;
      }
      if (!el("role-drawer").hidden) {
        if (e.key === "Escape") closeDrawer();
        else if (e.key === "Tab") trapFocus(el("role-drawer"), e);
        else if (e.key === "ArrowLeft" && !el("drawer-prev").disabled) el("drawer-prev").click();
        else if (e.key === "ArrowRight" && !el("drawer-next").disabled) el("drawer-next").click();
      }
    });
  }

  // ---------------- Boot ----------------
  initTheme();
  renderProfile();
  renderFlowMap();
  initViewSwitcher();
  renderFilters();
  renderTimeline();
  renderImpactWins();
  renderImpactVisuals();
  renderStatus();
  initMatrixToggle();
  renderMatrix();
  initArchitecture();
  renderProjects();
  initCodePeek();
  renderSkills();
  renderFooterSections();
  initInteractiveControls();
  initFocusParam();
  initSpotlights();
  initScrollEffects();
})();
