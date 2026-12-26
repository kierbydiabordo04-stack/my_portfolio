/* ==========================================================
   Kierby P. Diabordo — Portfolio Interactive Logic
   ========================================================== */

const ICONS = {
  code: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>`,
  layout: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line><line x1="9" y1="21" x2="9" y2="9"></line></svg>`,
  database: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path></svg>`,
  network: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="16" y="16" width="6" height="6" rx="1"></rect><rect x="2" y="16" width="6" height="6" rx="1"></rect><rect x="9" y="2" width="6" height="6" rx="1"></rect><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"></path><path d="M12 12V8"></path></svg>`,
  shield: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>`,
  github: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>`,
  linkedin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>`,
  facebook: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>`,
  mail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path></svg>`,
  file: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line></svg>`
};

const state = {
  certificates: [...PORTFOLIO_DATA.certificates]
};

let toastTimer = null;

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 3400);
}

function escapeHtml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function safeFileUrl(path) {
  if (!path) return "";
  if (path.startsWith("blob:") || path.startsWith("http://") || path.startsWith("https://")) {
    return path;
  }
  return encodeURI(path);
}

/* ---------- Theme ---------- */
function initTheme() {
  const saved = localStorage.getItem("kd-theme");
  const initial = saved === "light" || saved === "dark" ? saved : "dark";
  document.documentElement.setAttribute("data-theme", initial);

  const toggle = document.getElementById("theme-toggle");
  toggle?.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("kd-theme", next);
  });
}

/* ---------- Mobile Navigation & Active Indicator ---------- */
function initNavigation() {
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");
  const links = document.querySelectorAll(".nav-link");

  menuToggle?.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.classList.toggle("open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  links.forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle?.classList.remove("open");
      menuToggle?.setAttribute("aria-expanded", "false");
    });
  });

  const sections = document.querySelectorAll("main section[id]");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          links.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
          });
        }
      });
    },
    { rootMargin: "-40% 0px -50% 0px" }
  );
  sections.forEach((sec) => observer.observe(sec));
}

/* ---------- Typing Effect ---------- */
function initTyping() {
  const el = document.getElementById("typing-text");
  if (!el) return;
  const phrases = PORTFOLIO_DATA.profile.typingPhrases;
  let phraseIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function tick() {
    const current = phrases[phraseIndex];
    if (!deleting) {
      el.textContent = current.slice(0, charIndex + 1);
      charIndex++;
      if (charIndex === current.length) {
        deleting = true;
        setTimeout(tick, 1800);
        return;
      }
      setTimeout(tick, 48);
    } else {
      el.textContent = current.slice(0, charIndex - 1);
      charIndex--;
      if (charIndex === 0) {
        deleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        setTimeout(tick, 320);
        return;
      }
      setTimeout(tick, 28);
    }
  }
  tick();
}

/* ---------- Render Profile Media & Socials ---------- */
function renderProfileAndSocials() {
  const { profile } = PORTFOLIO_DATA;
  const media = document.getElementById("hero-profile-media");
  if (media && profile.profileImage) {
    media.innerHTML = `<img src="${escapeHtml(profile.profileImage)}" alt="Portrait of ${escapeHtml(profile.name)}" />`;
  }

  const cvBtn = document.getElementById("download-cv-btn");
  cvBtn?.addEventListener("click", () => {
    if (!profile.cvFile) {
      showToast("CV file not configured yet. Add your PDF path to profile.cvFile in data.js.");
      return;
    }
    const url = safeFileUrl(profile.cvFile);
    if (profile.cvFile.toLowerCase().endsWith(".html")) {
      window.open(url, "_blank", "noopener,noreferrer");
      return;
    }
    const a = document.createElement("a");
    a.href = url;
    a.download = "";
    a.click();
  });

  const socialItems = [
    { key: "github", label: "GitHub", url: profile.contact.github },
    { key: "linkedin", label: "LinkedIn", url: profile.contact.linkedin },
    { key: "facebook", label: "Facebook", url: profile.contact.facebook }
  ];

  const html = socialItems
    .map((item) => {
      if (item.url) {
        return `<a class="social-link" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer" aria-label="${item.label}" title="${item.label}">${ICONS[item.key]}</a>`;
      }
      return `<button type="button" class="social-link" data-placeholder="${item.label}" aria-label="${item.label} (add link in data.js)" title="${item.label} (placeholder)">${ICONS[item.key]}</button>`;
    })
    .join("");

  ["hero-socials", "footer-socials"].forEach((id) => {
    const container = document.getElementById(id);
    if (!container) return;
    container.innerHTML = html;
    container.querySelectorAll("[data-placeholder]").forEach((btn) => {
      btn.addEventListener("click", () => {
        showToast(`${btn.dataset.placeholder} URL not set yet. Update it in data.js.`);
      });
    });
  });
}

