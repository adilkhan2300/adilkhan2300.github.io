/**
 * CINEMA PREVIEW ENGINE
 * Renders crisp, atmospheric film-frame previews on HTML5 Canvas for
 * placeholder reels until real .mp4/.webm files are linked in portfolio-data.js.
 * Zero idle overhead: renders a static graded poster frame at rest and animates
 * smoothly only when hovered or open in the Theater modal.
 */

window.CinemaPreviewEngine = class CinemaPreviewEngine {
  constructor() {
    this.instances = new Map();
  }

  register(canvas, config) {
    if (!canvas) return;
    const state = {
      canvas,
      ctx: canvas.getContext("2d"),
      config,
      playing: false,
      rafId: null,
      phase: Math.random() * 10,
      startTime: performance.now()
    };
    this.instances.set(canvas, state);
    this.resizeCanvas(state);
    this.drawFrame(state, 0);
    return state;
  }

  resizeCanvas(state) {
    const { canvas } = state;
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(Math.round(rect.width * dpr), 320);
    const h = Math.max(Math.round(rect.height * dpr), 180);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
  }

  resizeAll() {
    for (const state of this.instances.values()) {
      this.resizeCanvas(state);
      if (!state.playing) {
        this.drawFrame(state, state.phase);
      }
    }
  }

  play(canvas) {
    const state = this.instances.get(canvas);
    if (!state || state.playing) return;
    state.playing = true;
    state.startTime = performance.now();

    const loop = (now) => {
      if (!state.playing) return;
      this.resizeCanvas(state);
      const elapsed = (now - state.startTime) / 1000;
      this.drawFrame(state, state.phase + elapsed);
      state.rafId = requestAnimationFrame(loop);
    };
    state.rafId = requestAnimationFrame(loop);
  }

  pause(canvas) {
    const state = this.instances.get(canvas);
    if (!state) return;
    state.playing = false;
    if (state.rafId) {
      cancelAnimationFrame(state.rafId);
      state.rafId = null;
    }
  }

  drawFrame(state, t) {
    const { canvas, ctx, config, playing } = state;
    const w = canvas.width;
    const h = canvas.height;
    const { primary, secondary, accent } = config.palette || {
      primary: "#E5A93C",
      secondary: "#2DD4BF",
      accent: "#F5F2EB"
    };

    ctx.clearRect(0, 0, w, h);

    // 1. Deep Obsidian Base
    ctx.fillStyle = "#08080B";
    ctx.fillRect(0, 0, w, h);

    // 2. Moving Anamorphic Cinema Light Orbs
    const orb1X = w * (0.28 + 0.22 * Math.sin(t * 0.7));
    const orb1Y = h * (0.38 + 0.18 * Math.cos(t * 0.55));
    const grad1 = ctx.createRadialGradient(orb1X, orb1Y, 0, orb1X, orb1Y, Math.max(w, h) * 0.65);
    grad1.addColorStop(0, this.hexToRgba(primary, playing ? 0.36 : 0.24));
    grad1.addColorStop(1, "rgba(8,8,11,0)");
    ctx.fillStyle = grad1;
    ctx.fillRect(0, 0, w, h);

    const orb2X = w * (0.72 + 0.18 * Math.cos(t * 0.6));
    const orb2Y = h * (0.65 + 0.16 * Math.sin(t * 0.8));
    const grad2 = ctx.createRadialGradient(orb2X, orb2Y, 0, orb2X, orb2Y, Math.max(w, h) * 0.58);
    grad2.addColorStop(0, this.hexToRgba(secondary, playing ? 0.32 : 0.2));
    grad2.addColorStop(1, "rgba(8,8,11,0)");
    ctx.fillStyle = grad2;
    ctx.fillRect(0, 0, w, h);

    // 3. Style-specific Geometric Cinema Choreography
    const style = config.previewStyle || "neural-anamorphic";
    ctx.save();
    if (style === "kinetic-bars" || style === "split-prism") {
      const bars = 14;
      const barW = w / bars;
      for (let i = 0; i < bars; i++) {
        const wave = 0.25 + 0.55 * Math.abs(Math.sin(t * 2.4 + i * 0.55));
        const bh = h * wave * 0.42;
        ctx.fillStyle = i % 2 === 0 ? this.hexToRgba(primary, 0.16) : this.hexToRgba(secondary, 0.14);
        ctx.fillRect(i * barW + 2, (h - bh) / 2, barW - 4, bh);
      }
    } else if (style === "aperture-film" || style === "bokeh-drift") {
      const cx = w * 0.5 + Math.sin(t * 0.6) * w * 0.04;
      const cy = h * 0.5 + Math.cos(t * 0.5) * h * 0.04;
      for (let r = 1; r <= 4; r++) {
        ctx.beginPath();
        const radius = Math.min(w, h) * (0.12 * r + (playing ? 0.015 * Math.sin(t * 1.8 + r) : 0));
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.strokeStyle = this.hexToRgba(r % 2 === 0 ? primary : accent, 0.22 - r * 0.035);
        ctx.lineWidth = Math.max(1, w * 0.0025);
        ctx.stroke();
      }
    } else {
      // Horizon sweep / anamorphic scanline flare
      const flareY = h * (0.48 + 0.08 * Math.sin(t * 0.9));
      const flare = ctx.createLinearGradient(0, flareY - 18, 0, flareY + 18);
      flare.addColorStop(0, "rgba(0,0,0,0)");
      flare.addColorStop(0.5, this.hexToRgba(secondary, playing ? 0.32 : 0.18));
      flare.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = flare;
      ctx.fillRect(0, flareY - 18, w, 36);

      // Subtle wireframe perspective horizon
      ctx.strokeStyle = this.hexToRgba(accent, 0.08);
      ctx.lineWidth = 1;
      for (let i = -3; i <= 3; i++) {
        ctx.beginPath();
        ctx.moveTo(w * 0.5 + i * (w * 0.08), flareY);
        ctx.lineTo(w * 0.5 + i * (w * 0.28), h);
        ctx.stroke();
      }
    }
    ctx.restore();

    // 4. Rule-of-Thirds & Anamorphic Safe Guides
    ctx.save();
    ctx.strokeStyle = "rgba(245, 242, 235, 0.06)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(w / 3, 0);
    ctx.lineTo(w / 3, h);
    ctx.moveTo((w * 2) / 3, 0);
    ctx.lineTo((w * 2) / 3, h);
    ctx.moveTo(0, h / 3);
    ctx.lineTo(w, h / 3);
    ctx.moveTo(0, (h * 2) / 3);
    ctx.lineTo(w, (h * 2) / 3);
    ctx.stroke();

    // Center crosshair
    const cx = w / 2;
    const cy = h / 2;
    ctx.strokeStyle = this.hexToRgba(accent, 0.26);
    ctx.beginPath();
    ctx.moveTo(cx - 10, cy);
    ctx.lineTo(cx + 10, cy);
    ctx.moveTo(cx, cy - 10);
    ctx.lineTo(cx, cy + 10);
    ctx.stroke();
    ctx.restore();

    // 5. Center Title Watermark & Placeholder Reel Prompt
    ctx.save();
    ctx.textAlign = "center";
    ctx.fillStyle = "rgba(245, 242, 235, 0.78)";
    const fontSize = Math.max(12, Math.round(w * 0.032));
    ctx.font = `500 ${fontSize}px "Plus Jakarta Sans", sans-serif`;
    ctx.fillText(playing ? "PREVIEW REEL · READY FOR VIDEO" : "HOVER TO PREVIEW · DROP .MP4", cx, cy + fontSize * 1.9);

    // Animated progress scan bar when playing
    if (playing) {
      const progress = (t * 0.22) % 1;
      ctx.fillStyle = "rgba(245, 242, 235, 0.14)";
      ctx.fillRect(w * 0.2, h * 0.84, w * 0.6, 3);
      ctx.fillStyle = primary;
      ctx.fillRect(w * 0.2, h * 0.84, w * 0.6 * progress, 3);
    }
    ctx.restore();
  }

  hexToRgba(hex, alpha) {
    const clean = hex.replace("#", "");
    const num = parseInt(clean, 16);
    const r = (num >> 16) & 255;
    const g = (num >> 8) & 255;
    const b = num & 255;
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }
}
