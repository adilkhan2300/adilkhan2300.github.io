(() => {
const PORTFOLIO_CONFIG = window.PORTFOLIO_CONFIG;
const CinemaPreviewEngine = window.CinemaPreviewEngine;
const previewEngine = new CinemaPreviewEngine();
const localVideoOverrides = new Map(); // Allows testing local .mp4 files immediately in-browser

function withIosPosterFrame(src) {
  if (!src || src.startsWith("blob:") || src.includes("#")) return src;
  return `${src}#t=0.001`;
}

const ICONS = {
  instagram: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>`,
  aperture: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m14.31 8 5.74 9.94M9.69 8h11.48M7.38 12l5.74-9.94M9.69 16 3.95 6.06M14.31 16H2.83m13.79-4-5.74 9.94"/></svg>`,
  linkedin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>`,
  camera: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg>`,
  play: `<svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14"><polygon points="6,4 20,12 6,20"/></svg>`,
  arrowRight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14"><path d="M5 12h14M13 5l7 7-7 7"/></svg>`
};

document.addEventListener("DOMContentLoaded", () => {
  initHeaderAndNav();
  initHeroBackdrop();
  renderSocialLinks();
  renderJourneyTimeline();
  initTimelineScrubber();
  renderWorkGrid();
  initWorkFiltersAndAspect();
  renderToolkit();
  initContactSection();
  initTheaterModal();
  initScrollReveal();

  window.addEventListener("resize", () => previewEngine.resizeAll());
});

/* ==========================================================================
   HEADER, MOBILE DRAWER & SMOOTH NAV
   ========================================================================== */
function initHeaderAndNav() {
  const header = document.getElementById("site-header");
  const menuBtn = document.getElementById("mobile-menu-btn");
  const drawer = document.getElementById("mobile-drawer");
  const drawerClose = document.getElementById("mobile-drawer-close");

  const onScroll = () => {
    if (window.scrollY > 36) {
      header.classList.add("is-scrolled");
    } else {
      header.classList.remove("is-scrolled");
    }
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const toggleDrawer = (open) => {
    drawer.classList.toggle("is-open", open);
    drawer.setAttribute("aria-hidden", String(!open));
    document.body.style.overflow = open ? "hidden" : "";
  };

  menuBtn?.addEventListener("click", () => toggleDrawer(true));
  drawerClose?.addEventListener("click", () => toggleDrawer(false));
  drawer?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => toggleDrawer(false));
  });

  // Live subtle timecode ticker in hero telemetry
  const tcEl = document.getElementById("hero-timecode");
  if (tcEl) {
    let frame = 0;
    setInterval(() => {
      frame = (frame + 1) % (24 * 3600);
      const fps = frame % 24;
      const totalSec = Math.floor(frame / 24);
      const mins = Math.floor(totalSec / 60) % 60;
      const secs = totalSec % 60;
      tcEl.textContent = `REC · 00:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}:${String(fps).padStart(2, "0")}`;
    }, 1000 / 12);
  }
}

/* ==========================================================================
   HERO AMBIENT CANVAS & VIDEO HOOK
   ========================================================================== */