/* ---------- Render Skills ---------- */
function renderSkills() {
  const grid = document.getElementById("skills-grid");
  if (!grid) return;
  grid.innerHTML = PORTFOLIO_DATA.skills
    .map(
      (cat) => `
      <article class="glass-card skill-card reveal">
        <div class="skill-card-head">
          <div class="skill-icon">${ICONS[cat.icon] || ICONS.code}</div>
          <div>
            <h3>${escapeHtml(cat.category)}</h3>
            <p class="skill-sub">${escapeHtml(cat.subtitle)}</p>
          </div>
        </div>
        <div class="skill-list">
          ${cat.items.map((skill) => `<span class="skill-tag">${escapeHtml(skill)}</span>`).join("")}
        </div>
      </article>`
    )
    .join("");
}

/* ---------- Render Projects ---------- */
function renderProjects() {
  const grid = document.getElementById("projects-grid");
  if (!grid) return;
  grid.innerHTML = PORTFOLIO_DATA.projects
    .map((proj) => {
      const media = proj.image
        ? `<img src="${escapeHtml(proj.image)}" alt="${escapeHtml(proj.title)} screenshot" loading="lazy" />`
        : `<span class="project-num">${escapeHtml(proj.id)}</span>`;

      const liveBtn = proj.liveUrl
        ? `<a href="${escapeHtml(proj.liveUrl)}" class="btn btn-primary btn-sm" target="_blank" rel="noopener noreferrer">View Project</a>`
        : `<button type="button" class="btn btn-primary btn-sm" data-proj-msg="Live project link not added yet. Set liveUrl in data.js.">View Project</button>`;

      return `
      <article class="glass-card project-card reveal">
        <div class="project-media">${media}</div>
        <div class="project-body">
          <h3>${escapeHtml(proj.title)}</h3>
          <p>${escapeHtml(proj.description)}</p>
          <div class="project-tech">
            ${proj.technologies.map((tech) => `<span class="chip">${escapeHtml(tech)}</span>`).join("")}
          </div>
          <div class="project-actions">${liveBtn}</div>
        </div>
      </article>`;
    })
    .join("");

  grid.querySelectorAll("[data-proj-msg]").forEach((btn) => {
    btn.addEventListener("click", () => showToast(btn.dataset.projMsg));
  });
}

/* ---------- Render Certificates & Lightbox ---------- */
function renderCertificates() {
  const grid = document.getElementById("certs-grid");
  const count = document.getElementById("cert-count");
  if (!grid) return;

  if (count) count.textContent = String(state.certificates.length);

  grid.innerHTML = state.certificates
    .map((cert, index) => {
      const url = safeFileUrl(cert.file);
      const previewUrl = cert.previewImage ? safeFileUrl(cert.previewImage) : url;
      const isImage = cert.type === "image" || Boolean(cert.previewImage);
      const preview = isImage
        ? `<img src="${previewUrl}" alt="${escapeHtml(cert.title)}" loading="lazy" />`
        : `<div class="cert-pdf-badge">${ICONS.file}<span class="cert-type-pill">PDF CERTIFICATE</span></div>`;

      return `
      <article class="glass-card cert-card reveal">
        <div class="cert-preview" role="button" tabindex="0" data-cert-index="${index}" aria-label="Preview ${escapeHtml(cert.title)}">
          ${preview}
        </div>
        <div class="cert-body">
          <h3>${escapeHtml(cert.title)}</h3>
          <p class="cert-meta">${escapeHtml(cert.issuer)} &bull; ${escapeHtml(cert.date)}</p>
          ${cert.description ? `<p class="cert-desc">${escapeHtml(cert.description)}</p>` : ""}
          <div class="cert-btn-row">
            <button type="button" class="btn btn-primary btn-sm" data-cert-index="${index}">View Certificate</button>
            <a href="${url}" download class="btn btn-secondary btn-sm">Download</a>
            ${cert.verifyUrl ? `<a href="${safeFileUrl(cert.verifyUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">Verify on Coursera</a>` : ""}
          </div>
        </div>
      </article>`;
    })
    .join("");

  grid.querySelectorAll("[data-cert-index]").forEach((el) => {
    const open = () => openCertModal(Number(el.dataset.certIndex));
    el.addEventListener("click", open);
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open();
      }
    });
  });

  observeReveals();
}

