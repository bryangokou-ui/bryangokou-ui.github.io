(() => {
  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const ICONS = {
    sparkles: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z"/><path d="M5 3v4M3 5h4M19 17v4M17 19h4"/></svg>`,
    film: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M7 4v16M17 4v16M2 8h5M2 16h5M17 8h5M17 16h5"/></svg>`,
    code: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
    gamepad: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="6" width="20" height="12" rx="4"/><path d="M6 12h4M8 10v4M15 11h.01M18 13h.01"/></svg>`,
    camera: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>`,
    database: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>`,
  };

  const escapeHtml = (str) =>
    String(str ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");

  function statusPillClass(statusType) {
    if (statusType === "live") return "pill-emerald";
    if (statusType === "mvp") return "pill-blue";
    return "pill-amber";
  }

  function initMenu() {
    const toggle = document.getElementById("menu-toggle");
    const nav = document.getElementById("main-nav");
    if (!toggle || !nav) return;

    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  function renderDomains() {
    const grid = document.getElementById("domains-grid");
    if (!grid) return;
    grid.innerHTML = data.domains
      .map(
        (d) => `
        <article class="glass-card domain-card">
          <div class="domain-icon" aria-hidden="true">${ICONS[d.icon] || ICONS.sparkles}</div>
          <h3>${escapeHtml(d.title)}</h3>
          <p>${escapeHtml(d.desc)}</p>
          <div class="tag-row">
            ${d.tags.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
          </div>
        </article>
      `
      )
      .join("");
  }

  function renderProjects(filter = "all") {
    const grid = document.getElementById("projects-grid");
    if (!grid) return;

    const list =
      filter === "all"
        ? data.projects
        : data.projects.filter((p) => p.category === filter);

    grid.innerHTML = list
      .map((p) => {
        const mediaHtml = p.coverImage
          ? `<img src="${escapeHtml(p.coverImage)}" alt="${escapeHtml(p.coverAlt)}" loading="lazy" />`
          : `<div class="project-blueprint">
              <div class="blueprint-grid-badges">
                ${p.stack
                  .slice(0, 4)
                  .map((s) => `<span class="tag">${escapeHtml(s)}</span>`)
                  .join("")}
              </div>
              <div class="blueprint-title">${escapeHtml(p.title)}</div>
              <p class="muted" style="margin:0;font-size:0.84rem;">${escapeHtml(p.subtitle)}</p>
            </div>`;

        const firstLink = p.links && p.links[0]
          ? `<a class="btn btn-secondary" href="${escapeHtml(p.links[0].url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(p.links[0].label)}</a>`
          : "";

        return `
        <article class="project-card">
          <div class="project-media">
            ${mediaHtml}
            <div class="project-media-badges">
              <span class="pill pill-muted">${escapeHtml(p.categoryLabel)}</span>
              <span class="pill ${statusPillClass(p.statusType)}">${escapeHtml(p.status)}</span>
            </div>
          </div>
          <div class="project-body">
            <h3>${escapeHtml(p.title)}</h3>
            <p class="project-subtitle">${escapeHtml(p.subtitle)}</p>
            <p class="project-summary">${escapeHtml(p.summary)}</p>
            <div class="tag-row">
              ${p.stack.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
            </div>
            <div class="project-actions">
              <button type="button" class="btn btn-primary" data-open-project="${escapeHtml(p.id)}">
                Voir le projet
              </button>
              ${firstLink}
            </div>
          </div>
        </article>
      `;
      })
      .join("");
  }

  function renderVideoReel(filter = "all") {
    const grid = document.getElementById("video-reel-grid");
    if (!grid) return;

    const list =
      filter === "all"
        ? data.videoReel
        : data.videoReel.filter((v) => v.category.toLowerCase().includes(filter.toLowerCase()));

    grid.innerHTML = list
      .map(
        (v) => `
      <button type="button" class="video-card${v.landscape ? " is-landscape" : ""}" data-play-video="${escapeHtml(v.id)}">
        <div class="video-thumb">
          <img src="${escapeHtml(v.poster)}" alt="${escapeHtml(v.title)}" loading="lazy" />
          <div class="play-overlay">
            <span class="play-circle" aria-hidden="true">▶</span>
          </div>
          <span class="video-duration">${escapeHtml(v.duration)}</span>
        </div>
        <div class="video-meta">
          <span>${escapeHtml(v.category)}</span>
          <strong>${escapeHtml(v.title)}</strong>
          <small>${escapeHtml(v.project)}</small>
        </div>
      </button>
    `
      )
      .join("");
  }

  async function renderDemos() {
    const grid = document.getElementById("demos-grid");
    if (!grid) return;

    const demoConfigs = [
      {
        id: "nambara",
        title: "Nambara — Aperçu du jeu en action",
        badge: "Gameplay réel · 44 s",
        videoPath: "assets/demos/nambara-demo.mp4",
        posterPath: "assets/posters/nambara-demo.jpg",
        previewImg: "assets/img/nambara-gameplay.jpg",
        summary: "Extrait réel de la première mission : Kéman se déplace dans le village, parle à Oromé et part examiner le puits.",
        checklist: [
          "Déplacement fluide à la 3e personne dans le village",
          "Dialogue interactif avec Oromé et suivi de mission à l'écran",
          "Univers africain modélisé sur mesure",
        ],
      },
      {
        id: "ia-automatisation",
        title: "Pilotage IA — Création 3D en accéléré (×10)",
        badge: "Démonstration réelle · 31 s",
        videoPath: "assets/videos/ia-pc-keman-creation-x10.mp4",
        posterPath: "assets/posters/ia-pc-keman-creation-x10.jpg",
        previewImg: "assets/img/keman-ara3d-preview.jpg",
        summary: "Comment l'IA pilote directement mon PC pour générer le personnage 3D de Kéman (5 min résumées en 31 secondes).",
        checklist: [
          "Actions exécutées automatiquement dans le navigateur",
          "Génération complète du personnage et préparation pour Unity",
          "Gain de temps concret sur la production 3D",
        ],
      },
      {
        id: "loyerfacile",
        title: "LoyerFacile — Gestion des loyers en FCFA",
        badge: "En finalisation · Vidéo à venir",
        videoPath: "assets/demos/loyerfacile-demo.mp4",
        posterPath: null,
        previewImg: "assets/img/loyerfacile-auth.png",
        summary: "Une application simple pour suivre vos loyers, encaisser les paiements partiels et envoyer vos relances sur WhatsApp.",
        checklist: [
          "Suivi clair des logements, locataires et paiements en FCFA",
          "Reçus imprimables et historique complet",
          "Relances WhatsApp et assistant IA intégré",
        ],
      },
    ];

    const checks = await Promise.all(
      demoConfigs.map(async (cfg) => {
        if (window.location.protocol === "file:") {
          return { ...cfg, available: false };
        }
        try {
          const res = await fetch(cfg.videoPath, { method: "HEAD" });
          return { ...cfg, available: res.ok };
        } catch {
          return { ...cfg, available: false };
        }
      })
    );

    grid.innerHTML = checks
      .map((cfg) => {
        const stageHtml = cfg.available
          ? `<div class="demo-stage"><video controls playsinline preload="metadata" ${cfg.posterPath ? `poster="${escapeHtml(cfg.posterPath)}"` : ""} src="${escapeHtml(cfg.videoPath)}"></video></div>`
          : `<div class="demo-stage">
              <div class="demo-waiting">
                ${cfg.previewImg ? `<img src="${escapeHtml(cfg.previewImg)}" alt="${escapeHtml(cfg.title)}" />` : ""}
                <span class="pill pill-amber">${escapeHtml(cfg.badge)}</span>
                <p class="muted" style="margin:0;font-size:0.86rem;">
                  Aperçu de l'interface — démonstration vidéo complète en préparation.
                </p>
              </div>
            </div>`;

        return `
        <article class="glass-card demo-card">
          <div>
            <h3 style="margin:0 0 0.25rem;font-family:var(--font-display);">${escapeHtml(cfg.title)}</h3>
            <p class="muted" style="margin:0;font-size:0.9rem;">${escapeHtml(cfg.summary)}</p>
          </div>
          ${stageHtml}
          <ul class="demo-checklist">
            ${cfg.checklist.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
          </ul>
        </article>
      `;
      })
      .join("");
  }

  function renderToolsAndWorkflow() {
    const toolsGrid = document.getElementById("tools-grid");
    if (toolsGrid) {
      toolsGrid.innerHTML = data.toolsGroups
        .map(
          (g) => `
        <article class="glass-card tool-group">
          <h3>${escapeHtml(g.title)}</h3>
          <ul>
            ${g.items.map((i) => `<li>${escapeHtml(i)}</li>`).join("")}
          </ul>
        </article>
      `
        )
        .join("");
    }

    const wf = document.getElementById("workflow-strip");
    if (wf) {
      wf.innerHTML = data.workflowSteps
        .map(
          (s) => `
        <article class="workflow-step">
          <span class="workflow-num">ÉTAPE ${escapeHtml(s.num)}</span>
          <h4>${escapeHtml(s.title)}</h4>
          <p>${escapeHtml(s.desc)}</p>
        </article>
      `
        )
        .join("");
    }
  }

  function openProjectModal(projectId) {
    const project = data.projects.find((p) => p.id === projectId);
    const backdrop = document.getElementById("project-modal");
    const body = document.getElementById("project-modal-body");
    if (!project || !backdrop || !body) return;

    const linksHtml = (project.links || [])
      .map(
        (l) =>
          `<a class="btn ${l.primary ? "btn-primary" : "btn-secondary"}" href="${escapeHtml(l.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(l.label)}</a>`
      )
      .join("");

    const galleryHtml =
      project.galleryImages && project.galleryImages.length
        ? `<div class="modal-gallery">
            ${project.galleryImages
              .map(
                (img) => `
              <figure>
                <img src="${escapeHtml(img.src)}" alt="${escapeHtml(img.caption)}" />
                <figcaption>${escapeHtml(img.caption)}</figcaption>
              </figure>
            `
              )
              .join("")}
          </div>`
        : "";

    const etlHtml =
      project.etlFlow && project.etlFlow.length
        ? `<div class="etl-steps-grid">
            ${project.etlFlow
              .map(
                (step) => `
              <div class="etl-step-box">
                <strong>${escapeHtml(step.step)}</strong>
                <span>${escapeHtml(step.detail)}</span>
              </div>
            `
              )
              .join("")}
          </div>`
        : "";

    const videosHtml =
      project.videos && project.videos.length
        ? `<h4 style="margin:1.25rem 0 0.65rem;">Extraits vidéo intégrés</h4>
           <div class="modal-gallery">
             ${project.videos
               .map(
                 (v) => `
               <figure>
                 <video controls playsinline preload="metadata" poster="${escapeHtml(v.poster)}" src="${escapeHtml(v.src)}" style="width:100%;max-height:320px;background:#000;"></video>
                 <figcaption><strong>${escapeHtml(v.title)}</strong> · ${escapeHtml(v.tag)}</figcaption>
               </figure>
             `
               )
               .join("")}
           </div>`
        : "";

    const demoNoteHtml = project.demoPlaceholder
      ? `<div class="glass-card" style="margin-top:1rem;border-style:dashed;">
           <strong>Démonstration vidéo en préparation</strong>
           <p class="muted" style="margin:0.35rem 0 0;font-size:0.88rem;">
             ${escapeHtml(project.demoPlaceholder.note)}
           </p>
         </div>`
      : "";

    body.innerHTML = `
      <div style="display:flex;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.6rem;">
        <span class="pill pill-muted">${escapeHtml(project.categoryLabel)}</span>
        <span class="pill ${statusPillClass(project.statusType)}">${escapeHtml(project.status)}</span>
      </div>
      <h2 id="modal-project-title" style="margin:0 0 0.25rem;font-family:var(--font-display);">${escapeHtml(project.title)}</h2>
      <p style="margin:0 0 1rem;color:var(--amber);font-weight:600;">${escapeHtml(project.subtitle)}</p>
      <p style="margin:0 0 1rem;color:#dce3ee;">${escapeHtml(project.summary)}</p>

      <h4 style="margin:1rem 0 0.5rem;">Ce que ce projet apporte concrètement</h4>
      <ul style="margin:0;padding-left:1.2rem;display:grid;gap:0.4rem;color:#cbd5e1;font-size:0.92rem;">
        ${project.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
      </ul>

      ${etlHtml}
      ${galleryHtml}
      ${videosHtml}
      ${demoNoteHtml}

      <div class="tag-row" style="margin-top:1.15rem;">
        ${project.stack.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
      </div>

      <div style="display:flex;flex-wrap:wrap;gap:0.75rem;margin-top:1.25rem;">
        ${linksHtml}
        <a class="btn btn-primary" href="#contact" data-close-modal>Discuter d'un projet similaire</a>
      </div>
    `;

    backdrop.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function openVideoModal(videoId) {
    const video = data.videoReel.find((v) => v.id === videoId);
    const backdrop = document.getElementById("video-modal");
    const dialog = backdrop?.querySelector(".modal-video");
    const player = document.getElementById("video-modal-player");
    const title = document.getElementById("video-modal-title");
    const tag = document.getElementById("video-modal-tag");
    if (!video || !backdrop || !player || !title || !tag) return;

    if (dialog) {
      dialog.classList.toggle("is-landscape", Boolean(video.landscape));
    }
    title.textContent = video.title;
    tag.textContent = `${video.project} · ${video.category}`;
    player.poster = video.poster;
    player.src = video.src;
    backdrop.hidden = false;
    document.body.style.overflow = "hidden";
    player.play().catch(() => {});
  }

  function closeAllModals() {
    const pModal = document.getElementById("project-modal");
    const vModal = document.getElementById("video-modal");
    const player = document.getElementById("video-modal-player");
    if (player) {
      player.pause();
      player.removeAttribute("src");
      player.load();
    }
    if (pModal) pModal.hidden = true;
    if (vModal) vModal.hidden = true;
    document.body.style.overflow = "";
  }

  function initInteractions() {
    document.querySelectorAll("#project-filters .filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("#project-filters .filter-btn").forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        renderProjects(btn.dataset.filter || "all");
      });
    });

    document.querySelectorAll("#video-filters .filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("#video-filters .filter-btn").forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        renderVideoReel(btn.dataset.vfilter || "all");
      });
    });

    document.addEventListener("click", (e) => {
      const projBtn = e.target.closest("[data-open-project]");
      if (projBtn) {
        openProjectModal(projBtn.dataset.openProject);
        return;
      }
      const vidBtn = e.target.closest("[data-play-video]");
      if (vidBtn) {
        openVideoModal(vidBtn.dataset.playVideo);
        return;
      }
      if (e.target.matches("[data-close-modal], [data-close-video], .modal-backdrop")) {
        closeAllModals();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeAllModals();
    });

    const waForm = document.getElementById("whatsapp-form");
    if (waForm) {
      waForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("wa-name")?.value.trim() || "";
        const subject = document.getElementById("wa-subject")?.value || "";
        const message = document.getElementById("wa-message")?.value.trim() || "";
        const text = `Bonjour Bryan, je suis ${name}.\nSujet : ${subject}\n\n${message}`;
        window.open(`${data.profile.whatsappUrl}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
      });
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    const yearEl = document.getElementById("footer-year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    const mProj = document.getElementById("metric-projects");
    const mVid = document.getElementById("metric-videos");
    if (mProj) mProj.textContent = String(data.projects.length);
    if (mVid) mVid.textContent = String(data.videoReel.length);

    initMenu();
    renderDomains();
    renderProjects("all");
    renderVideoReel("all");
    renderDemos();
    renderToolsAndWorkflow();
    initInteractions();
  });
})();