function initHeroBackdrop() {
  const heroVideo = document.getElementById("hero-video");
  const heroVisualVideo = document.getElementById("hero-visual-video");
  const spotifyFrame = document.getElementById("soundtrack-spotify");
  const bgmAudio = document.getElementById("hero-bgm-audio");
  const localAudioToggle = document.getElementById("local-audio-toggle");
  const localAudioInput = document.getElementById("local-audio-input");
  const soundtrackLabel = document.getElementById("soundtrack-label");

  if (PORTFOLIO_CONFIG.heroAmbientVideoSrc) {
    if (heroVideo) {
      heroVideo.src = PORTFOLIO_CONFIG.heroAmbientVideoSrc;
      heroVideo.muted = true;
      heroVideo.volume = 0;
      heroVideo.hidden = false;
      heroVideo.play().catch(() => {});
    }
    if (heroVisualVideo) {
      heroVisualVideo.src = PORTFOLIO_CONFIG.heroAmbientVideoSrc;
      heroVisualVideo.muted = true;
      heroVisualVideo.volume = 0;
      heroVisualVideo.play().catch(() => {});
    }
  }

  const st = PORTFOLIO_CONFIG.soundtrack;
  if (st) {
    if (soundtrackLabel) {
      soundtrackLabel.innerHTML = `BGM · <strong>${st.title}</strong> — ${st.artist}`;
    }
    if (spotifyFrame && st.spotifyEmbedUrl) {
      spotifyFrame.src = st.spotifyEmbedUrl;
    }
    if (st.localAudioSrc && bgmAudio && localAudioToggle) {
      bgmAudio.src = st.localAudioSrc;
      localAudioToggle.hidden = false;
    }
  }

  localAudioToggle?.addEventListener("click", () => {
    if (!bgmAudio) return;
    if (bgmAudio.paused) {
      bgmAudio.play().then(() => {
        localAudioToggle.textContent = "Pause Audio";
      }).catch(() => {});
    } else {
      bgmAudio.pause();
      localAudioToggle.textContent = "Play Audio";
    }
  });

  localAudioInput?.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file || !bgmAudio || !localAudioToggle) return;
    bgmAudio.src = URL.createObjectURL(file);
    localAudioToggle.hidden = false;
    if (spotifyFrame) spotifyFrame.hidden = true;
    bgmAudio.play().then(() => {
      localAudioToggle.textContent = "Pause Audio";
    }).catch(() => {});
    localAudioInput.value = "";
  });

  const canvas = document.getElementById("hero-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.max(rect.width * dpr, 640);
    canvas.height = Math.max(rect.height * dpr, 480);
  };
  resize();
  window.addEventListener("resize", resize);

  const particles = Array.from({ length: 28 }, (_, i) => ({
    x: Math.random(),
    y: Math.random(),
    r: 1 + Math.random() * 2.2,
    vx: (Math.random() - 0.5) * 0.00025,
    vy: (Math.random() - 0.5) * 0.0002,
    amber: i % 3 !== 0
  }));

  let rafId = null;
  const render = (now) => {
    const t = now * 0.0004;
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    // Soft drifting cinema light sweep
    const lx = w * (0.5 + 0.25 * Math.sin(t));
    const ly = h * (0.45 + 0.15 * Math.cos(t * 0.7));
    const g = ctx.createRadialGradient(lx, ly, 0, lx, ly, w * 0.45);
    g.addColorStop(0, "rgba(229, 169, 60, 0.12)");
    g.addColorStop(0.55, "rgba(45, 212, 191, 0.06)");
    g.addColorStop(1, "rgba(11, 11, 13, 0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    // Subtle film dust bokeh motes
    for (const p of particles) {
      p.x = (p.x + p.vx + 1) % 1;
      p.y = (p.y + p.vy + 1) % 1;
      ctx.beginPath();
      ctx.arc(p.x * w, p.y * h, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.amber ? "rgba(229, 169, 60, 0.24)" : "rgba(45, 212, 191, 0.2)";
      ctx.fill();
    }

    rafId = requestAnimationFrame(render);
  };

  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    rafId = requestAnimationFrame(render);
  }
}

/* ==========================================================================
   SOCIAL LINKS RENDERER
   ========================================================================== */
function renderSocialLinks() {
  const containers = [
    document.getElementById("hero-socials"),
    document.getElementById("footer-socials")
  ].filter(Boolean);

  const html = PORTFOLIO_CONFIG.socials
    .map(
      (s) => `
      <a class="social-pill" href="${s.url}" target="_blank" rel="noopener noreferrer" aria-label="${s.platform}: ${s.label}">
        ${ICONS[s.icon] || ""}
        <span>${s.label}</span>
      </a>`
    )
    .join("");

  containers.forEach((c) => {
    c.innerHTML = html;
  });
}