function openCertModal(index) {
  const cert = state.certificates[index];
  if (!cert) return;

  const modal = document.getElementById("cert-modal");
  const title = document.getElementById("modal-title");
  const meta = document.getElementById("modal-meta");
  const desc = document.getElementById("modal-description");
  const body = document.getElementById("modal-body");
  const download = document.getElementById("modal-download");
  const openNew = document.getElementById("modal-open-new");

  const url = safeFileUrl(cert.file);
  title.textContent = cert.title;
  meta.textContent = `${cert.issuer} • ${cert.date}`;
  desc.textContent = cert.description || "";
  download.href = url;
  openNew.href = url;

  if (cert.type === "image") {
    body.innerHTML = `<img src="${url}" alt="${escapeHtml(cert.title)}" />`;
  } else {
    body.innerHTML = `<iframe src="${url}" title="${escapeHtml(cert.title)}"></iframe>`;
  }

  modal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeCertModal() {
  const modal = document.getElementById("cert-modal");
  const body = document.getElementById("modal-body");
  if (!modal || modal.hidden) return;
  modal.hidden = true;
  body.innerHTML = "";
  document.body.style.overflow = "";
}

function initCertificates() {
  renderCertificates();

  document.getElementById("modal-close")?.addEventListener("click", closeCertModal);
  document.getElementById("cert-modal")?.addEventListener("click", (e) => {
    if (e.target.id === "cert-modal") closeCertModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeCertModal();
  });

  // Temporary local preview uploader (does not persist across reloads)
  const uploadInput = document.getElementById("cert-upload-input");
  const notice = document.getElementById("upload-notice");

  uploadInput?.addEventListener("change", () => {
    const files = Array.from(uploadInput.files || []);
    if (!files.length) return;

    files.forEach((file) => {
      const ext = file.name.split(".").pop()?.toLowerCase();
      const isPdf = file.type === "application/pdf" || ext === "pdf";
      const isImage = ["jpg", "jpeg", "png"].includes(ext || "") || file.type.startsWith("image/");
      if (!isPdf && !isImage) return;

      state.certificates.unshift({
        title: file.name.replace(/\.[^.]+$/, ""),
        issuer: "Local Preview (Not Saved)",
        date: new Date().toLocaleDateString(),
        description: "Temporary browser preview only. To keep this permanently, place the file in certificate/ and add it to data.js.",
        file: URL.createObjectURL(file),
        type: isPdf ? "pdf" : "image"
      });
    });

    if (notice) {
      notice.hidden = false;
      notice.textContent =
        "Temporary preview added. Browser-only uploads are NOT permanently saved after refresh — move files into the certificate/ folder and register them in data.js.";
    }

    uploadInput.value = "";
    renderCertificates();
    showToast("Certificate preview added for this session.");
  });
}

/* ---------- Render Education ---------- */
function renderEducation() {
  const container = document.getElementById("education-timeline");
  if (!container) return;
  container.innerHTML = PORTFOLIO_DATA.education
    .map(
      (edu) => `
      <article class="glass-card timeline-item">
        <span class="timeline-dot" aria-hidden="true"></span>
        <span class="timeline-status">${escapeHtml(edu.status)}</span>
        <h3>${escapeHtml(edu.degree)}</h3>
        <p class="timeline-sub">${escapeHtml(edu.major)} &bull; ${escapeHtml(edu.section)}</p>
        <p class="timeline-school">${escapeHtml(edu.institution)}</p>
        <p style="color: var(--text-muted); font-size: 0.94rem;">${escapeHtml(edu.description)}</p>
        ${edu.institutionUrl ? `<div style="margin-top: 1.1rem;"><a href="${escapeHtml(edu.institutionUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">Visit SLSU Website &rarr;</a></div>` : ""}
      </article>`
    )
    .join("");
}

/* ---------- Contact Section & Validation ---------- */
function initContact() {
  const { contact } = PORTFOLIO_DATA.profile;
  const list = document.getElementById("contact-list");
  if (list) {
    const items = [
      { icon: "mail", label: "Email", value: contact.email, href: `mailto:${contact.email}` },
      { icon: "github", label: "GitHub", value: contact.github || "Add GitHub link in data.js", href: contact.github },
      { icon: "linkedin", label: "LinkedIn", value: contact.linkedin || "Add LinkedIn link in data.js", href: contact.linkedin },
      { icon: "facebook", label: "Facebook", value: contact.facebook || "Add Facebook link in data.js", href: contact.facebook }
    ];
    list.innerHTML = items
      .map(
        (it) => `
        <li>
          ${it.href
            ? `<a class="contact-item" href="${escapeHtml(it.href)}" ${it.href.startsWith("http") ? 'target="_blank" rel="noopener noreferrer"' : ""}>`
            : `<div class="contact-item">`
          }
            ${ICONS[it.icon]}
            <div>
              <span class="contact-item-label">${it.label}</span>
              <span class="contact-item-value">${escapeHtml(it.value)}</span>
            </div>
          ${it.href ? "</a>" : "</div>"}
        </li>`
      )
      .join("");
  }

  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");
  const submitBtn = document.getElementById("contact-submit");
  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const fields = {
      name: form.name.value.trim(),
      email: form.email.value.trim(),
      subject: form.subject.value.trim(),
      message: form.message.value.trim()
    };

    const errors = {
      name: fields.name.length < 2 ? "Please enter your name." : "",
      email: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email) ? "Please enter a valid email address." : "",
      subject: fields.subject.length < 3 ? "Please enter a subject." : "",
      message: fields.message.length < 10 ? "Message should be at least 10 characters." : ""
    };

    let hasError = false;
    Object.entries(errors).forEach(([key, msg]) => {
      const errEl = document.getElementById(`error-${key}`);
      if (errEl) errEl.textContent = msg;
      if (msg) hasError = true;
    });

    if (hasError) {
      status.hidden = true;
      return;
    }

    const recipient = contact.email || "kierbydiabordo04@gmail.com";
    const mailtoHref = `mailto:${encodeURIComponent(recipient)}?subject=${encodeURIComponent(fields.subject)}&body=${encodeURIComponent(`From: ${fields.name} (${fields.email})\n\n${fields.message}`)}`;

    const originalLabel = submitBtn ? submitBtn.textContent : "Send Message";
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "Sending...";
    }
    status.hidden = false;
    status.textContent = "Sending your message...";

    try {
      const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(recipient)}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          name: fields.name,
          email: fields.email,
          _subject: fields.subject,
          message: fields.message,
          _replyto: fields.email
        })
      });

      const data = await res.json();
      if (res.ok && (data.success === "true" || data.success === true)) {
        status.textContent = "Message sent! Thank you for reaching out — I will reply soon.";
        showToast("Message sent successfully!");
        form.reset();
      } else {
        const serverMsg = data.message || "Could not send automatically right now.";
        status.innerHTML = `${escapeHtml(serverMsg)} <a href="${mailtoHref}" style="color:#60a5fa; text-decoration:underline;">Open in your email app</a> to send it instead.`;
        showToast(serverMsg);
      }
    } catch (err) {
      status.innerHTML = `Could not send automatically right now. <a href="${mailtoHref}" style="color:#60a5fa; text-decoration:underline;">Open in your email app</a> to send it instead.`;
      showToast("Could not send automatically. Try the email link.");
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = originalLabel;
      }
    }
  });
}

