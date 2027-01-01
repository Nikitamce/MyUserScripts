/**
 * Realistic Paper/Canvas Burn Reveal Engine for Translate by Nikitamce
 * -------------------------------------------------------------------
 * - Hover 0.0s -> 1.0s: calm
 * - Hover 1.0s -> 3.0s: subtle smoldering ember glow & rare sparks under bottom-left EN logo
 * - Hover 3.0s+: organic FBM fractal burn sweeps diagonally from bottom-left (eating EN poster + EN logo)
 *   to reveal the RU poster + bottom-right RU logo underneath!
 * - Mouse leave: smooth reverse reformation ("заживление из пепла") back to EN poster + EN logo.
 * - Uses GPU WebGL fragment shader + Canvas2D flying sparks on HTTP/HTTPS, with an automatic
 *   zero-taint CSS mask + Canvas2D sparks fallback on file:// or when WebGL is unavailable.
 */
(() => {
  "use strict";

  const SMOLDER_START_MS = 1000;
  const IGNITE_AT_MS = 3000;
  const BURN_DURATION_MS = 1650;
  const HEAL_DURATION_MS = 900;

  const VERT_SRC = `
    attribute vec2 a_pos;
    varying vec2 v_uv;
    void main() {
      v_uv = a_pos * 0.5 + 0.5;
      v_uv.y = 1.0 - v_uv.y;
      gl_Position = vec4(a_pos, 0.0, 1.0);
    }
  `;

  const FRAG_SRC = `
    precision mediump float;
    varying vec2 v_uv;
    uniform sampler2D u_tex;
    uniform float u_progress;   // 0.0 = intact EN, 1.0 = fully burned away
    uniform float u_smolder;    // 0.0 .. 1.0 during 1s..3s anticipation
    uniform float u_time;
    uniform vec2 u_res;

    float hash(vec2 p) {
      p = fract(p * vec2(123.34, 456.21));
      p += dot(p, p + 45.32);
      return fract(p.x * p.y);
    }

    float noise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      float a = hash(i);
      float b = hash(i + vec2(1.0, 0.0));
      float c = hash(i + vec2(0.0, 1.0));
      float d = hash(i + vec2(1.0, 1.0));
      return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
    }

    float fbm(vec2 p) {
      float v = 0.0;
      float amp = 0.5;
      for (int i = 0; i < 5; i++) {
        v += amp * noise(p);
        p = p * 2.06 + vec2(1.7, 9.2);
        amp *= 0.5;
      }
      return v;
    }

    void main() {
      vec4 tex = texture2D(u_tex, v_uv);

      // Aspect-corrected coordinates for organic burn front originating from bottom-left (0.08, 0.90)
      vec2 aspect = vec2(u_res.x / max(u_res.y, 1.0), 1.0);
      vec2 origin = vec2(0.08, 0.90);
      float dist = length((v_uv - origin) * aspect) / length(vec2(1.0, 1.0) * aspect);

      float n1 = fbm(v_uv * vec2(5.2, 4.2) + vec2(0.0, -u_time * 0.06));
      float n2 = fbm(v_uv * vec2(13.5, 11.5) - vec2(u_time * 0.14, u_time * 0.2));
      float organic = dist * 0.78 + n1 * 0.28 + n2 * 0.09;

      // Subtle smolder ember warming up in bottom-left corner between 1s and 3s
      if (u_progress <= 0.001) {
        if (u_smolder > 0.001) {
          float spot = exp(-length((v_uv - origin) * aspect) * 5.2);
          float pulse = 0.72 + 0.28 * sin(u_time * 6.5 + n2 * 5.0);
          float glow = spot * u_smolder * pulse * (0.65 + 0.55 * n1);
          vec3 emberCol = mix(vec3(0.95, 0.25, 0.04), vec3(1.0, 0.78, 0.25), clamp(glow * 1.4, 0.0, 1.0));
          tex.rgb = mix(tex.rgb, tex.rgb * 0.65 + emberCol * 1.15, clamp(glow * 0.85, 0.0, 0.85));
        }
        gl_FragColor = tex;
        return;
      }

      // Map progress 0..1 across full organic field (max ~1.22)
      float threshold = mix(-0.10, 1.24, u_progress);
      float edge = organic - threshold;

      // Already burned completely -> transparent hole revealing RU poster + RU logo underneath!
      if (edge < 0.0) {
        discard;
      }

      // Frontier bands:
      // 0.00 .. 0.032 : incandescent white-gold -> blazing orange-red flame edge
      // 0.032 .. 0.085 : dark charred paper rim with glowing veins
      // 0.085 .. 0.15  : warm heat-singed paper darkening
      float flameBand = 1.0 - smoothstep(0.0, 0.042, edge);
      float charBand  = (1.0 - smoothstep(0.025, 0.11, edge)) * smoothstep(0.0, 0.025, edge);
      float singeBand = (1.0 - smoothstep(0.08, 0.18, edge)) * smoothstep(0.03, 0.08, edge);

      vec3 col = tex.rgb;
      // Singed sepia darkening ahead of the fire
      col = mix(col, col * vec3(0.45, 0.28, 0.16), singeBand * 0.7);
      // Charred black carbon rim with flickering molten cracks
      float cracks = smoothstep(0.54, 0.78, n2);
      vec3 charCol = mix(vec3(0.06, 0.03, 0.02), vec3(0.95, 0.32, 0.05), cracks * 0.7);
      col = mix(col, charCol, charBand * 0.94);

      // Blazing molten flame edge right at the dissolve frontier
      float coreHeat = 1.0 - smoothstep(0.0, 0.017, edge);
      vec3 fireCol = mix(vec3(1.0, 0.26, 0.02), vec3(1.0, 0.95, 0.65), coreHeat);
      col = mix(col, fireCol * 1.35, flameBand);

      float alpha = smoothstep(0.0, 0.008, edge) * tex.a;
      gl_FragColor = vec4(col, alpha);
    }
  `;

  function parseObjectPosition(posStr) {
    const parts = String(posStr || "50% 30%").trim().split(/\s+/);
    const toRatio = (v, def) => {
      if (!v) return def;
      if (v.endsWith("%")) return parseFloat(v) / 100;
      if (v === "left" || v === "top") return 0;
      if (v === "right" || v === "bottom") return 1;
      return def;
    };
    return [toRatio(parts[0], 0.5), toRatio(parts[1], 0.3)];
  }

  /**
   * Draws an exact visual snapshot of the EN cover + dark scrim + bottom-left EN logo
   * onto a 2D canvas so WebGL burns BOTH the EN poster and EN logo together seamlessly.
   */
  function buildEnSnapshotCanvas(mediaEl, dpr) {
    const rect = mediaEl.getBoundingClientRect();
    const w = Math.max(2, Math.round(rect.width * dpr));
    const h = Math.max(2, Math.round(rect.height * dpr));

    const snap = document.createElement("canvas");
    snap.width = w;
    snap.height = h;
    const ctx = snap.getContext("2d");
    if (!ctx) return null;

    const coverImg = mediaEl.querySelector(".card-cover--en");
    if (!coverImg || !coverImg.complete || coverImg.naturalWidth === 0) return null;

    // 1. Replicate CSS object-fit: cover + object-position
    const iw = coverImg.naturalWidth;
    const ih = coverImg.naturalHeight;
    const scale = Math.max(w / iw, h / ih);
    const dw = iw * scale;
    const dh = ih * scale;
    const [px, py] = parseObjectPosition(
      getComputedStyle(coverImg).objectPosition || mediaEl.style.getPropertyValue("--cover-pos")
    );
    const dx = (w - dw) * px;
    const dy = (h - dh) * py;
    ctx.drawImage(coverImg, dx, dy, dw, dh);

    // 2. Replicate .card-media-scrim gradient
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, "rgba(8, 10, 16, 0.34)");
    grad.addColorStop(0.4, "rgba(8, 10, 16, 0.0)");
    grad.addColorStop(1, "rgba(8, 10, 16, 0.88)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // 3. Replicate bottom-left EN cutout logo in exact screen coordinates
    const logoImg = mediaEl.querySelector(".card-game-logo--en");
    if (logoImg && logoImg.complete && logoImg.naturalWidth > 0) {
      const lRect = logoImg.getBoundingClientRect();
      const lx = (lRect.left - rect.left) * dpr;
      const ly = (lRect.top - rect.top) * dpr;
      const lw = lRect.width * dpr;
      const lh = lRect.height * dpr;
      if (lw > 2 && lh > 2) {
        ctx.save();
        ctx.shadowColor = "rgba(0, 0, 0, 0.78)";
        ctx.shadowBlur = 14 * dpr;
        ctx.shadowOffsetY = 5 * dpr;
        ctx.drawImage(logoImg, lx, ly, lw, lh);
        ctx.restore();
      }
    }

    // Probe canvas taint (file:// or cross-origin without CORS throws here)
    try {
      ctx.getImageData(0, 0, 1, 1);
    } catch {
      return null;
    }
    return snap;
  }

  function createWebGLRenderer(canvas) {
    const gl =
      canvas.getContext("webgl", { alpha: true, premultipliedAlpha: false, antialias: true }) ||
      canvas.getContext("experimental-webgl", { alpha: true, premultipliedAlpha: false });
    if (!gl) return null;

    const compile = (type, src) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) return null;
      return s;
    };

    const vs = compile(gl.VERTEX_SHADER, VERT_SRC);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG_SRC);
    if (!vs || !fs) return null;

    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const aPos = gl.getAttribLocation(prog, "a_pos");
    const uTex = gl.getUniformLocation(prog, "u_tex");
    const uProgress = gl.getUniformLocation(prog, "u_progress");
    const uSmolder = gl.getUniformLocation(prog, "u_smolder");
    const uTime = gl.getUniformLocation(prog, "u_time");
    const uRes = gl.getUniformLocation(prog, "u_res");

    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

    return {
      upload(sourceCanvas) {
        canvas.width = sourceCanvas.width;
        canvas.height = sourceCanvas.height;
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, sourceCanvas);
      },
      draw(progress, smolder, timeSec) {
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.useProgram(prog);
        gl.bindBuffer(gl.ARRAY_BUFFER, buf);
        gl.enableVertexAttribArray(aPos);
        gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.uniform1i(uTex, 0);
        gl.uniform1f(uProgress, progress);
        gl.uniform1f(uSmolder, smolder);
        gl.uniform1f(uTime, timeSec);
        gl.uniform2f(uRes, canvas.width, canvas.height);
        gl.drawArrays(gl.TRIANGLES, 0, 6);
      },
      destroy() {
        gl.deleteTexture(tex);
        gl.deleteBuffer(buf);
        gl.deleteProgram(prog);
      },
    };
  }

  class BurnCardController {
    constructor(cardEl, mediaEl) {
      this.cardEl = cardEl;
      this.mediaEl = mediaEl;
      this.enLayer = mediaEl.querySelector(".burn-en-layer");
      this.ruLogoWrap = mediaEl.querySelector(".card-logo-wrap--ru");

      this.glCanvas = null;
      this.glRenderer = null;
      this.sparkCanvas = null;
      this.sparkCtx = null;

      this.mode = "idle"; // idle | smoldering | burning | burned | healing
      this.hovering = false;
      this.hoverStart = 0;
      this.phaseStart = 0;
      this.progress = 0; // 0 = EN, 1 = RU
      this.smolder = 0;
      this.sparks = [];
      this.rafId = null;
      this.useWebGL = false;
      this.lastFrame = 0;

      this._onEnter = this.onEnter.bind(this);
      this._onLeave = this.onLeave.bind(this);
      this.mediaEl.addEventListener("pointerenter", this._onEnter);
      this.mediaEl.addEventListener("pointerleave", this._onLeave);
    }

    ensureCanvases() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = this.mediaEl.getBoundingClientRect();

      if (!this.sparkCanvas) {
        this.sparkCanvas = document.createElement("canvas");
        this.sparkCanvas.className = "burn-spark-canvas";
        this.sparkCanvas.setAttribute("aria-hidden", "true");
        this.mediaEl.appendChild(this.sparkCanvas);
        this.sparkCtx = this.sparkCanvas.getContext("2d");
      }
      const sw = Math.max(2, Math.round(rect.width * dpr));
      const sh = Math.max(2, Math.round(rect.height * dpr));
      if (this.sparkCanvas.width !== sw || this.sparkCanvas.height !== sh) {
        this.sparkCanvas.width = sw;
        this.sparkCanvas.height = sh;
      }

      // Attempt WebGL snapshot (gracefully falls back to CSS mask on file://)
      const snap = buildEnSnapshotCanvas(this.mediaEl, dpr);
      if (snap) {
        if (!this.glCanvas) {
          this.glCanvas = document.createElement("canvas");
          this.glCanvas.className = "burn-webgl-canvas";
          this.glCanvas.setAttribute("aria-hidden", "true");
          this.mediaEl.insertBefore(this.glCanvas, this.sparkCanvas);
          this.glRenderer = createWebGLRenderer(this.glCanvas);
        }
        if (this.glRenderer) {
          this.glRenderer.upload(snap);
          this.useWebGL = true;
          return;
        }
      }
      this.useWebGL = false;
    }

    onEnter(e) {
      if (e.pointerType === "touch") return;
      this.hovering = true;
      const now = performance.now();

      if (this.mode === "burned") return;

      if (this.mode === "healing" && this.progress > 0.05) {
        // Resume burning forward from current progress
        this.mode = "burning";
        this.phaseStart = now - this.progress * BURN_DURATION_MS;
        this.startLoop();
        return;
      }

      this.mode = "smoldering";
      this.hoverStart = now;
      this.smolder = 0;
      this.startLoop();
    }

    onLeave(e) {
      if (e.pointerType === "touch") return;
      this.hovering = false;
      const now = performance.now();

      if (this.mode === "idle") return;

      if (this.mode === "smoldering" && this.progress <= 0.001) {
        // Cool off smolder gently
        this.mode = "cooling";
        this.phaseStart = now;
        this.startLoop();
        return;
      }

      // Smooth reverse ash-healing back to EN!
      this.mode = "healing";
      this.phaseStart = now - (1 - this.progress) * HEAL_DURATION_MS;
      this.cardEl.dataset.burned = "false";
      this.startLoop();
    }

    spawnSpark(w, h, alongFront) {
      if (this.sparks.length > 75) return;
      let sx, sy;
      if (alongFront) {
        // Spawn sparks along the advancing diagonal arc from bottom-left (0.08, 0.90)
        const angle = -Math.PI * 0.55 + Math.random() * Math.PI * 0.65;
        const maxR = Math.hypot(w, h) * 1.08;
        const r = Math.max(12, this.progress * maxR + (Math.random() - 0.5) * 26);
        sx = w * 0.08 + Math.cos(angle) * r;
        sy = h * 0.90 + Math.sin(angle) * r;
      } else {
        // Rare ember sparks rising from bottom-left EN logo during smolder
        sx = w * (0.04 + Math.random() * 0.24);
        sy = h * (0.76 + Math.random() * 0.20);
      }

      if (sx < -20 || sx > w + 20 || sy < -20 || sy > h + 20) return;

      const life = 0.45 + Math.random() * 0.65;
      this.sparks.push({
        x: sx,
        y: sy,
        vx: (Math.random() - 0.32) * 48,
        vy: -(45 + Math.random() * 95),
        size: 1.4 + Math.random() * 2.8,
        life,
        maxLife: life,
        hot: Math.random() > 0.28,
      });
    }

    updateAndDrawSparks(dt) {
      if (!this.sparkCtx || !this.sparkCanvas) return;
      const ctx = this.sparkCtx;
      const w = this.sparkCanvas.width;
      const h = this.sparkCanvas.height;
      ctx.clearRect(0, 0, w, h);

      for (let i = this.sparks.length - 1; i >= 0; i--) {
        const s = this.sparks[i];
        s.life -= dt;
        if (s.life <= 0) {
          this.sparks.splice(i, 1);
          continue;
        }
        s.x += s.vx * dt + Math.sin(s.life * 14 + i) * 14 * dt;
        s.y += s.vy * dt;
        s.vy -= 18 * dt;

        const t = s.life / s.maxLife;
        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        ctx.globalAlpha = Math.min(1, t * 1.3);
        const rad = s.size * (0.6 + 0.5 * t);
        const g = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, rad * 2.6);
        if (s.hot) {
          g.addColorStop(0, "rgba(255, 250, 210, 1)");
          g.addColorStop(0.4, "rgba(255, 138, 30, 0.9)");
          g.addColorStop(1, "rgba(255, 50, 0, 0)");
        } else {
          g.addColorStop(0, "rgba(255, 175, 70, 0.95)");
          g.addColorStop(0.5, "rgba(220, 60, 15, 0.5)");
          g.addColorStop(1, "rgba(120, 20, 0, 0)");
        }
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(s.x, s.y, rad * 2.6, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    applyFallbackMask(progress, smolder) {
      if (!this.enLayer) return;
      if (progress <= 0.001) {
        this.enLayer.style.maskImage = "";
        this.enLayer.style.webkitMaskImage = "";
        this.enLayer.style.opacity = "1";
        this.mediaEl.style.setProperty("--burn-smolder", smolder.toFixed(3));
        this.mediaEl.style.setProperty("--burn-radius", "-10%");
        return;
      }
      const r = -6 + progress * 142;
      const mask = `radial-gradient(circle at 8% 90%, transparent ${r - 4}%, rgba(0,0,0,0.4) ${r}%, black ${r + 7}%)`;
      this.enLayer.style.maskImage = mask;
      this.enLayer.style.webkitMaskImage = mask;
      this.enLayer.style.opacity = progress >= 0.995 ? "0" : "1";
      this.mediaEl.style.setProperty("--burn-smolder", "0");
      this.mediaEl.style.setProperty("--burn-radius", `${r.toFixed(1)}%`);
    }

    setDOMActiveVisuals(activeWebGL) {
      if (this.glCanvas) {
        this.glCanvas.style.opacity = activeWebGL ? "1" : "0";
      }
      if (this.enLayer) {
        this.enLayer.style.visibility = activeWebGL ? "hidden" : "visible";
      }
    }

    startLoop() {
      if (this.rafId) return;
      this.lastFrame = performance.now();
      const tick = (now) => {
        const dt = Math.min(0.05, (now - this.lastFrame) / 1000);
        this.lastFrame = now;
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        if (this.mode === "smoldering") {
          const elapsed = now - this.hoverStart;
          if (elapsed >= IGNITE_AT_MS) {
            if (!reduced) this.ensureCanvases();
            this.mode = "burning";
            this.phaseStart = now;
            this.mediaEl.classList.add("is-burning");
          } else if (elapsed >= SMOLDER_START_MS) {
            if (!reduced && !this.sparkCanvas) this.ensureCanvases();
            this.smolder = (elapsed - SMOLDER_START_MS) / (IGNITE_AT_MS - SMOLDER_START_MS);
            this.mediaEl.classList.add("is-smoldering");
            if (!reduced && Math.random() < 0.08 + this.smolder * 0.22 && this.sparkCanvas) {
              this.spawnSpark(this.sparkCanvas.width, this.sparkCanvas.height, false);
            }
          }
        } else if (this.mode === "cooling") {
          this.smolder = Math.max(0, this.smolder - dt * 2.8);
          if (this.smolder <= 0.001 && this.sparks.length === 0) {
            this.resetToIdle();
            return;
          }
        } else if (this.mode === "burning") {
          if (reduced) {
            this.progress = Math.min(1, (now - this.phaseStart) / 300);
            if (this.enLayer) this.enLayer.style.opacity = String(1 - this.progress);
          } else {
            const raw = Math.min(1, (now - this.phaseStart) / BURN_DURATION_MS);
            // Slight ease-in-out so ignition accelerates organically
            this.progress = raw < 0.5 ? 2 * raw * raw : 1 - Math.pow(-2 * raw + 2, 2) / 2;
            if (this.sparkCanvas && this.progress < 0.96) {
              const count = 2 + Math.floor(Math.random() * 3);
              for (let k = 0; k < count; k++) {
                this.spawnSpark(this.sparkCanvas.width, this.sparkCanvas.height, true);
              }
            }
          }
          this.mediaEl.classList.toggle("ru-logo-visible", this.progress > 0.58);

          if (this.progress >= 1) {
            this.mode = "burned";
            this.cardEl.dataset.burned = "true";
            this.mediaEl.classList.remove("is-smoldering", "is-burning");
            this.mediaEl.classList.add("is-burned", "ru-logo-visible");
          }
        } else if (this.mode === "healing") {
          if (reduced) {
            this.progress = Math.max(0, 1 - (now - this.phaseStart) / 260);
            if (this.enLayer) this.enLayer.style.opacity = String(1 - this.progress);
          } else {
            const raw = Math.min(1, (now - this.phaseStart) / HEAL_DURATION_MS);
            const eased = 1 - Math.pow(1 - raw, 3);
            this.progress = Math.max(0, 1 - eased);
            if (this.sparkCanvas && this.progress > 0.06 && Math.random() < 0.45) {
              this.spawnSpark(this.sparkCanvas.width, this.sparkCanvas.height, true);
            }
          }
          this.mediaEl.classList.toggle("ru-logo-visible", this.progress > 0.52);

          if (this.progress <= 0.001 && this.sparks.length === 0) {
            this.resetToIdle();
            return;
          }
        }

        // Render frame
        if (!reduced) {
          if (this.useWebGL && this.glRenderer && (this.smolder > 0.001 || this.progress > 0.001)) {
            this.setDOMActiveVisuals(true);
            this.glRenderer.draw(this.progress, this.smolder, now / 1000);
          } else if (!this.useWebGL) {
            this.setDOMActiveVisuals(false);
            this.applyFallbackMask(this.progress, this.smolder);
          }
          this.updateAndDrawSparks(dt);
        }

        // Stop RAF when fully settled in burned state and sparks finished
        if (this.mode === "burned" && this.sparks.length === 0) {
          if (this.glCanvas) this.glCanvas.style.opacity = "0";
          if (this.enLayer) {
            this.enLayer.style.visibility = "hidden";
            this.enLayer.style.opacity = "0";
          }
          this.rafId = null;
          return;
        }

        this.rafId = requestAnimationFrame(tick);
      };

      this.rafId = requestAnimationFrame(tick);
    }

    resetToIdle() {
      this.mode = "idle";
      this.progress = 0;
      this.smolder = 0;
      this.sparks.length = 0;
      this.cardEl.dataset.burned = "false";
      this.mediaEl.classList.remove("is-smoldering", "is-burning", "is-burned", "ru-logo-visible");
      this.mediaEl.style.removeProperty("--burn-smolder");
      this.mediaEl.style.removeProperty("--burn-radius");
      if (this.enLayer) {
        this.enLayer.style.visibility = "visible";
        this.enLayer.style.opacity = "1";
        this.enLayer.style.maskImage = "";
        this.enLayer.style.webkitMaskImage = "";
      }
      if (this.glCanvas) this.glCanvas.style.opacity = "0";
      if (this.sparkCtx && this.sparkCanvas) {
        this.sparkCtx.clearRect(0, 0, this.sparkCanvas.width, this.sparkCanvas.height);
      }
      if (this.rafId) {
        cancelAnimationFrame(this.rafId);
        this.rafId = null;
      }
    }

    destroy() {
      this.resetToIdle();
      this.mediaEl.removeEventListener("pointerenter", this._onEnter);
      this.mediaEl.removeEventListener("pointerleave", this._onLeave);
      this.glRenderer?.destroy();
    }
  }

  const activeControllers = new WeakMap();

  window.initBurnRevealCards = function initBurnRevealCards(containerEl) {
    if (!containerEl) return;
    for (const mediaEl of containerEl.querySelectorAll('.card-media[data-has-burn="true"]')) {
      if (activeControllers.has(mediaEl)) continue;
      const cardEl = mediaEl.closest(".game-card");
      if (!cardEl) continue;
      activeControllers.set(mediaEl, new BurnCardController(cardEl, mediaEl));
    }
  };
})();