/* ==========================================================================
   THE CREATOR JOURNEY (HORIZONTAL TIMELINE + SCRUBBING)
   ========================================================================== */
function renderJourneyTimeline() {
  const track = document.getElementById("timeline-track");
  const pills = document.getElementById("chapter-pills");
  if (!track || !pills) return;

  pills.innerHTML = PORTFOLIO_CONFIG.journeyChapters
    .map(
      (ch, idx) => `
      <button type="button" class="chapter-pill ${idx === 0 ? "is-active" : ""}" data-chapter-idx="${idx}">
        <span class="ch-num">CH.${ch.number}</span>
        <span>${ch.title.split(" ")[0]} ${ch.title.split(" ")[1] || ""}</span>
      </button>`
    )
    .join("");

  track.innerHTML = PORTFOLIO_CONFIG.journeyChapters
    .map(
      (ch, idx) => `
      <article class="chapter-card ${idx === 0 ? "is-active" : ""}" data-chapter-idx="${idx}">
        <div>
          <div class="chapter-top">
            <span class="chapter-index">Chapter ${ch.number}</span>
            <span class="chapter-era">${ch.era}</span>
          </div>
          <h3 class="chapter-title">${ch.title}</h3>
          <p class="chapter-role">${ch.role}</p>
          <p class="chapter-desc">${ch.description}</p>
        </div>
        <div class="chapter-highlights">
          ${ch.highlights.map((tag, i) => `<span class="tag-chip ${i === 0 ? "tag-chip--accent" : ""}">${tag}</span>`).join("")}
        </div>
      </article>`
    )
    .join("");
}

function initTimelineScrubber() {
  const track = document.getElementById("timeline-track");
  const scrubber = document.getElementById("timeline-scrubber");
  const pillsContainer = document.getElementById("chapter-pills");
  const prevBtn = document.getElementById("timeline-prev");
  const nextBtn = document.getElementById("timeline-next");
  const scrubReadout = document.getElementById("scrubber-readout");
  if (!track || !scrubber) return;

  const cards = Array.from(track.querySelectorAll(".chapter-card"));
  const pills = Array.from(pillsContainer.querySelectorAll(".chapter-pill"));
  let activeIndex = 0;

  const updateActiveChapter = (idx) => {
    activeIndex = Math.max(0, Math.min(cards.length - 1, idx));
    cards.forEach((c, i) => c.classList.toggle("is-active", i === activeIndex));
    pills.forEach((p, i) => p.classList.toggle("is-active", i === activeIndex));
    if (scrubReadout) {
      scrubReadout.textContent = `CH 0${activeIndex + 1} / 0${cards.length}`;
    }
  };

  const syncScrubberFromScroll = () => {
    const maxScroll = Math.max(1, track.scrollWidth - track.clientWidth);
    const pct = Math.min(100, Math.max(0, (track.scrollLeft / maxScroll) * 100));
    scrubber.value = String(Math.round(pct));
    scrubber.style.setProperty("--scrub-pct", `${pct}%`);

    // Determine closest card to left edge
    let closestIdx = 0;
    let minDist = Infinity;
    cards.forEach((card, i) => {
      const dist = Math.abs(card.offsetLeft - track.scrollLeft - 24);
      if (dist < minDist) {
        minDist = dist;
        closestIdx = i;
      }
    });
    updateActiveChapter(closestIdx);
  };

  track.addEventListener("scroll", syncScrubberFromScroll, { passive: true });

  scrubber.addEventListener("input", () => {
    const pct = Number(scrubber.value);
    const maxScroll = Math.max(1, track.scrollWidth - track.clientWidth);
    track.scrollLeft = (pct / 100) * maxScroll;
    scrubber.style.setProperty("--scrub-pct", `${pct}%`);
  });

  const scrollToChapter = (idx) => {
    const target = cards[idx];
    if (!target) return;
    track.scrollTo({ left: target.offsetLeft - 8, behavior: "smooth" });
    updateActiveChapter(idx);
  };

  pills.forEach((pill) => {
    pill.addEventListener("click", () => {
      scrollToChapter(Number(pill.dataset.chapterIdx));
    });
  });

  prevBtn?.addEventListener("click", () => scrollToChapter(Math.max(0, activeIndex - 1)));
  nextBtn?.addEventListener("click", () => scrollToChapter(Math.min(cards.length - 1, activeIndex + 1)));

  // Mouse drag-to-scrub on horizontal track
  let isDown = false;
  let startX = 0;
  let scrollStart = 0;

  track.addEventListener("mousedown", (e) => {
    isDown = true;
    track.classList.add("is-dragging");
    startX = e.pageX - track.offsetLeft;
    scrollStart = track.scrollLeft;
  });

  window.addEventListener("mouseup", () => {
    if (!isDown) return;
    isDown = false;
    track.classList.remove("is-dragging");
  });

  track.addEventListener("mousemove", (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - track.offsetLeft;
    const walk = (x - startX) * 1.4;
    track.scrollLeft = scrollStart - walk;
  });

  syncScrubberFromScroll();
}