/* ---------- Scroll Reveal & Back to Top ---------- */
let revealObserver = null;
function observeReveals() {
  if (!revealObserver) {
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
  }
  document.querySelectorAll(".reveal:not(.visible)").forEach((el) => revealObserver.observe(el));
}

function initBackToTop() {
  const btn = document.getElementById("back-to-top");
  if (!btn) return;
  window.addEventListener("scroll", () => {
    btn.classList.toggle("visible", window.scrollY > 420);
  });
  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* ---------- Subtle Particle Canvas ---------- */
function initCanvas() {
  const canvas = document.getElementById("bg-canvas");
  if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const ctx = canvas.getContext("2d");
  let w = 0;
  let h = 0;
  let dots = [];

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    const count = Math.min(46, Math.floor((w * h) / 28000));
    dots = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      r: Math.random() * 1.8 + 0.6
    }));
  }

  function frame() {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "rgba(96, 165, 250, 0.45)";
    dots.forEach((d) => {
      d.x += d.vx;
      d.y += d.vy;
      if (d.x < 0 || d.x > w) d.vx *= -1;
      if (d.y < 0 || d.y > h) d.vy *= -1;
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      ctx.fill();
    });
    requestAnimationFrame(frame);
  }

  window.addEventListener("resize", resize);
  resize();
  frame();
}

/* ---------- Init ---------- */
document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initNavigation();
  initTyping();
  renderProfileAndSocials();
  renderSkills();
  renderProjects();
  initCertificates();
  renderEducation();
  initContact();
  observeReveals();
  initBackToTop();
  initCanvas();

  const yearEl = document.getElementById("current-year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
});
