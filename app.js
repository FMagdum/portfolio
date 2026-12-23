/**
 * Faisal Magdum — Multi-Page Portfolio Controller
 * Clean, zero-dependency vanilla JS powering:
 *   index.html (Home) | about.html | projects.html | skills.html
 */
(function () {
  "use strict";

  const config = window.SITE_CONFIG || {};
  const workProjects = window.CASE_STUDIES || [];
  const personalProjects = window.PERSONAL_PROJECTS || [];
  const experience = window.EXPERIENCE || [];
  const earlierExperience = window.EARLIER_EXPERIENCE || [];
  const skills = window.SKILLS || [];
  const diagrams = window.EngineeringDiagrams || {};

  const currentPage = document.body.getAttribute("data-page") || "home";

  // Interactive SVG diagram state per project
  const diagramState = {
    morphle: "overview",
    planys: "compare",
    m2nxt: "top",
    powerhandling: 1,
  };

  let activeProjectSection = "all"; // all | industry | personal
  let activeDomainFilter = "all";
  let activeIntent = "freelance";

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // --------------------------------------------------------------------------
  // Shared Header (4 clean tabs + Theme Toggle + Resume button) & Footer
  // --------------------------------------------------------------------------
  function renderChrome() {
    const header = document.getElementById("site-header");
    if (header) {
      const navItems = [
        { id: "about", label: "About", href: "./about.html" },
        { id: "projects", label: "Projects", href: "./projects.html" },
        { id: "skills", label: "Skills", href: "./skills.html" },
        { id: "contact", label: "Contact", href: currentPage === "home" ? "#get-in-touch" : "./index.html#get-in-touch" },
      ];

      const resumeBtnHtml = config.resumeUrl
        ? `<a href="${esc(config.resumeUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Resume ↓</a>`
        : `<button type="button" class="btn btn-primary btn-sm" id="open-resume-btn">Resume</button>`;

      header.innerHTML = `
        <div class="container header-inner">
          <a href="./index.html" class="brand" aria-label="Faisal Magdum Home">
            <span class="brand-mark">${esc(config.monogram || "FM.")}</span>
            <span class="brand-name">${esc(config.name || "Faisal Magdum")}</span>
          </a>

          <nav class="main-nav" aria-label="Primary navigation">
            ${navItems
              .map(
                (item) =>
                  `<a href="${item.href}" class="${currentPage === item.id ? "is-current" : ""}">${item.label}</a>`
              )
              .join("")}
          </nav>

          <div class="header-actions">
            <button
              type="button"
              class="icon-btn"
              id="theme-toggle"
              aria-label="Toggle light or dark blueprint theme"
              title="Toggle Light / Blueprint Dark theme"
            >
              <svg class="icon-sun" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
              </svg>
              <svg class="icon-moon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            </button>
            ${resumeBtnHtml}
            <button
              type="button"
              class="icon-btn mobile-menu-btn"
              id="mobile-menu-toggle"
              aria-label="Toggle navigation menu"
              aria-expanded="false"
            >
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </button>
          </div>
        </div>

        <nav class="mobile-nav" id="mobile-nav" aria-label="Mobile navigation" hidden>
          <a href="./index.html" class="${currentPage === "home" ? "is-current" : ""}">Home</a>
          ${navItems
            .map(
              (item) =>
                `<a href="${item.href}" class="${currentPage === item.id ? "is-current" : ""}">${item.label}</a>`
            )
            .join("")}
          ${
            config.resumeUrl
              ? `<a href="${esc(config.resumeUrl)}" target="_blank" rel="noopener noreferrer">Resume ↓</a>`
              : `<button type="button" class="mobile-resume-link" id="open-resume-mobile-btn">Resume</button>`
          }
        </nav>`;
    }

    const footer = document.getElementById("site-footer");
    if (footer) {
      footer.innerHTML = `
        <div class="container footer-inner">
          <p>© 2026 ${esc(config.name || "Faisal Magdum")} · Mechanical Engineer</p>
          <div class="footer-links">
            <a href="./about.html">About</a>
            <a href="./projects.html">Projects</a>
            <a href="./skills.html">Skills</a>
            <a href="${currentPage === "home" ? "#get-in-touch" : "./index.html#get-in-touch"}">Contact</a>
            <a href="${esc(config.linkedinUrl)}" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
          </div>
        </div>`;
    }

    // Ensure shared dialogs exist on every page
    if (!document.getElementById("project-modal")) {
      document.body.insertAdjacentHTML(
        "beforeend",
        `<dialog class="cs-modal" id="project-modal" aria-labelledby="modal-title">
          <div class="modal-shell">
            <div class="modal-topbar">
              <div>
                <span class="mono-label" id="modal-eyebrow">PROJECT</span>
                <h2 id="modal-title">Title</h2>
              </div>
              <button type="button" class="icon-btn" id="modal-close-btn" aria-label="Close project details">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div class="modal-body" id="modal-body-content"></div>
          </div>
        </dialog>`
      );
    }

    if (!document.getElementById("resume-modal")) {
      document.body.insertAdjacentHTML(
        "beforeend",
        `<dialog class="cs-modal" id="resume-modal" aria-labelledby="resume-modal-title">
          <div class="modal-shell">
            <div class="modal-topbar">
              <div>
                <span class="mono-label">RESUME SUMMARY</span>
                <h2 id="resume-modal-title">${esc(config.name || "Faisal Magdum")}</h2>
              </div>
              <div class="modal-topbar-actions">
                <button type="button" class="btn btn-secondary btn-sm" id="print-resume-btn">Print / Save PDF</button>
                <button type="button" class="icon-btn" id="resume-close-btn" aria-label="Close resume">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M18 6L6 18M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>
            <div class="modal-body" id="resume-modal-body"></div>
          </div>
        </dialog>`
      );
    }
  }

  // --------------------------------------------------------------------------
  // Theme & Mobile Nav
  // --------------------------------------------------------------------------
  function initTheme() {
    const saved = localStorage.getItem("fm_theme");
    if (saved === "dark" || saved === "light") {
      document.documentElement.setAttribute("data-theme", saved);
    }
    const toggle = document.getElementById("theme-toggle");
    if (toggle) {
      toggle.addEventListener("click", () => {
        const current = document.documentElement.getAttribute("data-theme") || "light";
        const next = current === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", next);
        localStorage.setItem("fm_theme", next);
      });
    }
  }

  function initMobileNav() {
    const btn = document.getElementById("mobile-menu-toggle");
    const nav = document.getElementById("mobile-nav");
    if (!btn || !nav) return;
    btn.addEventListener("click", () => {
      const open = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!open));
      nav.hidden = open;
    });
  }

  // --------------------------------------------------------------------------
  // Personal Portrait Photo Slot (graceful placeholder until file is added)
  // --------------------------------------------------------------------------
  function initPhotoSlots() {
    if (!config.profilePhoto) return;
    document.querySelectorAll("[data-photo-slot]").forEach((frame) => {
      const img = new Image();
      img.alt = `${config.name || "Faisal Magdum"} portrait photo`;
      img.onload = () => {
        frame.classList.add("has-photo");
        frame.innerHTML = "";
        frame.appendChild(img);
      };
      img.src = config.profilePhoto;
    });
  }

  // --------------------------------------------------------------------------
  // Diagrams Helpers
  // --------------------------------------------------------------------------
  function renderDiagramControls(id, stateValue, prefix) {
    const controls = {
      morphle: [
        { val: "overview", label: "All 3" },
        { val: "conical", label: "Conical" },
        { val: "vgroove", label: "V-Groove" },
        { val: "flat", label: "Flat" },
      ],
      planys: [
        { val: "compare", label: "Compare" },
        { val: "before", label: "Original FEA" },
        { val: "after", label: "Steel Ring" },
      ],
      m2nxt: [
        { val: "top", label: "Top Plan" },
        { val: "side", label: "Side View" },
      ],
      powerhandling: [
        { val: 1, label: "1" },
        { val: 2, label: "2" },
        { val: 3, label: "3" },
        { val: 4, label: "4" },
      ],
    };
    const items = controls[id] || [];
    return items
      .map(
        (item) =>
          `<button type="button" class="diag-btn ${String(stateValue) === String(item.val) ? "is-active" : ""}" data-diag-target="${prefix}-${id}" data-diag-id="${id}" data-diag-val="${item.val}">${esc(item.label)}</button>`
      )
      .join("");
  }

  function renderDiagramSVG(id, val) {
    if (id === "morphle") return diagrams.morphle(val);
    if (id === "planys") return diagrams.planys(val);
    if (id === "m2nxt") return diagrams.m2nxt(val);
    if (id === "powerhandling") return diagrams.powerhandling(Number(val));
    return "";
  }

  // --------------------------------------------------------------------------
  // Reusable Project Card Markup
  // --------------------------------------------------------------------------
  function workProjectCardHtml(p, compact) {
    const metricsHtml = compact
      ? `<div class="spec-row-simple">${p.keyMetrics
          .slice(0, 2)
          .map((m) => `<span><strong>${esc(m.value)}</strong> ${esc(m.label)}</span>`)
          .join('<span class="dot">·</span>')}</div>`
      : `<div class="case-specs-mini">
          ${p.keyMetrics
            .map(
              (m) => `
            <div class="spec-chip">
              <span class="k">${esc(m.label)}</span>
              <span class="v">${esc(m.value)}</span>
            </div>`
            )
            .join("")}
        </div>`;

    return `
      <article class="case-card ${compact ? "is-compact" : ""}" data-project-id="${esc(p.id)}">
        <div class="case-diagram-wrap">
          <div id="diag-slot-card-${esc(p.id)}">
            ${renderDiagramSVG(p.id, diagramState[p.id])}
          </div>
          <div class="case-diagram-toolbar">
            <span class="mono-label">${p.id === "powerhandling" ? "STEP:" : "VIEW:"}</span>
            <div class="diag-btn-group">
              ${renderDiagramControls(p.id, diagramState[p.id], "card")}
            </div>
          </div>
        </div>
        <div class="case-card-body">
          <div class="case-meta">
            <span class="mono-label accent">${esc(p.company)}</span>
            <span class="mono-label">${esc(p.category)}</span>
          </div>
          <h3>${esc(p.projectTitle)}</h3>
          <p class="case-highlight">${esc(p.subtitle)}</p>
          ${metricsHtml}
          <div class="case-card-footer">
            <button type="button" class="text-action-btn" data-open-project="${esc(p.id)}">
              View Project Details →
            </button>
          </div>
        </div>
      </article>`;
  }

  function personalProjectCardHtml(p) {
    const isIllustration = p.isConceptIllustration !== false;
    const imgStyle = p.imageFit ? `style="object-fit:${esc(p.imageFit)};"` : "";
    const wrapStyle = p.imageBg ? `style="background:${esc(p.imageBg)};"` : "";
    return `
      <article class="project-card">
        <div class="project-img-wrap" ${wrapStyle}>
          <img src="${esc(p.image)}" alt="${esc(p.title)}${isIllustration ? " — concept illustration" : ""}" ${imgStyle} loading="lazy" />
          ${isIllustration ? '<span class="img-badge">Concept illustration</span>' : ""}
        </div>
        <div class="project-body">
          <span class="mono-label accent">${esc(p.category)}</span>
          <h3>${esc(p.title)}</h3>
          <p>${esc(p.summary)}</p>
          <div class="tag-row">
            ${p.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}
          </div>
        </div>
      </article>`;
  }

  // --------------------------------------------------------------------------
  // Page Renderers
  // --------------------------------------------------------------------------
  function renderHome() {
    // 1. Only 4 clean work project cards
    const projEl = document.getElementById("home-projects-container");
    if (projEl) {
      projEl.innerHTML = workProjects.slice(0, 4).map((p) => workProjectCardHtml(p, true)).join("");
    }

    // 2. Brief skills summary (top 4 skills per pillar)
    const skillsEl = document.getElementById("home-skills-container");
    if (skillsEl) {
      skillsEl.innerHTML = skills
        .map(
          (cat) => `
        <article class="skill-card skill-card-compact">
          <span class="mono-label accent">${esc(cat.code)}</span>
          <h3>${esc(cat.title)}</h3>
          <p class="skill-summary-line">${cat.items.slice(0, 4).map(esc).join(" · ")}</p>
        </article>`
        )
        .join("");
    }

    // 3. Career Timeline on homepage (main roles)
    const expEl = document.getElementById("home-experience-container");
    if (expEl) {
      expEl.innerHTML = experience.map(timelineItemHtml).join("");
    }

    // 4. Direct contact inline form on homepage (Email + LinkedIn only)
    const box = document.getElementById("home-contact-actions");
    if (box) {
      box.innerHTML = "";
    }

    const homeForm = document.getElementById("home-inquiry-form");
    const submitBtn = document.getElementById("home-submit-btn");
    const mailBtn = document.getElementById("home-send-mail-btn");
    const feedback = document.getElementById("home-inquiry-feedback");

    const buildHomeNote = () => {
      const name = (document.getElementById("home-inq-name")?.value || "").trim() || "[Name]";
      const contact = (document.getElementById("home-inq-contact")?.value || "").trim() || "[Email]";
      const msg =
        (document.getElementById("home-inq-message")?.value || "").trim() ||
        "Interested in connecting about a role or project.";
      return `Hi Faisal,\n\nName: ${name}\nContact: ${contact}\n\n${msg}\n\nBest,\n${name}`;
    };

    if (homeForm) {
      homeForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const nameVal = (document.getElementById("home-inq-name")?.value || "").trim();
        const contactVal = (document.getElementById("home-inq-contact")?.value || "").trim();
        const msgVal = (document.getElementById("home-inq-message")?.value || "").trim();
        if (!nameVal || !contactVal || !msgVal) {
          if (feedback) {
            feedback.textContent = "Please fill in your name, contact info, and message first.";
            feedback.classList.remove("is-success");
          }
          return;
        }
        await sendFormEmail(
          {
            _subject: `Portfolio Inquiry from ${nameVal}`,
            name: nameVal,
            contact: contactVal,
            message: msgVal,
          },
          buildHomeNote(),
          submitBtn,
          feedback,
          homeForm
        );
      });
    }

    if (mailBtn) {
      mailBtn.addEventListener("click", () => {
        const subject = encodeURIComponent(`Portfolio Inquiry — ${config.name || "Faisal Magdum"}`);
        const body = encodeURIComponent(buildHomeNote());
        window.location.href = `mailto:${config.email}?subject=${subject}&body=${body}`;
      });
    }
  }

  function renderProjectsPage() {
    const workSection = document.getElementById("industry-projects-section");
    const personalSection = document.getElementById("personal-projects-section");
    const workContainer = document.getElementById("industry-projects-container");
    const personalContainer = document.getElementById("personal-projects-container");

    if (workSection) {
      workSection.hidden = activeProjectSection === "personal";
    }
    if (personalSection) {
      personalSection.hidden = activeProjectSection === "industry";
    }

    if (workContainer) {
      const list =
        activeDomainFilter === "all"
          ? workProjects
          : workProjects.filter((p) => p.category === activeDomainFilter);
      workContainer.innerHTML = list.map((p) => workProjectCardHtml(p, false)).join("");
    }

    if (personalContainer) {
      personalContainer.innerHTML = personalProjects.map(personalProjectCardHtml).join("");
    }
  }

  function timelineItemHtml(item) {
    return `
      <article class="timeline-item">
        <div class="tl-meta">
          <span class="tl-period">${esc(item.period)}</span>
          <span class="tl-loc">${esc(item.location)}</span>
        </div>
        <div class="tl-content">
          <h3>${esc(item.role)}</h3>
          <p class="tl-company">${esc(item.company)}</p>
          <ul>
            ${item.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}
          </ul>
        </div>
      </article>`;
  }

  function renderAboutPage() {
    const expEl = document.getElementById("experience-container");
    if (expEl) {
      expEl.innerHTML = experience.map(timelineItemHtml).join("");
    }

    const earlierEl = document.getElementById("earlier-experience-container");
    if (earlierEl) {
      earlierEl.innerHTML = earlierExperience
        .map(
          (item) => `
        <article class="earlier-card">
          <span class="mono-label">${esc(item.period)}</span>
          <h4>${esc(item.role)} · ${esc(item.company)}</h4>
          <p>${esc(item.summary)}</p>
        </article>`
        )
        .join("");
    }
  }

  function renderSkillsPage() {
    const el = document.getElementById("skills-container");
    if (!el) return;
    el.innerHTML = skills
      .map(
        (cat) => `
      <article class="skill-card">
        <span class="mono-label accent">${esc(cat.code)}</span>
        <h3>${esc(cat.title)}</h3>
        <div class="skill-list">
          ${cat.items.map((s) => `<span class="skill-chip">${esc(s)}</span>`).join("")}
        </div>
      </article>`
      )
      .join("");
  }

  // Reliable inquiry handler: uses Web3Forms if configured, otherwise instant mailto + clipboard copy
  async function sendFormEmail(payload, fallbackText, submitBtn, feedbackEl, formEl) {
    const origLabel = submitBtn ? submitBtn.textContent : "Submit";
    if (config.web3formsAccessKey) {
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Sending...";
      }
      if (feedbackEl) {
        feedbackEl.textContent = "Sending your message to Faisal's email...";
        feedbackEl.classList.remove("is-success");
      }
      try {
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: config.web3formsAccessKey,
            subject: payload._subject || "Portfolio Inquiry",
            from_name: payload.name || "Portfolio Visitor",
            ...payload,
          }),
        });
        const data = await res.json();
        if (!res.ok || data.success === false) throw new Error(data.message || `HTTP ${res.status}`);
        if (feedbackEl) {
          feedbackEl.textContent = "Message sent! Thank you — Faisal will get back to you soon.";
          feedbackEl.classList.add("is-success");
        }
        if (formEl) formEl.reset();
        return;
      } catch {
        // Fall through cleanly to mailto + clipboard copy
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = origLabel;
        }
      }
    }

    // Instant, 100% reliable mailto + clipboard copy (zero third-party server failures)
    try {
      await navigator.clipboard.writeText(fallbackText);
    } catch {
      // Clipboard optional
    }
    const subject = encodeURIComponent(payload._subject || `Portfolio Inquiry — ${config.name || "Faisal Magdum"}`);
    const body = encodeURIComponent(fallbackText);
    window.location.href = `mailto:${config.email}?subject=${subject}&body=${body}`;
    if (feedbackEl) {
      feedbackEl.textContent =
        "Email draft opened and your message is copied — just click Send in your email app!";
      feedbackEl.classList.add("is-success");
    }
  }

  function renderContactPage() {
    const grid = document.getElementById("contact-channels-grid");
    const submitBtn = document.getElementById("contact-submit-btn");
    const emailBtn = document.getElementById("email-brief-btn");

    if (grid) {
      const cards = [
        {
          label: "LINKEDIN",
          value: "linkedin.com/in/faisal-magdum",
          sub: "Direct message or connect",
          href: config.linkedinUrl,
          ext: true,
        },
        {
          label: "PERSONAL EMAIL",
          value: config.email,
          sub: "Best for project briefs & role specs",
          href: `mailto:${config.email}`,
          ext: false,
        },
      ];

      grid.innerHTML = cards
        .map(
          (c) => `
          <a href="${esc(c.href)}" ${c.ext ? 'target="_blank" rel="noopener noreferrer"' : ""} class="contact-link-card">
            <div>
              <span class="mono-label">${esc(c.label)}</span>
              <strong>${esc(c.value)}</strong>
              <span class="channel-sub">${esc(c.sub)}</span>
            </div>
            <span class="channel-arrow" aria-hidden="true">${c.ext ? "↗" : "→"}</span>
          </a>`
        )
        .join("");
    }

    const buildMessage = () => {
      const name = (document.getElementById("inq-name")?.value || "").trim() || "[Your Name]";
      const org = (document.getElementById("inq-org")?.value || "").trim() || "[Company / Team]";
      const msg =
        (document.getElementById("inq-message")?.value || "").trim() ||
        "Would love to connect about an opportunity.";
      return `Hi Faisal,\n\nFrom: ${name} (${org})\n\n${msg}\n\nBest,\n${name}`;
    };

    const feedback = document.getElementById("inquiry-feedback");
    const form = document.getElementById("inquiry-form");
    if (form) {
      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const nameVal = (document.getElementById("inq-name")?.value || "").trim();
        const orgVal = (document.getElementById("inq-org")?.value || "").trim() || "Not specified";
        const msgVal = (document.getElementById("inq-message")?.value || "").trim();
        if (!nameVal || !msgVal) {
          if (feedback) {
            feedback.textContent = "Please enter your name and message before submitting.";
            feedback.classList.remove("is-success");
          }
          return;
        }
        await sendFormEmail(
          {
            _subject: `Portfolio Contact from ${nameVal}`,
            name: nameVal,
            company: orgVal,
            message: msgVal,
          },
          buildMessage(),
          submitBtn,
          feedback,
          form
        );
      });
    }

    if (emailBtn) {
      emailBtn.addEventListener("click", () => {
        const subject = encodeURIComponent(`Message for ${config.name || "Faisal Magdum"}`);
        const body = encodeURIComponent(buildMessage());
        window.location.href = `mailto:${config.email}?subject=${subject}&body=${body}`;
      });
    }
  }

  // --------------------------------------------------------------------------
  // Modals: Project Detail & Printable Resume Overview
  // --------------------------------------------------------------------------
  function openProjectModal(id) {
    const p = workProjects.find((item) => item.id === id);
    const modal = document.getElementById("project-modal");
    const title = document.getElementById("modal-title");
    const eyebrow = document.getElementById("modal-eyebrow");
    const body = document.getElementById("modal-body-content");
    if (!p || !modal || !body) return;

    eyebrow.textContent = `${p.company.toUpperCase()} · ${p.category.toUpperCase()}`;
    title.textContent = p.projectTitle;

    const challengeSection = p.challengeTable
      ? `
      <section class="modal-section">
        <h3>Engineering Analysis &amp; Design Improvements</h3>
        <table class="spec-table">
          <thead><tr><th>Challenge</th><th>Analysis / Solution</th></tr></thead>
          <tbody>
            ${p.challengeTable
              .map((row) => `<tr><td>${esc(row.challenge)}</td><td>${esc(row.solution)}</td></tr>`)
              .join("")}
          </tbody>
        </table>
      </section>`
      : "";

    const techNote = p.technicalNote
      ? `<div class="callout-note"><strong>Note:</strong> ${esc(p.technicalNote)}</div>`
      : "";

    const inlineFigure = (img) =>
      img
        ? `<figure class="modal-inline-fig" ${img.bg ? `style="background:${esc(img.bg)};"` : ""}>
            <img src="${esc(img.src)}" alt="${esc(img.caption)}" loading="lazy" />
            <figcaption>${esc(img.caption)}</figcaption>
          </figure>`
        : "";

    const problemContent = p.problemImage
      ? `<div class="modal-story-split">
          <div>
            ${p.problem.map((txt) => `<p>${esc(txt)}</p>`).join("")}
            <ul class="modal-list">${p.requirements.map((r) => `<li>${esc(r)}</li>`).join("")}</ul>
          </div>
          ${inlineFigure(p.problemImage)}
        </div>`
      : `${p.problem.map((txt) => `<p>${esc(txt)}</p>`).join("")}
         <ul class="modal-list">${p.requirements.map((r) => `<li>${esc(r)}</li>`).join("")}</ul>`;

    const contribContent = p.contributionsImage
      ? `<div class="modal-story-split is-reverse">
          <div>
            <ul class="modal-list">${p.contributions.map((c) => `<li>${esc(c)}</li>`).join("")}</ul>
          </div>
          ${inlineFigure(p.contributionsImage)}
        </div>`
      : `<ul class="modal-list">${p.contributions.map((c) => `<li>${esc(c)}</li>`).join("")}</ul>`;

    body.innerHTML = `
      <div class="modal-diagram-box">
        <div id="diag-slot-modal-${esc(p.id)}">
          ${renderDiagramSVG(p.id, diagramState[p.id])}
        </div>
        <div class="case-diagram-toolbar">
          <span class="mono-label">${esc(p.diagramCaption)}</span>
          <div class="diag-btn-group">
            ${renderDiagramControls(p.id, diagramState[p.id], "modal")}
          </div>
        </div>
      </div>

      <section class="modal-section">
        <h3>Problem &amp; Requirements</h3>
        ${problemContent}
      </section>

      <section class="modal-section">
        <h3>Engineering Approach</h3>
        <div class="modal-two-col">
          ${p.architecture
            .map((b) => `<div><h4>${esc(b.title)}</h4><p>${esc(b.body)}</p></div>`)
            .join("")}
        </div>
      </section>

      ${challengeSection}

      <section class="modal-section">
        <h3>My Contributions</h3>
        ${contribContent}
      </section>

      <section class="modal-section">
        <h3>Key Specifications</h3>
        <table class="spec-table">
          <thead><tr><th>Parameter</th><th>Specification</th></tr></thead>
          <tbody>
            ${p.specs
              .map((s) => `<tr><td>${esc(s.parameter)}</td><td>${esc(s.value)}</td></tr>`)
              .join("")}
          </tbody>
        </table>
      </section>

      <section class="modal-section">
        <h3>Outcome</h3>
        <ul class="modal-list">${p.outcomes.map((o) => `<li>${esc(o)}</li>`).join("")}</ul>
      </section>

      ${techNote}
    `;

    modal.showModal();
  }

  function openResumeModal() {
    const modal = document.getElementById("resume-modal");
    const body = document.getElementById("resume-modal-body");
    if (!modal || !body) return;

    body.innerHTML = `
      <div class="resume-preview">
        <div class="resume-meta-bar">
          <span>${esc(config.title)}</span>
          <span>${esc(config.location)} · <a href="${esc(config.linkedinUrl)}" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a></span>
        </div>

        <section class="modal-section">
          <h3>Summary</h3>
          <p>Mechanical design and R&amp;D engineer with experience taking industrial equipment, medical devices, and underwater robotics from concept through prototyping, design validation, and manufacturing support.</p>
        </section>

        <section class="modal-section">
          <h3>Experience</h3>
          ${experience
            .map(
              (item) => `
            <div class="resume-role">
              <div class="resume-role-head">
                <strong>${esc(item.role)} · ${esc(item.company)}</strong>
                <span class="mono-label">${esc(item.period)}</span>
              </div>
              <ul class="modal-list">${item.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>
            </div>`
            )
            .join("")}
        </section>

        <section class="modal-section">
          <h3>Skills</h3>
          <div class="resume-skills">
            ${skills
              .map((s) => `<p><strong>${esc(s.title)}:</strong> ${s.items.map(esc).join(", ")}</p>`)
              .join("")}
          </div>
        </section>

        <section class="modal-section">
          <h3>Education &amp; Certifications</h3>
          <p><strong>Engineering Degree</strong> — M. H. Saboo Siddik College of Engineering (2013–2016, 8.1/10 · Formula Student &amp; SupraSAE India)</p>
          <p><strong>GD&amp;T</strong> — EGS Computers India (2018) · <strong>Engineering Simulations</strong> (edX, 2017) · <strong>CFD</strong> (NPTEL, 2017)</p>
        </section>

        <p class="resume-tip">Tip: Drop your PDF file at <code>assets/Faisal-Magdum-Resume.pdf</code> and set <code>resumeUrl</code> in <code>data.js</code> so the top-bar button downloads it directly.</p>
      </div>`;

    modal.showModal();
  }

  // --------------------------------------------------------------------------
  // Global Event Delegation
  // --------------------------------------------------------------------------
  function initEvents() {
    document.addEventListener("click", (e) => {
      // Open project modal
      const openProj = e.target.closest("[data-open-project]");
      if (openProj) {
        openProjectModal(openProj.getAttribute("data-open-project"));
        return;
      }

      // Open resume modal
      if (e.target.closest("#open-resume-btn") || e.target.closest("#open-resume-mobile-btn")) {
        openResumeModal();
        return;
      }

      // Print resume
      if (e.target.closest("#print-resume-btn")) {
        window.print();
        return;
      }

      // Close modals
      if (e.target.closest("#modal-close-btn")) {
        document.getElementById("project-modal")?.close();
        return;
      }
      if (e.target.closest("#resume-close-btn")) {
        document.getElementById("resume-modal")?.close();
        return;
      }

      // Projects page section tabs (All / Industry Projects / Personal Builds)
      const secTab = e.target.closest("[data-project-section]");
      if (secTab) {
        activeProjectSection = secTab.getAttribute("data-project-section");
        document.querySelectorAll("[data-project-section]").forEach((t) => {
          const match = t === secTab;
          t.classList.toggle("is-active", match);
          t.setAttribute("aria-selected", String(match));
        });
        renderProjectsPage();
        return;
      }

      // Projects page domain filters
      const domPill = e.target.closest("[data-domain-filter]");
      if (domPill) {
        activeDomainFilter = domPill.getAttribute("data-domain-filter");
        document.querySelectorAll("[data-domain-filter]").forEach((p) => {
          p.classList.toggle("is-active", p === domPill);
        });
        renderProjectsPage();
        return;
      }

      // Interactive SVG diagram controls
      const diagBtn = e.target.closest(".diag-btn");
      if (diagBtn) {
        const id = diagBtn.getAttribute("data-diag-id");
        const val = diagBtn.getAttribute("data-diag-val");
        diagramState[id] = id === "powerhandling" ? Number(val) : val;
        ["card", "modal"].forEach((prefix) => {
          const slot = document.getElementById(`diag-slot-${prefix}-${id}`);
          if (slot) slot.innerHTML = renderDiagramSVG(id, diagramState[id]);
          document
            .querySelectorAll(`[data-diag-target="${prefix}-${id}"]`)
            .forEach((b) =>
              b.classList.toggle("is-active", b.getAttribute("data-diag-val") === String(val))
            );
        });
      }
    });

    // Click backdrop to close dialogs
    ["project-modal", "resume-modal"].forEach((id) => {
      const dlg = document.getElementById(id);
      if (dlg) {
        dlg.addEventListener("click", (e) => {
          if (e.target === dlg) dlg.close();
        });
      }
    });
  }

  // Boot
  renderChrome();
  initTheme();
  initMobileNav();
  initPhotoSlots();
  if (currentPage === "home") renderHome();
  if (currentPage === "projects") renderProjectsPage();
  if (currentPage === "about") renderAboutPage();
  if (currentPage === "skills") renderSkillsPage();
  initEvents();
})();