/* ==========================================================================
   FEATURED WORK GRID (FILTERS, 9:16 & 16:9 TOGGLE, HOVER PREVIEW)
   ========================================================================== */
function renderWorkGrid() {
  const grid = document.getElementById("work-grid");
  if (!grid) return;

  const allFilterBtn = document.getElementById("filter-all-btn");
  if (allFilterBtn) {
    allFilterBtn.textContent = `All Works (${PORTFOLIO_CONFIG.works.length})`;
  }

  grid.innerHTML = PORTFOLIO_CONFIG.works
    .map(
      (item) => {
        const badgeText = item.videoSrc
          ? "VIDEO READY"
          : item.instagramEmbedUrl
            ? "IG REEL · EMBED"
            : "PREVIEW REEL";
        const ctaText = item.instagramEmbedUrl && !item.videoSrc ? "Play Reel Embed" : "Open Director's Cut";
        return `
      <article class="work-card" data-id="${item.id}" data-category="${item.filterKey}" data-aspect="${item.defaultAspect}">
        <div class="work-media-shell">
          <div class="work-media-frame" role="button" tabindex="0" aria-label="Open ${item.title}">
            <canvas class="work-canvas" data-work-id="${item.id}"></canvas>
            <video class="work-video" muted loop playsinline webkit-playsinline preload="metadata" ${item.videoSrc ? `src="${withIosPosterFrame(item.videoSrc)}"` : ""}></video>
            <div class="work-media-overlay">
              <div class="work-overlay-top">
                <span class="work-badge">
                  <span class="play-indicator"></span>
                  <span class="badge-label">${badgeText}</span>
                </span>
                <div class="aspect-toggle-pill" role="group" aria-label="Aspect ratio toggle">
                  <button type="button" class="aspect-btn ${item.defaultAspect === "9:16" ? "is-active" : ""}" data-set-aspect="9:16">9:16</button>
                  <button type="button" class="aspect-btn ${item.defaultAspect === "16:9" ? "is-active" : ""}" data-set-aspect="16:9">16:9</button>
                </div>
              </div>
              <div class="work-overlay-bottom">
                <span class="work-timecode">${item.duration} · ${item.defaultAspect}</span>
                <button type="button" class="work-play-btn" aria-label="Play ${item.title} in Theater">
                  ${ICONS.play}
                </button>
              </div>
            </div>
          </div>
        </div>

        <div class="work-body">
          <div>
            <div class="work-cat-row">
              <span class="work-category">${item.category}</span>
              <span class="work-year">${item.year}</span>
            </div>
            <h3 class="work-title">${item.title}</h3>
          </div>

          <div class="work-tools">
            ${item.tools.map((tool, i) => `<span class="tag-chip ${i === 0 ? "tag-chip--teal" : ""}">${tool}</span>`).join("")}
          </div>

          <div class="work-breakdown">
            <div class="breakdown-item">
              <span class="breakdown-key">Concept</span>
              <span class="breakdown-val">${item.breakdown.concept}</span>
            </div>
            <div class="breakdown-item">
              <span class="breakdown-key">Editing Rhythm</span>
              <span class="breakdown-val">${item.breakdown.rhythm}</span>
            </div>
            <div class="breakdown-item">
              <span class="breakdown-key">Color &amp; Sound</span>
              <span class="breakdown-val">${item.breakdown.colorSound}</span>
            </div>
          </div>

          <div class="work-card-footer">
            <button type="button" class="btn-link-subtle open-modal-btn" data-work-id="${item.id}">
              <span>${ctaText}</span>
              ${ICONS.arrowRight}
            </button>
            ${
              item.instagramUrl
                ? `<a href="${item.instagramUrl}" target="_blank" rel="noopener noreferrer" class="btn-link-subtle" style="color: var(--accent-amber);">IG ↗</a>`
                : ""
            }
          </div>
        </div>
      </article>`;
      }
    )
    .join("");

  // Register canvas & hover-to-play behavior
  grid.querySelectorAll(".work-card").forEach((card) => {
    const id = card.dataset.id;
    const item = PORTFOLIO_CONFIG.works.find((w) => w.id === id);
    const canvas = card.querySelector(".work-canvas");
    const video = card.querySelector(".work-video");
    const mediaFrame = card.querySelector(".work-media-frame");
    const tcLabel = card.querySelector(".work-timecode");

    if (item?.videoSrc) {
      card.classList.add("has-video");
    }
    previewEngine.register(canvas, item);

    const startHoverPreview = () => {
      card.classList.add("is-playing");
      const activeSrc = localVideoOverrides.get(id) || item?.videoSrc;
      if (activeSrc && video) {
        const expectedSrc = withIosPosterFrame(activeSrc);
        if (video.getAttribute("src") !== expectedSrc) {
          video.setAttribute("src", expectedSrc);
        }
        card.classList.add("has-video");
        video.play().catch(() => {});
      } else {
        previewEngine.play(canvas);
      }
    };

    const stopHoverPreview = () => {
      card.classList.remove("is-playing");
      if (video && !video.paused) {
        video.pause();
      }
      previewEngine.pause(canvas);
    };

    mediaFrame.addEventListener("mouseenter", startHoverPreview);
    mediaFrame.addEventListener("mouseleave", stopHoverPreview);

    // Individual 9:16 / 16:9 toggle buttons
    card.querySelectorAll(".aspect-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const ratio = btn.dataset.setAspect;
        setCardAspectRatio(card, ratio, item, tcLabel);
        setTimeout(() => previewEngine.resizeAll(), 380);
      });
    });

    // Open Theater Modal on frame or button click
    mediaFrame.addEventListener("click", (e) => {
      if (e.target.closest(".aspect-toggle-pill")) return;
      openTheaterModal(item, card.dataset.aspect);
    });
    mediaFrame.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openTheaterModal(item, card.dataset.aspect);
      }
    });
    card.querySelector(".open-modal-btn")?.addEventListener("click", () => {
      openTheaterModal(item, card.dataset.aspect);
    });
  });
}

