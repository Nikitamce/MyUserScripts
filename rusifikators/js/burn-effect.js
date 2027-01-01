/**
 * High-FPS Volumetric Paper-Burn Reveal Engine (v3)
 * -------------------------------------------------
 * Architecture tuned for locked 60/120/144 FPS with zero frame drops:
 *  1. Pre-baked 256x256 seamless tileable FBM noise texture (`u_noiseTex`) +
 *     pre-baked 256x256 domain-warped organic burn-field texture (`u_burnTex`)
 *     computed ONCE per session -> ~50x faster GPU fragment shader (only texture
 *     lookups per pixel, zero heavy procedural loops per frame!).
 *  2. Pre-warmed snapshot & WebGL context on `pointerenter` (t = 0.0s) so there
 *     is ZERO stutter/freeze when smolder starts at 1.0s or ignition hits at 3.0s.
 *  3. Real upward-licking translucent flame tongues rendered in the fragment shader
 *     via vertical advection sampling along the burning edge, plus tight charred
 *     carbon rim, glowing ember filaments, 3D paper drop-shadow, and warm firelight.
 *  4. Pre-baked Canvas2D sprite stamps (smoke, hot spark, warm ember) -> zero
 *     per-frame gradient allocations or GC pauses.
 */
(() => {
  "use strict";

  const SMOLDER_START_MS = 1000;
  const IGNITE_AT_MS = 3000;
  const BURN_DURATION_MS = 4000;
  const HEAL_DURATION_MS = 1900;

  /* ========================================================================
     1. Pre-baked Tileable Noise & Domain-Warped Burn Map (computed once)
     ======================================================================== */
  function createSeamlessNoiseCanvas(size = 256) {
    const c = document.createElement("canvas");
    c.width = size;
    c.height = size;
    const ctx = c.getContext("2d");
    const img = ctx.createImageData(size, size);
    const data = img.data;

    // Periodic hash grid for seamless tiling
    const grid = new Float32Array(size * size);
    let seed = 133791;
    for (let i = 0; i < grid.length; i++) {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      grid[i] = (seed & 0xffff) / 65535;
    }

    function samplePeriodic(x, y, period) {
      const xi = ((Math.floor(x) % period) + period) % period;
      const yi = ((Math.floor(y) % period) + period) % period;
      const x1 = (xi + 1) % period;
      const y1 = (yi + 1) % period;
      const fx = x - Math.floor(x);
      const fy = y - Math.floor(y);
      const ux = fx * fx * (3 - 2 * fx);
      const uy = fy * fy * (3 - 2 * fy);
      const a = grid[yi * size + xi];
      const b = grid[yi * size + x1];
      const c0 = grid[y1 * size + xi];
      const d = grid[y1 * size + x1];
      return (a + (b - a) * ux) * (1 - uy) + (c0 + (d - c0) * ux) * uy;
    }

    function tileFbm(u, v, baseFreq, octaves) {
      let sum = 0;
      let amp = 0.5;
      let norm = 0;
      let freq = baseFreq;
      for (let o = 0; o < octaves; o++) {
        sum += amp * samplePeriodic(u * freq, v * freq, freq);
        norm += amp;
        amp *= 0.5;
        freq *= 2;
      }
      return sum / norm;
    }

    for (let y = 0; y < size; y++) {
      const v = y / size;
      for (let x = 0; x < size; x++) {
        const u = x / size;
        // R: medium smooth FBM (for flame advection)
        const r = tileFbm(u, v, 4, 4);
        // G: fine high-detail FBM (for ember cracks & flame wisps)
        const g = tileFbm(u + 0.37, v + 0.61, 8, 4);
        // B: domain-warped ragged paper fiber field
        const wx = tileFbm(u + 0.13, v + 0.29, 4, 3) - 0.5;
        const wy = tileFbm(u + 0.71, v + 0.19, 4, 3) - 0.5;
        const b = tileFbm(u + wx * 0.28, v + wy * 0.28, 4, 5);

        const idx = (y * size + x) * 4;
        data[idx] = Math.round(r * 255);
        data[idx + 1] = Math.round(g * 255);
        data[idx + 2] = Math.round(b * 255);
        data[idx + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    return c;
  }

  let sharedNoiseCanvas = null;
  function getSharedNoiseCanvas() {
    if (!sharedNoiseCanvas) {
      sharedNoiseCanvas = createSeamlessNoiseCanvas(256);
    }
    return sharedNoiseCanvas;
  }

  /* ========================================================================
     2. Pre-baked Particle Sprite Stamps (zero per-frame gradient allocations)
     ======================================================================== */
  let particleSprites = null;
  function getParticleSprites() {
    if (particleSprites) return particleSprites;

    const makeStamp = (size, stops) => {
      const c = document.createElement("canvas");
      c.width = size;
      c.height = size;
      const ctx = c.getContext("2d");
      const r = size / 2;
      const g = ctx.createRadialGradient(r, r, 0, r, r, r);
      for (const [offset, color] of stops) g.addColorStop(offset, color);
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, size, size);
      return c;
    };

    particleSprites = {
      smoke: makeStamp(64, [
        [0.0, "rgba(22, 16, 14, 0.22)"],
        [0.45, "rgba(38, 26, 20, 0.11)"],
        [1.0, "rgba(18, 12, 10, 0.0)"],
      ]),
      sparkHot: makeStamp(24, [
        [0.0, "rgba(255, 252, 232, 1.0)"],
        [0.25, "rgba(255, 198, 92, 0.85)"],
        [0.6, "rgba(255, 92, 18, 0.25)"],
        [1.0, "rgba(255, 40, 0, 0.0)"],
      ]),
      sparkWarm: makeStamp(24, [
        [0.0, "rgba(255, 215, 130, 0.95)"],
        [0.35, "rgba(255, 118, 28, 0.65)"],
        [1.0, "rgba(200, 35, 0, 0.0)"],
      ]),
    };
    return particleSprites;
  }

  /* ========================================================================
     3. Ultra-Fast Volumetric Flame & Paper Combustion Shader
     ======================================================================== */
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
    uniform sampler2D u_noise;
    uniform float u_progress;   // 0.0 = intact EN, 1.0 = fully burned
    uniform float u_smolder;    // 0.0 .. 1.0 during 1s..3s anticipation
    uniform float u_time;
    uniform vec2 u_res;
    uniform vec2 u_seed;

    // Fast pre-baked organic paper-fiber burn field (2 cheap texture reads)
    float sampleBurnField(vec2 uv) {
      vec2 aspect = vec2(u_res.x / max(u_res.y, 1.0), 1.0);
      vec2 origin = vec2(0.09, 0.89);
      vec2 rel = (uv - origin) * aspect;
      rel.y *= 1.04;
      float maxD = length(vec2(aspect.x * 0.96, 0.96));
      float d = length(rel) / maxD;

      vec3 nA = texture2D(u_noise, uv * vec2(1.10, 0.82) + u_seed).rgb;
      vec3 nB = texture2D(u_noise, uv * vec2(2.45, 1.95) - u_seed * 0.7).rgb;
      return d * 0.78 + nA.b * 0.24 + nB.g * 0.075;
    }

    // Outputs PREMULTIPLIED ALPHA (rgb already multiplied by alpha, enabling true additive fire!)
    void main() {
      // Silky upward-flowing fire turbulence (cinema pace, zero strobing)
      float sway = sin(u_time * 1.35 + v_uv.y * 4.5) * 0.022;
      vec2 fUv1 = vec2(v_uv.x * 1.95 + sway, v_uv.y * 1.45 + u_time * 0.44);
      vec2 fUv2 = vec2(v_uv.x * 4.10 - sway * 0.65 - u_time * 0.07, v_uv.y * 2.85 + u_time * 0.82);
      vec3 fn1 = texture2D(u_noise, fUv1 + u_seed).rgb;
      vec3 fn2 = texture2D(u_noise, fUv2 - u_seed).rgb;
      float turb = fn1.r * 0.56 + fn2.g * 0.44;
      float wisp = fn1.r * 0.45 + fn2.r * 0.55;

      // ---- 1. UNIFIED PAPER + SEAMLESS SMOLDER -> IGNITION TRANSITION ----
      float field = sampleBurnField(v_uv);
      float threshold = mix(0.11, 1.13, u_progress);
      float edge = field - threshold - (turb - 0.5) * 0.012;
      float activeEnv = smoothstep(0.0, 0.035, u_progress) * (1.0 - smoothstep(0.88, 1.0, u_progress));

      // Intact paper mask (stays 1.0 while u_progress == 0, opens smoothly when burning begins)
      float paperAlpha = mix(1.0, smoothstep(-0.004, 0.010, edge), step(0.0001, u_progress));

      // Gentle heat shimmer just ahead of the flame front
      float shimmer = exp(-max(edge, 0.0) * 16.0) * activeEnv;
      vec2 distUv = clamp(v_uv + vec2(fn2.r - 0.5, fn1.g - 0.5) * 0.0045 * shimmer, 0.001, 0.999);
      vec4 tex = texture2D(u_tex, distUv);
      vec3 paperCol = tex.rgb;

      // Living smoldering coal under bottom-left EN logo (hands off seamlessly into active flames!)
      if (u_smolder > 0.001) {
        vec2 aspect = vec2(u_res.x / max(u_res.y, 1.0), 1.0);
        float dSpot = length((v_uv - vec2(0.09, 0.89)) * aspect);
        float spot = exp(-dSpot * 6.8);
        float halo = exp(-dSpot * 3.1);
        float breathe = 0.84 + 0.16 * sin(u_time * 3.4 + fn1.r * 4.2);
        float glow = spot * u_smolder * breathe * (0.68 + 0.52 * fn2.g);
        // Deep fiery crimson-orange ember core (not flat yellow!)
        vec3 emberCol = mix(vec3(0.88, 0.14, 0.01), vec3(1.0, 0.58, 0.10), clamp(glow * 1.45, 0.0, 1.0));
        emberCol = mix(emberCol, vec3(1.0, 0.88, 0.48), smoothstep(0.62, 1.0, glow));
        paperCol = mix(paperCol, paperCol * vec3(0.46, 0.24, 0.13), halo * u_smolder * 0.42);
        paperCol += emberCol * glow * 1.05;
      }

      if (u_progress <= 0.0001) {
        gl_FragColor = vec4(clamp(paperCol, 0.0, 1.0) * tex.a, tex.a);
        return;
      }

      // Soft organic toasted paper + fibrous charcoal edge (thickness varies naturally with noise!)
      float charNoise = 0.65 + 0.70 * fn1.b;
      float toast = exp(-max(edge, 0.0) * 14.0) * (0.65 + 0.35 * fn1.b) * activeEnv;
      float charZone = (1.0 - smoothstep(0.002, 0.036 * charNoise, max(edge, 0.0))) * activeEnv;
      float emberCracks = smoothstep(0.54, 0.80, fn2.g * 0.62 + fn1.r * 0.46) * charZone;

      // Warm sepia-brown paper toast
      float lum = dot(paperCol, vec3(0.299, 0.587, 0.114));
      vec3 warmToast = vec3(lum * 0.82, lum * 0.45, lum * 0.19);
      paperCol = mix(paperCol, warmToast, clamp(toast * 0.65, 0.0, 0.72));

      // Soft fibrous dark charcoal (blended smoothly, never a sharp cartoon ink stroke)
      vec3 charcoal = mix(vec3(0.06, 0.032, 0.020), vec3(0.95, 0.28, 0.03), emberCracks * 0.90);
      paperCol = mix(paperCol, charcoal, clamp(charZone * 0.82, 0.0, 0.86));

      // Incandescent orange-red glowing coal right along the crumbling rim
      float coalLine = exp(-abs(edge - 0.004) * 90.0) * activeEnv * (0.75 + 0.35 * turb);
      paperCol += vec3(1.0, 0.38, 0.05) * coalLine * 1.15;

      // Warm ambient firelight illuminating the intact poster near the flames
      float ambientLight = exp(-max(edge, 0.0) * 7.5) * 0.22 * activeEnv;
      paperCol += vec3(1.0, 0.42, 0.08) * ambientLight;

      // ---- 2. 3D CURLED-PAPER DROP SHADOW (cast softly onto revealed RU poster) ----
      float shadowAlpha = exp(-max(-edge, 0.0) * 28.0) * (1.0 - paperAlpha) * 0.44 * activeEnv;
      vec3 basePremul = clamp(paperCol, 0.0, 1.0) * (paperAlpha * tex.a);
      float baseAlpha = clamp(paperAlpha * tex.a + shadowAlpha, 0.0, 1.0);

      // ---- 3. TRUE ADDITIVE VOLUMETRIC UPWARD-LICKING FLAMES ----
      // Sample the burn frontier vertically below current pixel so flames curl UPWARD naturally
      float hScale = (0.038 + 0.070 * wisp) * activeEnv;
      float eB0 = edge;
      float eB1 = sampleBurnField(vec2(v_uv.x + (fn2.r - 0.5) * 0.015, clamp(v_uv.y + hScale * 0.42, 0.0, 1.0))) - threshold;
      float eB2 = sampleBurnField(vec2(v_uv.x + (fn1.g - 0.5) * 0.025, clamp(v_uv.y + hScale * 0.88, 0.0, 1.0))) - threshold;
      float eB3 = sampleBurnField(vec2(v_uv.x + (fn2.g - 0.5) * 0.036, clamp(v_uv.y + hScale * 1.32, 0.0, 1.0))) - threshold;

      // Tight organic band along the rim + tapering upward licks
      float b0 = exp(-abs(eB0) * 58.0);
      float b1 = exp(-abs(eB1) * 44.0) * smoothstep(0.24, 0.72, wisp);
      float b2 = exp(-abs(eB2) * 38.0) * smoothstep(0.34, 0.80, turb);
      float b3 = exp(-abs(eB3) * 34.0) * smoothstep(0.45, 0.86, fn1.r * 0.5 + fn2.g * 0.5);

      float flameDensity = clamp(b0 * 0.72 + b1 * 0.62 + b2 * 0.46 + b3 * 0.30, 0.0, 1.25) * activeEnv;

      // Realistic translucent fire color ramp:
      // outer wisps = deep fiery crimson-red, body = rich luminous orange, thin inner filaments = warm gold-white
      vec3 fireCol = mix(vec3(0.88, 0.12, 0.01), vec3(1.0, 0.44, 0.04), smoothstep(0.10, 0.55, flameDensity));
      fireCol = mix(fireCol, vec3(1.0, 0.86, 0.36), smoothstep(0.55, 0.92, flameDensity));
      fireCol = mix(fireCol, vec3(1.0, 0.97, 0.85), smoothstep(0.90, 1.18, flameDensity) * b0);

      // Luminous additive fire! Notice fireAlpha is MUCH lower than fireRGB intensity:
      // This lets bright orange fire GLOW transparently over the RU poster without turning opaque pastel yellow!
      float fireIntensity = smoothstep(0.06, 0.85, flameDensity);
      vec3 fireAdd = fireCol * fireIntensity * 0.92;
      float fireAlpha = fireIntensity * 0.24;

      // Combine premultiplied paper + shadow + additive luminous fire
      vec3 outPremul = clamp(basePremul + fireAdd, 0.0, 1.0);
      float outAlpha = clamp(baseAlpha + fireAlpha * (1.0 - baseAlpha), 0.0, 1.0);

      if (outAlpha < 0.004 && length(outPremul) < 0.004) discard;
      gl_FragColor = vec4(outPremul, outAlpha);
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
    ctx.drawImage(coverImg, (w - dw) * px, (h - dh) * py, dw, dh);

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
      canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: "high-performance" }) ||
      canvas.getContext("experimental-webgl", { alpha: true, premultipliedAlpha: true });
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
    const uNoise = gl.getUniformLocation(prog, "u_noise");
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

    // Upload seamless tileable noise texture ONCE!
    const noiseTex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, noiseTex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, getSharedNoiseCanvas());

    const seedX = Math.random();
    const seedY = Math.random();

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

        gl.activeTexture(gl.TEXTURE1);
        gl.bindTexture(gl.TEXTURE_2D, noiseTex);
        gl.uniform1i(uNoise, 1);

        gl.uniform1f(uProgress, progress);
        gl.uniform1f(uSmolder, smolder);
        gl.uniform1f(uTime, timeSec);
        gl.uniform2f(uRes, canvas.width, canvas.height);
        gl.uniform2f(uSeed, seedX, seedY);
        gl.drawArrays(gl.TRIANGLES, 0, 6);
      },
      destroy() {
        gl.deleteTexture(tex);
        gl.deleteTexture(noiseTex);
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

      this.mode = "idle";
      this.hoverStart = 0;
      this.phaseStart = 0;
      this.progress = 0;
      this.smolder = 0;
      this.sparks = [];
      this.ashFlakes = [];
      this.smokePuffs = [];
      this.rafId = null;
      this.useWebGL = false;
      this.snapshotReady = false;
      this.lastFrame = 0;
      this.spawnAccum = 0;

      this._onEnter = this.onEnter.bind(this);
      this._onLeave = this.onLeave.bind(this);
      this.mediaEl.addEventListener("pointerenter", this._onEnter);
      this.mediaEl.addEventListener("pointerleave", this._onLeave);
    }

    ensureCanvases(forceRefresh = false) {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = this.mediaEl.getBoundingClientRect();
      if (rect.width < 10 || rect.height < 10) return;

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
        forceRefresh = true;
      }

      if (this.snapshotReady && !forceRefresh) return;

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
          this.snapshotReady = true;
          return;
        }
      }
      this.useWebGL = false;
    }

    onEnter(e) {
      if (e.pointerType === "touch") return;
      const now = performance.now();
      if (this.mode === "burned") return;

      // Pre-warm WebGL & snapshot quietly at t=0.0s so there is ZERO hitch at 1.0s or 3.0s!
      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        this.mediaEl.classList.add("is-preparing-burn");
        this.ensureCanvases(false);
      }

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
      this.mediaEl.classList.remove("is-preparing-burn");
      if (this.mode === "idle") return;

      if (this.mode === "smoldering" && this.progress <= 0.001) {
        this.mode = "cooling";
        this.phaseStart = now;
        this.startLoop();
        return;
      }

      this.mode = "healing";
      this.smolder = 0;
      this.phaseStart = now - (1 - this.progress) * HEAL_DURATION_MS;
      this.cardEl.dataset.burned = "false";
      this.mediaEl.classList.remove("is-smoldering", "is-burning", "is-burned");
      this.startLoop();
    }

    sampleFrontierPoint(w, h, alongFront) {
      if (!alongFront) {
        return {
          x: w * (0.05 + Math.random() * 0.14),
          y: h * (0.79 + Math.random() * 0.14),
        };
      }
      const angle = -Math.PI * 0.54 + Math.random() * Math.PI * 0.62;
      const maxR = Math.hypot(w * 0.96, h * 0.96);
      const normFront = Math.max(0.02, this.progress * 1.08 - 0.08);
      const r = normFront * maxR + (Math.random() - 0.5) * (w * 0.05);
      return {
        x: w * 0.09 + Math.cos(angle) * r,
        y: h * 0.89 + Math.sin(angle) * r,
      };
    }

    spawnParticles(w, h, alongFront, dpr) {
      if (this.sparks.length < 48) {
        const pt = this.sampleFrontierPoint(w, h, alongFront);
        if (pt.x > -8 && pt.x < w + 8 && pt.y > -8 && pt.y < h + 8) {
          const life = 0.75 + Math.random() * 1.1;
          this.sparks.push({
            x: pt.x,
            y: pt.y,
            px: pt.x,
            py: pt.y,
            vx: (Math.random() - 0.42) * 26 * dpr,
            vy: -(24 + Math.random() * 52) * dpr,
            size: (2.2 + Math.random() * 2.4) * dpr,
            life,
            maxLife: life,
            phase: Math.random() * Math.PI * 2,
            hot: Math.random() > 0.35,
          });
        }
      }

      if (this.smokePuffs.length < 18 && Math.random() < (alongFront ? 0.35 : 0.2)) {
        const pt = this.sampleFrontierPoint(w, h, alongFront);
        if (pt.x > -16 && pt.x < w + 16 && pt.y > -16 && pt.y < h + 16) {
          const life = 1.3 + Math.random() * 1.1;
          this.smokePuffs.push({
            x: pt.x,
            y: pt.y,
            vx: (Math.random() - 0.45) * 12 * dpr,
            vy: -(18 + Math.random() * 22) * dpr,
            size: (22 + Math.random() * 24) * dpr,
            grow: (26 + Math.random() * 20) * dpr,
            life,
            maxLife: life,
          });
        }
      }

      if (alongFront && this.ashFlakes.length < 20 && Math.random() < 0.32) {
        const pt = this.sampleFrontierPoint(w, h, true);
        if (pt.x > 0 && pt.x < w && pt.y > 0 && pt.y < h) {
          const life = 0.95 + Math.random() * 1.05;
          this.ashFlakes.push({
            x: pt.x,
            y: pt.y,
            vx: (Math.random() - 0.38) * 22 * dpr,
            vy: -(12 + Math.random() * 28) * dpr,
            w: (1.6 + Math.random() * 2.4) * dpr,
            h: (0.9 + Math.random() * 1.5) * dpr,
            rot: Math.random() * Math.PI * 2,
            vrot: (Math.random() - 0.5) * 4.2,
            glow: Math.random() < 0.4,
            life,
            maxLife: life,
          });
        }
      }
    }

    updateAndDrawParticles(dt) {
      if (!this.fxCtx || !this.fxCanvas) return;
      const ctx = this.fxCtx;
      const sprites = getParticleSprites();
      ctx.clearRect(0, 0, this.fxCanvas.width, this.fxCanvas.height);

      // 1. Pre-baked smoke wisps (fast drawImage!)
      for (let i = this.smokePuffs.length - 1; i >= 0; i--) {
        const sm = this.smokePuffs[i];
        sm.life -= dt;
        if (sm.life <= 0) {
          this.smokePuffs.splice(i, 1);
          continue;
        }
        sm.x += (sm.vx + Math.sin(sm.life * 2.6 + i) * 5) * dt;
        sm.y += sm.vy * dt;
        sm.size += sm.grow * dt;

        const prog = 1 - sm.life / sm.maxLife;
        ctx.globalAlpha = Math.sin(prog * Math.PI) * 0.72;
        ctx.drawImage(sprites.smoke, sm.x - sm.size * 0.5, sm.y - sm.size * 0.5, sm.size, sm.size);
      }
      ctx.globalAlpha = 1;

      // 2. Tumbling charcoal ash flakes
      for (let i = this.ashFlakes.length - 1; i >= 0; i--) {
        const a = this.ashFlakes[i];
        a.life -= dt;
        if (a.life <= 0) {
          this.ashFlakes.splice(i, 1);
          continue;
        }
        a.x += (a.vx + Math.sin(a.life * 4.8 + i) * 12) * dt;
        a.y += a.vy * dt;
        a.rot += a.vrot * dt;

        const t = a.life / a.maxLife;
        ctx.save();
        ctx.translate(a.x, a.y);
        ctx.rotate(a.rot);
        ctx.globalAlpha = Math.min(0.82, t * 1.15);
        ctx.fillStyle = a.glow && t > 0.55 ? "#5a220c" : "#150e0b";
        ctx.fillRect(-a.w * 0.5, -a.h * 0.5, a.w, a.h);
        if (a.glow && t > 0.55) {
          ctx.fillStyle = "rgba(255, 138, 38, 0.85)";
          ctx.fillRect(-a.w * 0.2, -a.h * 0.2, a.w * 0.4, a.h * 0.4);
        }
        ctx.restore();
      }

      // 3. Crisp pre-baked additive micro-sparks with motion streaks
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
        const curl = Math.sin(s.life * 6.8 + s.phase) * 15;
        s.x += (s.vx + curl) * dt;
        s.y += s.vy * dt;
        s.vy *= Math.max(0.94, 1 - dt * 0.3);

        const t = s.life / s.maxLife;
        const flicker = 0.7 + 0.3 * Math.sin(s.life * 22 + s.phase);
        const alpha = Math.min(1, t * 1.35) * flicker;

        ctx.globalAlpha = alpha * 0.65;
        ctx.strokeStyle = s.hot ? "#ffd07a" : "#ff7b28";
        ctx.lineWidth = Math.max(1, s.size * 0.22);
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(s.px, s.py);
        ctx.lineTo(s.x, s.y);
        ctx.stroke();

        ctx.globalAlpha = alpha;
        const stamp = s.hot ? sprites.sparkHot : sprites.sparkWarm;
        const sz = s.size * (0.75 + 0.35 * t);
        ctx.drawImage(stamp, s.x - sz * 0.5, s.y - sz * 0.5, sz, sz);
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
      const mask = `radial-gradient(circle at 9% 89%, transparent ${r - 3}%, rgba(0,0,0,0.35) ${r}%, black ${r + 8}%)`;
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
        const dt = Math.min(0.033, Math.max(0.001, (now - this.lastFrame) / 1000));
        this.lastFrame = now;
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        if (this.mode === "smoldering") {
          const elapsed = now - this.hoverStart;
          if (elapsed >= IGNITE_AT_MS) {
            if (!reduced && !this.snapshotReady) this.ensureCanvases(false);
            this.mode = "burning";
            this.phaseStart = now;
            this.mediaEl.classList.add("is-burning");
          } else if (elapsed >= SMOLDER_START_MS) {
            if (!reduced && !this.snapshotReady) this.ensureCanvases(false);
            const rawS = (elapsed - SMOLDER_START_MS) / (IGNITE_AT_MS - SMOLDER_START_MS);
            this.smolder = rawS * rawS;
            this.mediaEl.classList.add("is-smoldering");
            this.spawnAccum += dt * (2.5 + this.smolder * 7.5);
            if (!reduced && this.fxCanvas && this.spawnAccum >= 1) {
              this.spawnAccum -= 1;
              this.spawnParticles(this.fxCanvas.width, this.fxCanvas.height, false, dpr);
            }
          }
        } else if (this.mode === "cooling") {
          this.smolder = Math.max(0, this.smolder - dt * 1.8);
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
            const smooth = raw * raw * (3.0 - 2.0 * raw);
            this.progress = raw * 0.68 + smooth * 0.32;
            // Seamlessly decay smolder glow over ~0.42s as erupting flames take over (zero blink!)
            this.smolder = Math.max(0, this.smolder - dt * 2.4);

            // Time-based particle spawn rate (identical smoothness on 60Hz, 120Hz, 144Hz!)
            if (this.fxCanvas && this.progress < 0.92) {
              this.spawnAccum += dt * 24;
              while (this.spawnAccum >= 1) {
                this.spawnAccum -= 1;
                this.spawnParticles(this.fxCanvas.width, this.fxCanvas.height, true, dpr);
              }
            }
          }
          this.mediaEl.classList.toggle("ru-logo-visible", this.progress > 0.56);

          if (this.progress >= 1) {
            this.mode = "burned";
            this.smolder = 0;
            this.cardEl.dataset.burned = "true";
            this.mediaEl.classList.remove("is-smoldering", "is-burning");
            this.mediaEl.classList.add("is-burned", "ru-logo-visible");
          }
        } else if (this.mode === "healing") {
          this.smolder = 0;
          if (reduced) {
            this.progress = Math.max(0, 1 - (now - this.phaseStart) / 300);
            if (this.enLayer) this.enLayer.style.opacity = String(1 - this.progress);
          } else {
            const raw = Math.min(1, (now - this.phaseStart) / HEAL_DURATION_MS);
            const smooth = raw * raw * (3.0 - 2.0 * raw);
            this.progress = Math.max(0, 1 - smooth);
            if (this.fxCanvas && this.progress > 0.08) {
              this.spawnAccum += dt * 8;
              while (this.spawnAccum >= 1) {
                this.spawnAccum -= 1;
                this.spawnParticles(this.fxCanvas.width, this.fxCanvas.height, true, dpr);
              }
            }
          }
          this.mediaEl.classList.toggle("ru-logo-visible", this.progress > 0.5);

          if (this.progress <= 0.001) {
            // Immediately restore crisp EN DOM layer once paper has fully reformed (zero lingering spot!)
            this.setDOMActiveVisuals(false);
            if (!this.hasActiveParticles()) {
              this.resetToIdle();
              return;
            }
          }
        }

        if (!reduced) {
          if (this.useWebGL && this.glRenderer && (this.smolder > 0.001 || this.progress > 0.001)) {
            this.setDOMActiveVisuals(true);
            this.glRenderer.draw(this.progress, this.smolder, now / 1000);
          } else if (this.useWebGL) {
            this.setDOMActiveVisuals(false);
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
      this.spawnAccum = 0;
      this.sparks.length = 0;
      this.ashFlakes.length = 0;
      this.smokePuffs.length = 0;
      this.cardEl.dataset.burned = "false";
      this.mediaEl.classList.remove("is-preparing-burn", "is-smoldering", "is-burning", "is-burned", "ru-logo-visible");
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
    // Pre-generate shared noise texture & particle sprites once during idle time
    if (!sharedNoiseCanvas) {
      const prewarm = () => {
        getSharedNoiseCanvas();
        getParticleSprites();
      };
      if (typeof requestIdleCallback === "function") requestIdleCallback(prewarm);
      else setTimeout(prewarm, 120);
    }

    for (const mediaEl of containerEl.querySelectorAll('.card-media[data-has-burn="true"]')) {
      if (activeControllers.has(mediaEl)) continue;
      const cardEl = mediaEl.closest(".game-card");
      if (!cardEl) continue;
      activeControllers.set(mediaEl, new BurnCardController(cardEl, mediaEl));
    }
  };
})();
