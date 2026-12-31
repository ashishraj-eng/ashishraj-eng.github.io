(() => {
  const data = window.CAREER_DATA;
  if (!data) return;

  const state = {
    activeTheme: "all",
    activeRoleId: null,
    activeView: "timeline", // "timeline" | "impact"
    cmdkIndex: 0
  };

  const el = (id) => document.getElementById(id);
  const esc = (str) =>
    String(str ?? "").replace(/[&<>"']/g, (m) => (
      { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]
    ));

  const themeLabelMap = new Map(data.themes.map((t) => [t.id, t.label]));
  const repoMap = new Map(data.repositories.map((r) => [r.name, r]));

  let toastTimer = null;
  function showToast(msg) {
    const t = el("toast");
    t.textContent = msg;
    t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      t.hidden = true;
    }, 2400);
  }

  // ---------------- Theme (Default: 2027 Obsidian Dark) ----------------
  function initTheme() {
    const saved = localStorage.getItem("portfolio-theme");
    const initial = saved || "dark";
    applyTheme(initial);

    el("theme-toggle").addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      const next = current === "dark" ? "light" : "dark";
      applyTheme(next);
      localStorage.setItem("portfolio-theme", next);
      showToast(next === "dark" ? "Switched to dark mode" : "Switched to light mode");
    });
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "dark" ? "#07080d" : "#f8f9fc");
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

  // ---------------- Scroll Progress & Reveal ----------------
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
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );
    document.querySelectorAll(".reveal").forEach((node) => observer.observe(node));
  }

  // ---------------- Cursor Spotlight Cards ----------------
  function initSpotlights() {
    document.addEventListener("pointermove", (e) => {
      const card = e.target.closest(".spotlight-card, .repo-card, .impact-tile, .metric-card");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    }, { passive: true });
  }

  // ---------------- Profile & Bento Hero ----------------
  function renderProfile() {
    const p = data.profile;
    document.title = `${p.name} — ${p.title}`;
    el("brand-initials").textContent = p.initials || "AR";
    el("brand-name").textContent = p.name;
    el("hero-availability").textContent = p.availability;
    el("hero-location").textContent = p.location;
    el("hero-name").textContent = p.name;
    el("hero-role").textContent = p.title;
    el("hero-tagline").textContent = p.tagline;
    el("hero-summary").textContent = p.summary;

    el("cta-github").href = p.links.github;
    el("cta-linkedin").href = p.links.linkedin;
    el("cta-email").href = p.links.email;
    el("pow-profile-link").href = p.links.github;
    el("footer-email").href = p.links.email;
    el("footer-github").href = p.links.github;
    el("footer-copy").textContent = `© 2027 ${p.name} · Engineered for clarity & speed`;

    const plainEmail = p.links.email.replace(/^mailto:/i, "");
    el("copy-email-btn").addEventListener("click", () => copyEmail(plainEmail));

    el("resume-action-btn").addEventListener("click", () => {
      if (p.resumePdfUrl) {
        window.open(p.resumePdfUrl, "_blank", "noopener");
      } else {
        window.print();
      }
    });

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

  function copyEmail(email) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(
        () => showToast(`Copied ${email}`),
        () => showToast(email)
      );
    } else {
      showToast(email);
    }
  }

  // ---------------- Horizontal Career Flow DAG ----------------
  function renderFlowMap() {
    const chrono = [...data.experience].reverse();
    el("flow-map").innerHTML = chrono
      .map((item, idx) => {
        const isActive = state.activeRoleId === item.id;
        const themeMatch =
          state.activeTheme === "all" || item.themes.includes(state.activeTheme);
        return `
          <button type="button" class="flow-node spotlight-card ${isActive ? "is-active" : ""} ${themeMatch ? "" : "is-dimmed"}" data-role-id="${esc(item.id)}" role="listitem">
            <div class="flow-node__years">${esc(item.start)} → ${esc(item.end)}</div>
            <div class="flow-node__org">${esc(item.organization)}</div>
            <div class="flow-node__role">${esc(item.role)}</div>
            <span class="flow-node__duration">${esc(item.durationLabel)}</span>
          </button>
          ${idx < chrono.length - 1 ? `<div class="flow-connector" aria-hidden="true"></div>` : ""}
        `;
      })
      .join("");

    el("flow-map").querySelectorAll(".flow-node").forEach((btn) => {
      btn.addEventListener("click", () => {
        const roleId = btn.dataset.roleId;
        state.activeRoleId = roleId;
        if (state.activeView !== "timeline") setView("timeline");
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

  // ---------------- View Switcher (Timeline vs Impact Wins) ----------------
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
    el("filter-bar").hidden = false;
    el("filter-status").hidden = false;
    el("clear-filters").hidden = state.activeTheme === "all";
    renderStatus();
  }

  // ---------------- Theme Filters ----------------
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
      const count = active === "all"
        ? wins.length
        : wins.filter((w) => !w.themes || w.themes.includes(active)).length;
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
      const bulletHits = item.highlights.filter((h) =>
        typeof h === "string" ? item.themes.includes(active) : h.themes.includes(active)
      ).length;
      if (bulletHits > 0 || item.themes.includes(active)) matchedOrgs++;
      totalBullets += bulletHits;
    });
    status.textContent = `FILTER: ${label.toUpperCase()} · ${totalBullets} CONTRIBUTIONS ACROSS ${matchedOrgs} / ${data.experience.length} ORGS`;
  }

  // ---------------- Detailed Timeline ----------------
  function renderTimeline() {
    const active = state.activeTheme;

    el("timeline").innerHTML = data.experience
      .map((item) => {
        const bullets = item.highlights.map((h) =>
          typeof h === "string" ? { text: h, themes: item.themes } : h
        );
        const matchingBullets =
          active === "all"
            ? bullets
            : bullets.filter((b) => b.themes.includes(active));
        const isMatch = active === "all" || matchingBullets.length > 0;
        const progressionHtml =
          item.progression && item.progression.length > 1
            ? `<div class="progression-strip">
                ${item.progression
                  .map((p) => `<span class="progression-badge">${esc(p.role)} · ${esc(p.period)}</span>`)
                  .join("")}
               </div>`
            : "";

        const matchBadge =
          active !== "all" && isMatch
            ? `<span class="match-count-pill">${matchingBullets.length} of ${bullets.length} highlights match</span>`
            : active !== "all"
            ? `<span class="match-count-pill is-none">No direct highlights in this theme</span>`
            : "";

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
              ${item.scope ? `<div class="role-scope">${esc(item.scope)}</div>` : ""}
              ${matchBadge}
            </div>
            ${progressionHtml}

            <p class="role-headline">${esc(item.headline)}</p>
            <ul class="role-highlights">${bulletsHtml}</ul>

            <div class="role-footer">
              <div class="tag-row">
                ${item.themes
                  .map((tid) => `<span class="tag ${tid === active ? "tag-theme-active" : "tag-theme"}">${esc(themeLabelMap.get(tid) || tid)}</span>`)
                  .join("")}
              </div>
              <button type="button" class="btn btn-secondary btn-sm open-drawer-btn" data-role-id="${esc(item.id)}">
                Case Study →
              </button>
            </div>
          </article>`;
      })
      .join("");

    el("timeline").querySelectorAll(".open-drawer-btn").forEach((btn) => {
      btn.addEventListener("click", () => openDrawer(btn.dataset.roleId));
    });
  }

  // ---------------- 30-Second Impact Wins Bento ----------------
  function renderImpactWins() {
    const active = state.activeTheme;
    const wins = data.impactWins || [];
    el("impact-bento").innerHTML = wins
      .map((w) => {
        const isMatch = active === "all" || (w.themes && w.themes.includes(active));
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
        setView("timeline");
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

  // ---------------- Proof of Work ----------------
  function renderRepos() {
    el("repo-grid").innerHTML = data.repositories
      .map(
        (repo) => `
        <article class="repo-card spotlight-card reveal ${repo.featured ? "is-featured" : ""}">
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
        <div class="skill-card spotlight-card reveal">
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

  // ---------------- ⌘K Command Palette ----------------
  function buildCommands() {
    const email = data.profile.links.email.replace(/^mailto:/i, "");
    const cmds = [
      ...data.experience.map((r) => ({
        group: "Career Stories",
        label: r.organization,
        sub: r.role,
        action: () => openDrawer(r.id)
      })),
      ...data.themes.map((t) => ({
        group: "Filter Capabilities",
        label: `Filter: ${t.label}`,
        sub: "Timeline",
        action: () => {
          setView("timeline");
          setThemeFilter(t.id);
          el("career-flow").scrollIntoView({ behavior: "smooth" });
        }
      })),
      {
        group: "Views & Actions",
        label: "Switch to Impact Wins Bento",
        sub: "30s scan",
        action: () => {
          setView("impact");
          el("career-flow").scrollIntoView({ behavior: "smooth" });
        }
      },
      {
        group: "Views & Actions",
        label: "Open 1-Page Resume PDF",
        sub: "resume.pdf",
        action: () => {
          if (data.profile.resumePdfUrl) window.open(data.profile.resumePdfUrl, "_blank", "noopener");
          else window.print();
        }
      },
      {
        group: "Views & Actions",
        label: "Copy Email Address",
        sub: email,
        action: () => copyEmail(email)
      },
      {
        group: "Views & Actions",
        label: "Toggle Dark / Light Theme",
        sub: "Appearance",
        action: () => el("theme-toggle").click()
      },
      {
        group: "Links",
        label: "GitHub Profile",
        sub: "@ashishraj-eng",
        action: () => window.open(data.profile.links.github, "_blank", "noopener")
      },
      {
        group: "Links",
        label: "LinkedIn Profile",
        sub: "ashishraj97",
        action: () => window.open(data.profile.links.linkedin, "_blank", "noopener")
      }
    ];
    return cmds;
  }

  let allCommands = [];
  let filteredCommands = [];

  function openCmdk() {
    allCommands = buildCommands();
    el("cmdk-backdrop").hidden = false;
    el("cmdk-input").value = "";
    state.cmdkIndex = 0;
    renderCmdkList("");
    el("cmdk-input").focus();
  }

  function closeCmdk() {
    el("cmdk-backdrop").hidden = true;
  }

  function renderCmdkList(query) {
    const q = query.trim().toLowerCase();
    filteredCommands = allCommands.filter(
      (c) => !q || c.label.toLowerCase().includes(q) || c.sub.toLowerCase().includes(q) || c.group.toLowerCase().includes(q)
    );
    if (state.cmdkIndex >= filteredCommands.length) state.cmdkIndex = 0;

    if (!filteredCommands.length) {
      el("cmdk-list").innerHTML = `<div class="cmdk-group">No matching commands</div>`;
      return;
    }

    let lastGroup = "";
    el("cmdk-list").innerHTML = filteredCommands
      .map((cmd, idx) => {
        const heading = cmd.group !== lastGroup ? `<div class="cmdk-group">${esc(cmd.group)}</div>` : "";
        lastGroup = cmd.group;
        return `${heading}<button type="button" class="cmdk-item ${idx === state.cmdkIndex ? "is-selected" : ""}" data-idx="${idx}" role="option">
          <span>${esc(cmd.label)}</span>
          <span class="cmdk-item__sub">${esc(cmd.sub)}</span>
        </button>`;
      })
      .join("");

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
    el("clear-filters").addEventListener("click", () => setThemeFilter("all"));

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
        if (e.key === "Escape") {
          closeCmdk();
        } else if (e.key === "ArrowDown") {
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
        else if (e.key === "ArrowLeft" && !el("drawer-prev").disabled) el("drawer-prev").click();
        else if (e.key === "ArrowRight" && !el("drawer-next").disabled) el("drawer-next").click();
      }
    });
  }

  // ---------------- Boot ----------------
  initTheme();
  initBanner();
  renderProfile();
  renderFlowMap();
  initViewSwitcher();
  renderFilters();
  renderTimeline();
  renderImpactWins();
  renderStatus();
  renderMatrix();
  renderRepos();
  renderSkills();
  renderFooterSections();
  initInteractiveControls();
  initSpotlights();
  initScrollEffects();
})();