function setCardAspectRatio(card, ratio, item, tcLabel) {
  card.dataset.aspect = ratio;
  card.querySelectorAll(".aspect-btn").forEach((b) => {
    b.classList.toggle("is-active", b.dataset.setAspect === ratio);
  });
  if (tcLabel && item) {
    tcLabel.textContent = `${item.duration} · ${ratio}`;
  }
}

function initWorkFiltersAndAspect() {
  const filterBtns = document.querySelectorAll("#work-filters .filter-btn");
  const globalAspectBtns = document.querySelectorAll("#global-aspect-toggle .aspect-global-btn");
  const cards = document.querySelectorAll(".work-card");

  filterBtns.forEach((btn) => {
    const key = btn.dataset.filter;
    if (key !== "all") {
      const hasItems = PORTFOLIO_CONFIG.works.some((w) => w.filterKey === key);
      btn.hidden = !hasItems;
    }

    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      const filter = btn.dataset.filter;

      cards.forEach((card) => {
        const show = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !show);
      });
      setTimeout(() => previewEngine.resizeAll(), 60);
    });
  });

  globalAspectBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      globalAspectBtns.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      const mode = btn.dataset.globalAspect;

      cards.forEach((card) => {
        const item = PORTFOLIO_CONFIG.works.find((w) => w.id === card.dataset.id);
        const ratio = mode === "native" ? item.defaultAspect : mode;
        const tcLabel = card.querySelector(".work-timecode");
        setCardAspectRatio(card, ratio, item, tcLabel);
      });
      setTimeout(() => previewEngine.resizeAll(), 380);
    });
  });
}

