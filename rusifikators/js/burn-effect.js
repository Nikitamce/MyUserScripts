/**
 * Cinematic Paper-Combustion Reveal Engine for Translate by Nikitamce
 * -------------------------------------------------------------------
 * Physical multi-stage paper burn on WebGL + Canvas2D smoke/sparks/ash:
 *  - 0.0s .. 1.0s hover : calm
 *  - 1.0s .. 3.0s hover : quiet thermal smolder & fine smoke wisps under bottom-left EN logo
 *  - 3.0s .. 6.4s hover : slow, organic domain-warped paper burn (3.4s) with:
 *      • subtle heat-shimmer & toasted sepia paper darkening ahead of the flame
 *      • velvety charred carbon rim with glowing ember fiber veins
 *      • thin, high-detail flickering white-gold -> orange-scarlet combustion line
 *      • soft drop-shadow & warm ember cast onto the RU poster underneath (3D layer depth!)
 *      • crisp micro-sparks with motion trails, drifting charcoal ash flakes & soft rising smoke
 *  - Mouse leave        : slow, gentle 1.8s reverse ash-healing reformation back to EN
 */
(() => {
  "use strict";

  const SMOLDER_START_MS = 1000;
  const IGNITE_AT_MS = 3000;
  const BURN_DURATION_MS = 3800;
  const HEAL_DURATION_MS = 2000;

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
    precision highp float;
    varying vec2 v_uv;
    uniform sampler2D u_tex;
    uniform float u_progress;   // 0.0 = intact EN, 1.0 = fully burned away
    uniform float u_smolder;    // 0.0 .. 1.0 during 1s..3s anticipation
    uniform float u_time;
    uniform vec2 u_res;
    uniform float u_seed;

    // Smooth gradient-like 2D value noise
    float hash(vec2 p) {
      p = fract(p * vec2(127.1, 311.7) + u_seed);
      p += dot(p, p + 34.345);
      return fract(p.x * p.y);
    }

    float vnoise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
      return mix(
        mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
        mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
        u.y
      );
    }

    float fbm(vec2 p) {
      float sum = 0.0;
      float amp = 0.52;
      mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
      for (int i = 0; i < 6; i++) {
        sum += amp * vnoise(p);
        p = rot * p * 2.04 + vec2(1.7, 9.2);
        amp *= 0.5;
      }
      return sum;
    }

    void main() {
      vec2 aspect = vec2(u_res.x / max(u_res.y, 1.0), 1.0);
      vec2 p = v_uv * aspect;

      // Origin at bottom-left under the EN cutout logo
      vec2 origin = vec2(0.10, 0.88) * aspect;
      vec2 rel = p - origin;
      // Real paper burns slightly faster upward (convection) & diagonally
      vec2 biasRel = vec2(rel.x * 0.92, rel.y * 1.06);
      float maxDist = length(vec2(aspect.x * 0.95, 0.95));
      float baseDist = length(biasRel) / maxDist;

      // Domain-warped organic paper fiber distortion (realistic ragged burnt parchment edge)
      vec2 warpField = vec2(
        fbm(p * 3.1 + vec2(0.0, 2.3)),
        fbm(p * 3.1 + vec2(5.2, 1.1))
      );
      float coarseFibers = fbm(p * 4.2 + (warpField - 0.5) * 1.45);
      float fineFibers   = fbm(p * 14.5 + (warpField - 0.5) * 0.9);

      // Slow upward flame lick turbulence right on the burning edge
      float flameFlicker = fbm(vec2(p.x * 9.5, p.y * 7.0 + u_time * 1.65));

      float burnField = baseDist * 0.76 + coarseFibers * 0.30 + fineFibers * 0.065;

      // Phase A: Gentle smoldering ember under bottom-left EN logo (1.0s .. 3.0s)
      if (u_progress <= 0.0005) {
        vec4 tex = texture2D(u_tex, v_uv);
        if (u_smolder > 0.001) {
          float dSpot = length(rel);
          float core = exp(-dSpot * 5.8);
          float ring = exp(-dSpot * 3.2);
          float breathe = 0.78 + 0.22 * sin(u_time * 3.4 + coarseFibers * 4.0);
          float heat = core * u_smolder * breathe * (0.65 + 0.55 * fineFibers);

          // Gently toast paper right at the ember spot before full ignition
          vec3 toasted = mix(tex.rgb, tex.rgb * vec3(0.42, 0.22, 0.10), ring * u_smolder * 0.55);
          vec3 ember = mix(vec3(0.75, 0.14, 0.02), vec3(1.0, 0.68, 0.18), clamp(heat * 1.5, 0.0, 1.0));
          tex.rgb = mix(toasted, toasted * 0.55 + ember * 1.15, clamp(heat * 0.85, 0.0, 0.88));
        }
        gl_FragColor = tex;
        return;
      }

      // Calibrated directly to visible burnField range (0.08 .. 1.04) so there is zero dead pause
      // and the flame creeps steadily and hypnotically across the full poster
      float threshold = mix(0.06, 1.06, u_progress);
      // Slight flame lick modulation along the active edge
      float edge = burnField - threshold - (flameFlicker - 0.5) * 0.022;

      // Behind the burned edge (edge < 0): cast a soft physical paper shadow & warm ember light
      // directly over the revealed RU poster underneath so the burning layer feels 3D & real!
      if (edge < 0.0) {
        float shadowDist = -edge;
        if (shadowDist > 0.075) {
          discard;
        }
        float shadowFalloff = (1.0 - smoothstep(0.0, 0.072, shadowDist));
        float glowFalloff   = (1.0 - smoothstep(0.0, 0.032, shadowDist)) * (0.65 + 0.35 * flameFlicker);
        // Dark curled-paper shadow + faint warm backlit ember tint
        vec3 underCol = mix(vec3(0.03, 0.015, 0.01), vec3(0.95, 0.30, 0.04), glowFalloff * 0.45);
        float underAlpha = clamp(shadowFalloff * 0.52 + glowFalloff * 0.26, 0.0, 0.72);
        // Fade shadow out gracefully as burn reaches 100%
        underAlpha *= (1.0 - smoothstep(0.92, 1.0, u_progress));
        gl_FragColor = vec4(underCol, underAlpha);
        return;
      }

      // Subtle heat-shimmer UV distortion right ahead of the combustion line
      float shimmerZone = (1.0 - smoothstep(0.0, 0.14, edge));
      vec2 heatOffset = vec2(
        sin(v_uv.y * 55.0 + u_time * 7.5),
        cos(v_uv.x * 45.0 - u_time * 6.0)
      ) * 0.0022 * shimmerZone;
      vec4 tex = texture2D(u_tex, clamp(v_uv + heatOffset, 0.001, 0.999));

      // Physical 5-stage paper combustion bands:
      // 1. Toasted sepia paper browning (0.065 .. 0.20)
      float toastMask = (1.0 - smoothstep(0.055, 0.21, edge)) * (0.72 + 0.45 * coarseFibers);
      // 2. Deep blistered umber scorch (0.025 .. 0.085)
      float scorchMask = 1.0 - smoothstep(0.022, 0.088, edge);
      // 3. Matte charcoal carbonized ash edge (0.008 .. 0.042)
      float charMask = 1.0 - smoothstep(0.006, 0.044, edge);
      // 4. Fine glowing ember veins inside the charred paper rim
      float emberVeins = smoothstep(0.56, 0.79, fineFibers * 0.65 + flameFlicker * 0.45) * charMask;
      // 5. Razor-crisp active flame frontier (0.000 .. 0.017)
      float fireWidth = 0.015 + 0.008 * flameFlicker;
      float fireMask = 1.0 - smoothstep(0.0, fireWidth, edge);
      float whiteCore = 1.0 - smoothstep(0.0, fireWidth * 0.36, edge);

      vec3 col = tex.rgb;
      // Stage 1: warm sepia paper toast
      float lum = dot(col, vec3(0.299, 0.587, 0.114));
      vec3 sepia = vec3(lum * 1.02, lum * 0.68, lum * 0.36);
      col = mix(col, sepia * 0.78, clamp(toastMask * 0.72, 0.0, 0.85));

      // Stage 2: dark roasted scorch
      col = mix(col, vec3(0.18, 0.075, 0.03), clamp(scorchMask * 0.82, 0.0, 0.88));

      // Stage 3: velvety charcoal carbon edge with fine incandescent fiber veins
      vec3 carbonCol = mix(vec3(0.035, 0.022, 0.018), vec3(0.95, 0.24, 0.02), emberVeins * 0.85);
      col = mix(col, carbonCol, clamp(charMask * 0.96, 0.0, 0.97));

      // Stage 4: living molten combustion edge (deep scarlet -> amber gold -> incandescent core)
      vec3 flameRamp = mix(vec3(0.88, 0.14, 0.01), vec3(1.0, 0.58, 0.08), clamp(fireMask * 1.2, 0.0, 1.0));
      flameRamp = mix(flameRamp, vec3(1.0, 0.96, 0.78), whiteCore * (0.75 + 0.25 * flameFlicker));
      col = mix(col, flameRamp * 1.25, clamp(fireMask * 0.95, 0.0, 1.0));

      float alpha = smoothstep(0.0, 0.004, edge) * tex.a;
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

    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, "rgba(8, 10, 16, 0.34)");
    grad.addColorStop(0.4, "rgba(8, 10, 16, 0.0)");
    grad.addColorStop(1, "rgba(8, 10, 16, 0.88)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    const logoImg = mediaEl.querySelector(".card-game-logo--en");
    if (logoImg && logoImg.complete && logoImg.naturalWidth > 0) {
      const lRect = logoImg.getBoundingClientRect();
      const lx = (lRect.left - rect.left) * dpr;
      const ly = (lRect.top - rect.top) * dpr;
      const lw = lRect.width * dpr;
      const lh = lRect.height * dpr;
      if (lw > 2 && lh > 2) {
        ctx.save();
        ctx.shadowColor = "rgba(0, 0, 0, 0.82)";
        ctx.shadowBlur = 14 * dpr;
        ctx.shadowOffsetY = 5 * dpr;
        ctx.drawImage(logoImg, lx, ly, lw, lh);
        ctx.restore();
      }
    }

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
    const uSeed = gl.getUniformLocation(prog, "u_seed");

    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

    const seedVal = 1.0 + Math.random() * 17.0;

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
        gl.uniform1f(uSeed, seedVal);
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

      this.glCanvas = null;
      this.glRenderer = null;
      this.fxCanvas = null;
      this.fxCtx = null;

      this.mode = "idle"; // idle | smoldering | cooling | burning | burned | healing
      this.hoverStart = 0;
      this.phaseStart = 0;
      this.progress = 0;
      this.smolder = 0;
      this.sparks = [];
      this.ashFlakes = [];
      this.smokePuffs = [];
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

      if (!this.fxCanvas) {
        this.fxCanvas = document.createElement("canvas");
        this.fxCanvas.className = "burn-spark-canvas";
        this.fxCanvas.setAttribute("aria-hidden", "true");
        this.mediaEl.appendChild(this.fxCanvas);
        this.fxCtx = this.fxCanvas.getContext("2d");
      }
      const sw = Math.max(2, Math.round(rect.width * dpr));
      const sh = Math.max(2, Math.round(rect.height * dpr));
      if (this.fxCanvas.width !== sw || this.fxCanvas.height !== sh) {
        this.fxCanvas.width = sw;
        this.fxCanvas.height = sh;
      }

      const snap = buildEnSnapshotCanvas(this.mediaEl, dpr);
      if (snap) {
        if (!this.glCanvas) {
          this.glCanvas = document.createElement("canvas");
          this.glCanvas.className = "burn-webgl-canvas";
          this.glCanvas.setAttribute("aria-hidden", "true");
          this.mediaEl.insertBefore(this.glCanvas, this.fxCanvas);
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
      const now = performance.now();
      if (this.mode === "burned") return;

      if (this.mode === "healing" && this.progress > 0.04) {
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
      const now = performance.now();
      if (this.mode === "idle") return;

      if (this.mode === "smoldering" && this.progress <= 0.001) {
        this.mode = "cooling";
        this.phaseStart = now;
        this.startLoop();
        return;
      }

      this.mode = "healing";
      this.phaseStart = now - (1 - this.progress) * HEAL_DURATION_MS;
      this.cardEl.dataset.burned = "false";
      this.startLoop();
    }

    sampleFrontierPoint(w, h, alongFront) {
      if (!alongFront) {
        return {
          x: w * (0.06 + Math.random() * 0.16),
          y: h * (0.78 + Math.random() * 0.16),
        };
      }
      // Match shader's organic diagonal frontier from (0.10, 0.88)
      const angle = -Math.PI * 0.56 + Math.random() * Math.PI * 0.64;
      const maxR = Math.hypot(w * 0.95, h * 0.95);
      // Center of the active visible burn band (~0.18 behind raw threshold due to fbm offset)
      const normFront = Math.max(0.02, this.progress * 1.18 - 0.14);
      const r = normFront * maxR + (Math.random() - 0.5) * (w * 0.07);
      return {
        x: w * 0.10 + Math.cos(angle) * r,
        y: h * 0.88 + Math.sin(angle) * r,
      };
    }

    spawnParticles(w, h, alongFront, dpr) {
      // 1. Crisp pinprick incandescent micro-sparks with trails
      if (this.sparks.length < 55) {
        const pt = this.sampleFrontierPoint(w, h, alongFront);
        if (pt.x > -10 && pt.x < w + 10 && pt.y > -10 && pt.y < h + 10) {
          const life = 0.7 + Math.random() * 1.05;
          this.sparks.push({
            x: pt.x,
            y: pt.y,
            px: pt.x,
            py: pt.y,
            vx: (Math.random() - 0.38) * 32 * dpr,
            vy: -(28 + Math.random() * 58) * dpr,
            size: (0.75 + Math.random() * 1.15) * dpr,
            life,
            maxLife: life,
            phase: Math.random() * Math.PI * 2,
            hot: Math.random() > 0.35,
          });
        }
      }

      // 2. Soft translucent rising smoke wisps
      if (this.smokePuffs.length < 22 && Math.random() < (alongFront ? 0.42 : 0.25)) {
        const pt = this.sampleFrontierPoint(w, h, alongFront);
        if (pt.x > -20 && pt.x < w + 20 && pt.y > -20 && pt.y < h + 20) {
          const life = 1.2 + Math.random() * 1.2;
          this.smokePuffs.push({
            x: pt.x,
            y: pt.y,
            vx: (Math.random() - 0.42) * 14 * dpr,
            vy: -(16 + Math.random() * 24) * dpr,
            radius: (10 + Math.random() * 16) * dpr,
            grow: (18 + Math.random() * 16) * dpr,
            life,
            maxLife: life,
          });
        }
      }

      // 3. Tiny tumbling dark charcoal ash flakes
      if (alongFront && this.ashFlakes.length < 24 && Math.random() < 0.36) {
        const pt = this.sampleFrontierPoint(w, h, true);
        if (pt.x > 0 && pt.x < w && pt.y > 0 && pt.y < h) {
          const life = 0.9 + Math.random() * 1.1;
          this.ashFlakes.push({
            x: pt.x,
            y: pt.y,
            vx: (Math.random() - 0.35) * 26 * dpr,
            vy: -(14 + Math.random() * 34) * dpr,
            w: (1.5 + Math.random() * 2.6) * dpr,
            h: (0.9 + Math.random() * 1.6) * dpr,
            rot: Math.random() * Math.PI * 2,
            vrot: (Math.random() - 0.5) * 5.0,
            glow: Math.random() < 0.45,
            life,
            maxLife: life,
          });
        }
      }
    }

    updateAndDrawParticles(dt) {
      if (!this.fxCtx || !this.fxCanvas) return;
      const ctx = this.fxCtx;
      const w = this.fxCanvas.width;
      const h = this.fxCanvas.height;
      ctx.clearRect(0, 0, w, h);

      // Layer 1: Soft translucent dark-warm smoke wisps
      for (let i = this.smokePuffs.length - 1; i >= 0; i--) {
        const sm = this.smokePuffs[i];
        sm.life -= dt;
        if (sm.life <= 0) {
          this.smokePuffs.splice(i, 1);
          continue;
        }
        sm.x += sm.vx * dt + Math.sin(sm.life * 2.5 + i) * 6 * dt;
        sm.y += sm.vy * dt;
        sm.radius += sm.grow * dt;

        const prog = 1 - sm.life / sm.maxLife;
        const alpha = Math.sin(prog * Math.PI) * 0.14;
        const g = ctx.createRadialGradient(sm.x, sm.y, 0, sm.x, sm.y, sm.radius);
        g.addColorStop(0, `rgba(28, 18, 14, ${alpha.toFixed(3)})`);
        g.addColorStop(0.55, `rgba(48, 30, 22, ${(alpha * 0.55).toFixed(3)})`);
        g.addColorStop(1, "rgba(20, 12, 10, 0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(sm.x, sm.y, sm.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Layer 2: Tumbling charcoal ash flakes (some with fading ember edge)
      for (let i = this.ashFlakes.length - 1; i >= 0; i--) {
        const a = this.ashFlakes[i];
        a.life -= dt;
        if (a.life <= 0) {
          this.ashFlakes.splice(i, 1);
          continue;
        }
        a.x += a.vx * dt + Math.sin(a.life * 5.2 + i) * 14 * dt;
        a.y += a.vy * dt;
        a.rot += a.vrot * dt;

        const t = a.life / a.maxLife;
        ctx.save();
        ctx.translate(a.x, a.y);
        ctx.rotate(a.rot);
        ctx.globalAlpha = Math.min(0.85, t * 1.15);
        ctx.fillStyle = a.glow && t > 0.55 ? "#5a220c" : "#18110e";
        ctx.fillRect(-a.w * 0.5, -a.h * 0.5, a.w, a.h);
        if (a.glow && t > 0.55) {
          ctx.fillStyle = "rgba(255, 130, 35, 0.85)";
          ctx.fillRect(-a.w * 0.25, -a.h * 0.25, a.w * 0.45, a.h * 0.45);
        }
        ctx.restore();
      }

      // Layer 3: Crisp tiny glowing micro-sparks with delicate motion streaks
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      for (let i = this.sparks.length - 1; i >= 0; i--) {
        const s = this.sparks[i];
        s.life -= dt;
        if (s.life <= 0) {
          this.sparks.splice(i, 1);
          continue;
        }
        s.px = s.x;
        s.py = s.y;
        const curl = Math.sin(s.life * 7.5 + s.phase) * 18;
        s.x += (s.vx + curl) * dt;
        s.y += s.vy * dt;
        s.vy *= Math.max(0.92, 1 - dt * 0.35);

        const t = s.life / s.maxLife;
        const flicker = 0.65 + 0.35 * Math.sin(s.life * 26 + s.phase);
        const alpha = Math.min(1, t * 1.4) * flicker;

        // Motion trail streak
        ctx.strokeStyle = s.hot
          ? `rgba(255, 196, 92, ${(alpha * 0.72).toFixed(3)})`
          : `rgba(255, 108, 28, ${(alpha * 0.58).toFixed(3)})`;
        ctx.lineWidth = s.size * 0.85;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(s.px, s.py);
        ctx.lineTo(s.x, s.y);
        ctx.stroke();

        // Crisp hot pinpoint core
        ctx.fillStyle = s.hot
          ? `rgba(255, 250, 224, ${alpha.toFixed(3)})`
          : `rgba(255, 152, 58, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size * 0.72, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    hasActiveParticles() {
      return this.sparks.length > 0 || this.ashFlakes.length > 0 || this.smokePuffs.length > 0;
    }

    applyFallbackMask(progress, smolder) {
      if (!this.enLayer) return;
      if (progress <= 0.001) {
        this.enLayer.style.maskImage = "";
        this.enLayer.style.webkitMaskImage = "";
        this.enLayer.style.opacity = "1";
        this.mediaEl.style.setProperty("--burn-smolder", smolder.toFixed(3));
        return;
      }
      const r = -6 + progress * 144;
      const mask = `radial-gradient(circle at 10% 88%, transparent ${r - 3}%, rgba(0,0,0,0.35) ${r}%, black ${r + 8}%)`;
      this.enLayer.style.maskImage = mask;
      this.enLayer.style.webkitMaskImage = mask;
      this.enLayer.style.opacity = progress >= 0.995 ? "0" : "1";
      this.mediaEl.style.setProperty("--burn-smolder", "0");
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
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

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
            if (!reduced && !this.fxCanvas) this.ensureCanvases();
            const rawS = (elapsed - SMOLDER_START_MS) / (IGNITE_AT_MS - SMOLDER_START_MS);
            this.smolder = rawS * rawS; // Gentle quadratic warm-up
            this.mediaEl.classList.add("is-smoldering");
            if (!reduced && this.fxCanvas && Math.random() < 0.05 + this.smolder * 0.14) {
              this.spawnParticles(this.fxCanvas.width, this.fxCanvas.height, false, dpr);
            }
          }
        } else if (this.mode === "cooling") {
          this.smolder = Math.max(0, this.smolder - dt * 1.9);
          if (this.smolder <= 0.001 && !this.hasActiveParticles()) {
            this.resetToIdle();
            return;
          }
        } else if (this.mode === "burning") {
          if (reduced) {
            this.progress = Math.min(1, (now - this.phaseStart) / 360);
            if (this.enLayer) this.enLayer.style.opacity = String(1 - this.progress);
          } else {
            const raw = Math.min(1, (now - this.phaseStart) / BURN_DURATION_MS);
            // Steady, hypnotic paper combustion: subtle gentle catch, uniform realistic creep across the whole image
            const smooth = raw * raw * (3.0 - 2.0 * raw);
            this.progress = raw * 0.65 + smooth * 0.35;

            if (this.fxCanvas && this.progress < 0.94 && Math.random() < 0.58) {
              this.spawnParticles(this.fxCanvas.width, this.fxCanvas.height, true, dpr);
            }
          }
          this.mediaEl.classList.toggle("ru-logo-visible", this.progress > 0.54);

          if (this.progress >= 1) {
            this.mode = "burned";
            this.cardEl.dataset.burned = "true";
            this.mediaEl.classList.remove("is-smoldering", "is-burning");
            this.mediaEl.classList.add("is-burned", "ru-logo-visible");
          }
        } else if (this.mode === "healing") {
          if (reduced) {
            this.progress = Math.max(0, 1 - (now - this.phaseStart) / 300);
            if (this.enLayer) this.enLayer.style.opacity = String(1 - this.progress);
          } else {
            const raw = Math.min(1, (now - this.phaseStart) / HEAL_DURATION_MS);
            const eased = raw < 0.5
              ? 2.0 * raw * raw
              : 1.0 - Math.pow(-2.0 * raw + 2.0, 2.0) / 2.0;
            this.progress = Math.max(0, 1 - eased);
            if (this.fxCanvas && this.progress > 0.08 && Math.random() < 0.22) {
              this.spawnParticles(this.fxCanvas.width, this.fxCanvas.height, true, dpr);
            }
          }
          this.mediaEl.classList.toggle("ru-logo-visible", this.progress > 0.5);

          if (this.progress <= 0.001 && !this.hasActiveParticles()) {
            this.resetToIdle();
            return;
          }
        }

        if (!reduced) {
          if (this.useWebGL && this.glRenderer && (this.smolder > 0.001 || this.progress > 0.001)) {
            this.setDOMActiveVisuals(true);
            this.glRenderer.draw(this.progress, this.smolder, now / 1000);
          } else if (!this.useWebGL) {
            this.setDOMActiveVisuals(false);
            this.applyFallbackMask(this.progress, this.smolder);
          }
          this.updateAndDrawParticles(dt);
        }

        if (this.mode === "burned" && !this.hasActiveParticles()) {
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
      this.ashFlakes.length = 0;
      this.smokePuffs.length = 0;
      this.cardEl.dataset.burned = "false";
      this.mediaEl.classList.remove("is-smoldering", "is-burning", "is-burned", "ru-logo-visible");
      this.mediaEl.style.removeProperty("--burn-smolder");
      if (this.enLayer) {
        this.enLayer.style.visibility = "visible";
        this.enLayer.style.opacity = "1";
        this.enLayer.style.maskImage = "";
        this.enLayer.style.webkitMaskImage = "";
      }
      if (this.glCanvas) this.glCanvas.style.opacity = "0";
      if (this.fxCtx && this.fxCanvas) {
        this.fxCtx.clearRect(0, 0, this.fxCanvas.width, this.fxCanvas.height);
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
