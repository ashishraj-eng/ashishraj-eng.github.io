(() => {
  const data = window.CAREER_DATA;
  if (!data) return;

  const state = {
    activeTheme: "all",
    activeRoleId: null
  };

  const el = (id) => document.getElementById(id);
  const esc = (str) =>
    String(str ?? "").replace(/[&<>"']/g, (m) => (
      { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]
    ));

  const themeLabelMap = new Map(data.themes.map((t) => [t.id, t.label]));
  const repoMap = new Map(data.repositories.map((r) => [r.name, r]));

  // ---------------- Theme (Light / Dark) ----------------
  function initTheme() {
    const saved = localStorage.getItem("portfolio-theme");
    const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    const initial = saved || (prefersDark ? "dark" : "light");
    document.documentElement.setAttribute("data-theme", initial);

    el("theme-toggle").addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("portfolio-theme", next);
    });
  }

  // ---------------- Draft Banner ----------------
  function initBanner() {
    const banner = el("template-banner");
    if (!data.showTemplateBanner) return;
    banner.hidden = false;
    el("dismiss-banner").addEventListener("click", () => {
      banner.hidden = true;
    });
  }

  // ---------------- Profile & Hero ----------------
  function renderProfile() {
    const p = data.profile;
    document.title = `${p.name} — ${p.title} | Career Flow`;
    el("brand-initials").textContent = p.initials || "PF";
    el("brand-name").textContent = p.name;
    el("hero-tagline").textContent = p.tagline;
    el("hero-name").textContent = p.name;
    el("hero-role").textContent = p.title;
    el("hero-summary").textContent = p.summary;

    el("hero-meta").innerHTML = `
      <span class="meta-pill"><span class="status-dot" aria-hidden="true"></span>${esc(p.availability)}</span>
      <span class="meta-pill">${esc(p.location)}</span>
      <span class="meta-pill"><code>${esc(p.handle)}</code></span>
    `;

    el("cta-github").href = p.links.github;
    el("cta-linkedin").href = p.links.linkedin;
    el("cta-email").href = p.links.email;
    el("pow-profile-link").href = p.links.github;
    el("footer-email").href = p.links.email;
    el("footer-github").href = p.links.github;
    el("footer-copy").textContent = `© ${new Date().getFullYear()} ${p.name} · Built for fast recruiter review`;

    const resumeBtn = el("resume-action-btn");
    resumeBtn.addEventListener("click", () => {
      if (p.resumePdfUrl) {
        window.open(p.resumePdfUrl, "_blank", "noopener");
      } else {
        window.print();
      }
    });

    el("metrics-grid").innerHTML = data.metrics
      .map(
        (m) => `
        <div class="metric-card">
          <div class="metric-value">${esc(m.value)}</div>
          <div class="metric-label">${esc(m.label)}</div>
          ${m.hint ? `<div class="metric-hint">${esc(m.hint)}</div>` : ""}
        </div>`
      )
      .join("");
  }

  // ---------------- Horizontal Career Flow Map ----------------
  function renderFlowMap() {
    // Chronological left → right (earliest first)
    const chrono = [...data.experience].reverse();
    const arrowSvg = `
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M5 12h14"></path>
        <path d="m12 5 7 7-7 7"></path>
      </svg>`;

    el("flow-map").innerHTML = chrono
      .map((item, idx) => {
        const isActive = state.activeRoleId === item.id;
        return `
          <button type="button" class="flow-node ${isActive ? "is-active" : ""}" data-role-id="${esc(item.id)}" role="listitem">
            <div class="flow-node__years">${esc(item.start)} → ${esc(item.end)}</div>
            <div class="flow-node__org">${esc(item.organization)}</div>
            <div class="flow-node__role">${esc(item.role)}</div>
            <span class="flow-node__duration">${esc(item.durationLabel)}</span>
          </button>
          ${idx < chrono.length - 1 ? `<div class="flow-connector" aria-hidden="true">${arrowSvg}</div>` : ""}
        `;
      })
      .join("");

    el("flow-map").querySelectorAll(".flow-node").forEach((btn) => {
      btn.addEventListener("click", () => {
        const roleId = btn.dataset.roleId;
        state.activeRoleId = roleId;
        renderFlowMap();
        const card = document.getElementById(`role-card-${roleId}`);
        if (card) {
          card.scrollIntoView({ behavior: "smooth", block: "center" });
          card.classList.add("is-highlighted");
          setTimeout(() => card.classList.remove("is-highlighted"), 1600);
        }
      });
    });
  }

  // ---------------- Theme Filters ----------------
  function renderFilters() {
    const chips = [
      { id: "all", label: "All Contributions" },
      ...data.themes
    ];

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
      chip.addEventListener("click", () => {
        setThemeFilter(chip.dataset.themeId);
      });
    });

    const clearBtn = el("clear-filters");
    clearBtn.hidden = state.activeTheme === "all";
  }

  function setThemeFilter(themeId) {
    state.activeTheme = themeId;
    renderFilters();
    renderTimeline();
  }

  // ---------------- Detailed Timeline ----------------
  function renderTimeline() {
    const active = state.activeTheme;
    const matches = data.experience.filter(
      (item) => active === "all" || item.themes.includes(active)
    );

    const status = el("filter-status");
    if (active === "all") {
      status.textContent = `Showing all ${data.experience.length} organizations in reverse-chronological order.`;
    } else {
      const label = themeLabelMap.get(active) || active;
      status.textContent = `Highlighting ${matches.length} of ${data.experience.length} organizations where you contributed to “${label}”.`;
    }

    el("timeline").innerHTML = data.experience
      .map((item) => {
        const isMatch = active === "all" || item.themes.includes(active);
        const progressionHtml =
          item.progression && item.progression.length > 1
            ? `<div class="progression-strip">
                ${item.progression
                  .map(
                    (p) => `<span class="progression-badge">${esc(p.role)} · ${esc(p.period)}</span>`
                  )
                  .join("")}
               </div>`
            : "";

        return `
          <article
            id="role-card-${esc(item.id)}"
            class="timeline-item ${isMatch ? "" : "is-dimmed"}"
          >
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

            ${item.scope ? `<div class="role-scope">Scope: ${esc(item.scope)}</div>` : ""}
            ${progressionHtml}

            <p class="role-headline">${esc(item.headline)}</p>
            <ul class="role-highlights">
              ${item.highlights.map((h) => `<li>${esc(h)}</li>`).join("")}
            </ul>

            <div class="role-footer">
              <div class="tag-row">
                ${item.themes
                  .map((tid) => `<span class="tag tag-theme">${esc(themeLabelMap.get(tid) || tid)}</span>`)
                  .join("")}
              </div>
              <button type="button" class="btn btn-secondary btn-sm open-drawer-btn" data-role-id="${esc(item.id)}">
                Read Full Story →
              </button>
            </div>
          </article>`;
      })
      .join("");

    el("timeline").querySelectorAll(".open-drawer-btn").forEach((btn) => {
      btn.addEventListener("click", () => openDrawer(btn.dataset.roleId));
    });
  }

  // ---------------- Cross-Org Matrix ----------------
  function renderMatrix() {
    const chrono = [...data.experience].reverse();
    const strengthNames = ["None", "Contributed", "Owner", "Lead"];

    const thead = `
      <thead>
        <tr>
          <th>Capability / Theme</th>
          ${chrono
            .map(
              (org) =>
                `<th>${esc(org.shortName || org.organization)}<br><small style="font-weight:400;color:var(--text-muted)">${esc(org.start)}–${esc(org.end)}</small></th>`
            )
            .join("")}
        </tr>
      </thead>`;

    const tbody = `
      <tbody>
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
                      class="matrix-cell-btn"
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

    el("matrix-table").innerHTML = thead + tbody;

    el("matrix-table").querySelectorAll(".matrix-cell-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const { themeId, roleId } = btn.dataset;
        setThemeFilter(themeId);
        const card = document.getElementById(`role-card-${roleId}`);
        if (card) {
          card.scrollIntoView({ behavior: "smooth", block: "center" });
          card.classList.add("is-highlighted");
          setTimeout(() => card.classList.remove("is-highlighted"), 1600);
        }
      });
    });
  }

  // ---------------- Proof of Work Repositories ----------------
  function renderRepos() {
    el("repo-grid").innerHTML = data.repositories
      .map(
        (repo) => `
        <article class="repo-card ${repo.featured ? "is-featured" : ""}">
          <div class="repo-top">
            <span class="repo-category">${esc(repo.category)}</span>
            <span class="repo-lang">${esc(repo.language)}</span>
          </div>
          <h3 class="repo-title">
            <a href="${esc(repo.url)}" target="_blank" rel="noreferrer">${esc(repo.name)}</a>
          </h3>
          <p class="repo-desc">${esc(repo.description)}</p>
          <div class="repo-bottom">
            <div class="tag-row">
              ${repo.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}
            </div>
            <a href="${esc(repo.url)}" target="_blank" rel="noreferrer" class="btn btn-ghost btn-sm">
              View Repo ↗
            </a>
          </div>
        </article>`
      )
      .join("");
  }

  // ---------------- Skills ----------------
  function renderSkills() {
    const grid = el("skills-grid");
    if (!grid || !data.skills) return;
    grid.innerHTML = data.skills
      .map(
        (group) => `
        <div class="skill-card">
          <h3>${esc(group.category)}</h3>
          <div class="tag-row">
            ${group.items.map((item) => `<span class="tag">${esc(item)}</span>`).join("")}
          </div>
        </div>`
      )
      .join("");
  }

  // ---------------- Credentials & Next Chapter ----------------
  function renderFooterSections() {
    el("credentials-list").innerHTML = data.credentials
      .map(
        (c) => `
        <li>
          <div class="cred-title">${esc(c.title)}</div>
          <div class="cred-meta">${esc(c.issuer)} · ${esc(c.period)}</div>
        </li>`
      )
      .join("");

    el("next-heading").textContent = data.nextChapter.heading;
    el("next-description").textContent = data.nextChapter.description;
    el("next-preferences").innerHTML = data.nextChapter.preferences
      .map((p) => `<li>${esc(p)}</li>`)
      .join("");
  }

  // ---------------- Role Detail Slide-Over Drawer ----------------
  function openDrawer(roleId) {
    const idx = data.experience.findIndex((r) => r.id === roleId);
    if (idx === -1) return;

    const item = data.experience[idx];
    state.activeRoleId = roleId;
    renderFlowMap();

    el("drawer-org").textContent = `${item.organization}${item.industry ? ` · ${item.industry}` : ""}`;
    el("drawer-title").textContent = item.role;
    el("drawer-meta").textContent = `${item.start} – ${item.end} (${item.durationLabel}) · ${item.location}`;

    const relatedHtml =
      item.relatedRepos && item.relatedRepos.length
        ? `<div class="story-block">
            <h4>Related Proof of Work</h4>
            <div class="tag-row">
              ${item.relatedRepos
                .map((name) => {
                  const r = repoMap.get(name);
                  return r
                    ? `<a href="${esc(r.url)}" target="_blank" rel="noreferrer" class="tag tag-theme">${esc(r.name)} ↗</a>`
                    : `<span class="tag">${esc(name)}</span>`;
                })
                .join("")}
            </div>
          </div>`
        : "";

    el("drawer-body").innerHTML = `
      <div class="story-block">
        <h4>Context</h4>
        <p>${esc(item.story.context)}</p>
      </div>
      <div class="story-block">
        <h4>What I Drove</h4>
        <ul>${item.story.actions.map((a) => `<li>${esc(a)}</li>`).join("")}</ul>
      </div>
      <div class="story-block">
        <h4>Measurable Impact</h4>
        <ul>${item.story.impact.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>
      </div>
      <div class="story-block">
        <h4>Technologies &amp; Tools</h4>
        <div class="tag-row">
          ${item.stack.map((s) => `<span class="tag">${esc(s)}</span>`).join("")}
        </div>
      </div>
      ${relatedHtml}
    `;

    const prevBtn = el("drawer-prev");
    const nextBtn = el("drawer-next");
    prevBtn.disabled = idx >= data.experience.length - 1;
    nextBtn.disabled = idx <= 0;
    prevBtn.onclick = () => openDrawer(data.experience[idx + 1].id);
    nextBtn.onclick = () => openDrawer(data.experience[idx - 1].id);

    el("drawer-backdrop").hidden = false;
    el("role-drawer").hidden = false;
    document.body.style.overflow = "hidden";
    el("drawer-close").focus();
  }

  function closeDrawer() {
    el("drawer-backdrop").hidden = true;
    el("role-drawer").hidden = true;
    document.body.style.overflow = "";
  }

  function initDrawerEvents() {
    el("drawer-close").addEventListener("click", closeDrawer);
    el("drawer-backdrop").addEventListener("click", closeDrawer);
    el("clear-filters").addEventListener("click", () => setThemeFilter("all"));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !el("role-drawer").hidden) {
        closeDrawer();
      }
    });
  }

  // ---------------- Boot ----------------
  initTheme();
  initBanner();
  renderProfile();
  renderFlowMap();
  renderFilters();
  renderTimeline();
  renderMatrix();
  renderRepos();
  renderSkills();
  renderFooterSections();
  initDrawerEvents();
})();