/* ==========================================================================
   CREATOR TOOLKIT & HYBRID AI WORKFLOW
   ========================================================================== */
function renderToolkit() {
  const pillarsEl = document.getElementById("toolkit-pillars");
  const stepsEl = document.getElementById("pipeline-steps");
  const detailTitle = document.getElementById("pipeline-detail-title");
  const detailText = document.getElementById("pipeline-detail-text");
  const detailOutput = document.getElementById("pipeline-detail-output");

  if (pillarsEl) {
    pillarsEl.innerHTML = PORTFOLIO_CONFIG.toolkitPillars
      .map(
        (p) => `
        <div class="pillar-card">
          <div class="pillar-head">
            <h3 class="pillar-title">${p.title}</h3>
            <span class="pillar-badge">${p.badge}</span>
          </div>
          <p class="pillar-desc">${p.description}</p>
          <div class="pillar-tools">
            ${p.tools.map((t) => `<span class="tag-chip">${t}</span>`).join("")}
          </div>
        </div>`
      )
      .join("");
  }

  if (stepsEl) {
    stepsEl.innerHTML = PORTFOLIO_CONFIG.pipelineSteps
      .map(
        (st, idx) => `
        <button type="button" class="pipeline-step ${idx === 0 ? "is-active" : ""}" data-step-idx="${idx}">
          <div class="pipeline-step-left">
            <span class="step-num">${st.step}</span>
            <span class="step-name">${st.name}</span>
          </div>
          <span class="step-tag">${st.tag}</span>
        </button>`
      )
      .join("");

    const selectStep = (idx) => {
      const step = PORTFOLIO_CONFIG.pipelineSteps[idx];
      if (!step) return;
      stepsEl.querySelectorAll(".pipeline-step").forEach((el, i) => {
        el.classList.toggle("is-active", i === idx);
      });
      if (detailTitle) detailTitle.textContent = step.title;
      if (detailText) detailText.textContent = step.description;
      if (detailOutput) detailOutput.textContent = step.output;
    };

    stepsEl.querySelectorAll(".pipeline-step").forEach((btn) => {
      btn.addEventListener("click", () => selectStep(Number(btn.dataset.stepIdx)));
    });
    selectStep(0);
  }
}

/* ==========================================================================
   THEATER / SHOWREEL MODAL + LOCAL VIDEO DROP-IN TESTER
   ========================================================================== */
let currentModalItem = null;

function initTheaterModal() {
  const modal = document.getElementById("theater-modal");
  const closeBtn = document.getElementById("modal-close");
  const watchShowreelBtn = document.getElementById("watch-showreel-btn");
  const headerShowreelBtn = document.getElementById("header-showreel-btn");
  const modalAspectBtns = document.querySelectorAll("#modal-aspect-toggle .aspect-btn");
  const modalStage = document.getElementById("modal-stage");
  const modalCanvas = document.getElementById("modal-canvas");
  const modalVideo = document.getElementById("modal-video");
  const modalEmbed = document.getElementById("modal-embed");
  const fileInput = document.getElementById("local-video-input");

  const closeModal = () => {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    previewEngine.pause(modalCanvas);
    if (modalVideo) {
      modalVideo.pause();
    }
    if (modalEmbed) {
      modalEmbed.hidden = true;
      modalEmbed.removeAttribute("src");
    }
  };

  closeBtn?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("is-open")) {
      closeModal();
    }
  });

  watchShowreelBtn?.addEventListener("click", () => {
    openTheaterModal(PORTFOLIO_CONFIG.showreel, PORTFOLIO_CONFIG.showreel.defaultAspect);
  });
  headerShowreelBtn?.addEventListener("click", () => {
    openTheaterModal(PORTFOLIO_CONFIG.showreel, PORTFOLIO_CONFIG.showreel.defaultAspect);
  });

  modalAspectBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const ratio = btn.dataset.modalAspect;
      modalStage.dataset.aspect = ratio;
      modalAspectBtns.forEach((b) => b.classList.toggle("is-active", b.dataset.modalAspect === ratio));
      setTimeout(() => previewEngine.resizeAll(), 320);
    });
  });

  // Instant local video preview loader (works before files are even copied to assets/videos/)
  const applyLocalVideoFile = (file) => {
    if (!file || !currentModalItem) return;
    const blobUrl = URL.createObjectURL(file);
    localVideoOverrides.set(currentModalItem.id, blobUrl);

    modalVideo.src = blobUrl;
    modalVideo.hidden = false;
    modalVideo.play().catch(() => {});
    if (modalEmbed) {
      modalEmbed.hidden = true;
      modalEmbed.removeAttribute("src");
    }
    previewEngine.pause(modalCanvas);

    // Also update corresponding grid card so hover preview plays it immediately
    const card = document.querySelector(`.work-card[data-id="${currentModalItem.id}"]`);
    if (card) {
      const cardVideo = card.querySelector(".work-video");
      const badgeLabel = card.querySelector(".badge-label");
      if (cardVideo) cardVideo.src = blobUrl;
      if (badgeLabel) badgeLabel.textContent = "LOCAL PREVIEW";
      card.classList.add("has-video");
    }
  };

  fileInput?.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (file) applyLocalVideoFile(file);
    fileInput.value = "";
  });

  modalStage?.addEventListener("dragover", (e) => {
    e.preventDefault();
    modalStage.style.borderColor = "#E5A93C";
  });
  modalStage?.addEventListener("dragleave", () => {
    modalStage.style.borderColor = "";
  });
  modalStage?.addEventListener("drop", (e) => {
    e.preventDefault();
    modalStage.style.borderColor = "";
    const file = e.dataTransfer?.files?.[0];
    if (file && file.type.startsWith("video/")) {
      applyLocalVideoFile(file);
    }
  });
}

function openTheaterModal(item, aspectRatio = "16:9") {
  if (!item) return;
  currentModalItem = item;

  const modal = document.getElementById("theater-modal");
  const modalStage = document.getElementById("modal-stage");
  const modalCanvas = document.getElementById("modal-canvas");
  const modalVideo = document.getElementById("modal-video");
  const modalEmbed = document.getElementById("modal-embed");
  const modalIgLink = document.getElementById("modal-ig-link");

  document.getElementById("modal-category").textContent = `${item.category} · ${item.duration}`;
  document.getElementById("modal-title").textContent = item.title;
  document.getElementById("modal-tools").innerHTML = item.tools
    .map((t, i) => `<span class="tag-chip ${i === 0 ? "tag-chip--amber" : ""}">${t}</span>`)
    .join("");
  document.getElementById("modal-concept").textContent = item.breakdown.concept;
  document.getElementById("modal-rhythm").textContent = item.breakdown.rhythm;
  document.getElementById("modal-colorsound").textContent = item.breakdown.colorSound;

  if (modalIgLink) {
    if (item.instagramUrl) {
      modalIgLink.href = item.instagramUrl;
      modalIgLink.hidden = false;
    } else {
      modalIgLink.hidden = true;
      modalIgLink.href = "#";
    }
  }

  modalStage.dataset.aspect = aspectRatio;
  document.querySelectorAll("#modal-aspect-toggle .aspect-btn").forEach((b) => {
    b.classList.toggle("is-active", b.dataset.modalAspect === aspectRatio);
  });

  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";

  const activeSrc = localVideoOverrides.get(item.id) || item.videoSrc;
  if (activeSrc) {
    if (modalEmbed) {
      modalEmbed.hidden = true;
      modalEmbed.removeAttribute("src");
    }
    modalVideo.src = activeSrc;
    modalVideo.hidden = false;
    modalVideo.play().catch(() => {});
    previewEngine.pause(modalCanvas);
  } else if (item.instagramEmbedUrl && modalEmbed) {
    modalVideo.hidden = true;
    modalVideo.removeAttribute("src");
    previewEngine.pause(modalCanvas);
    modalEmbed.src = item.instagramEmbedUrl;
    modalEmbed.hidden = false;
  } else {
    if (modalEmbed) {
      modalEmbed.hidden = true;
      modalEmbed.removeAttribute("src");
    }
    modalVideo.hidden = true;
    modalVideo.removeAttribute("src");
    previewEngine.register(modalCanvas, item);
    previewEngine.play(modalCanvas);
  }
}

/* ==========================================================================
   CONTACT & COLLABORATION INQUIRY FORM
   ========================================================================== */
function initContactSection() {
  const copyBtn = document.getElementById("copy-email-btn");
  const scopeChips = document.querySelectorAll("#scope-chips .scope-chip");
  const form = document.getElementById("collab-form");
  const statusEl = document.getElementById("form-status");
  let selectedScope = "Brand Reels";

  copyBtn?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_CONFIG.email);
      copyBtn.textContent = "Copied!";
      setTimeout(() => (copyBtn.textContent = "Copy Email"), 2000);
    } catch {
      copyBtn.textContent = PORTFOLIO_CONFIG.email;
    }
  });

  scopeChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      scopeChips.forEach((c) => c.classList.remove("is-selected"));
      chip.classList.add("is-selected");
      selectedScope = chip.dataset.scope;
    });
  });

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("collab-name").value.trim();
    const email = document.getElementById("collab-email").value.trim();
    const brief = document.getElementById("collab-brief").value.trim();

    if (!name || !email || !brief) {
      statusEl.style.color = "#E5A93C";
      statusEl.textContent = "Please fill in your name, email, and project brief.";
      return;
    }

    const subject = encodeURIComponent(`[Portfolio Inquiry: ${selectedScope}] from ${name}`);
    const body = encodeURIComponent(
      `Hi Adil,\n\nProject Scope: ${selectedScope}\nFrom: ${name} (${email})\n\nBrief:\n${brief}\n`
    );

    statusEl.style.color = "#2DD4BF";
    statusEl.textContent = `Opening your email client to send directly to ${PORTFOLIO_CONFIG.email}...`;

    window.location.href = `mailto:${PORTFOLIO_CONFIG.email}?subject=${subject}&body=${body}`;
  });
}

/* ==========================================================================
   SCROLL REVEAL OBSERVER
   ========================================================================== */
function initScrollReveal() {
  const reveals = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    reveals.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  reveals.forEach((el) => obs.observe(el));
}
})();
