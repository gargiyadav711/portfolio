/* eslint-disable */
import React, { useEffect, useRef, useState } from "react";
import "./education.css";

const CARD_W = 360;
const CARD_H = 440;
const TEX_W = 1080;
const TEX_H = 1320;
const LOD_BIAS = "-0.5";
const TILT_CAM = 1400;
const NOISE_SIZE = 256;

const DUST_X = 160;
const DUST_Y = 196;
const DUST_COUNT = DUST_X * DUST_Y;

const DRAG_OMEGA = 34;
const SNAP_OMEGA = 9.5;
const STEP = 1 / 120;

const EDUCATION_ITEMS = [
  {
    id: "btech",
    degree: "B.Tech in Computer Science & Engineering",
    institution: "Ajay Kumar Garg Engineering College (AKGEC), Ghaziabad",
    period: "AUG 2025 – JUL 2029",
    scoreLabel: "CGPA",
    scoreValue: "9.2 / 10",
    summary:
      "Building frontend web applications, practicing DSA & OOP in Java, and actively contributing through BDCOA and Horizon.",
  },
  {
    id: "class12",
    degree: "Senior Secondary Education (PCM)",
    institution: "Girls' High School & College, Prayagraj",
    period: "2023 – 2024",
    scoreLabel: "PERCENTAGE",
    scoreValue: "92%",
    summary:
      "Focused on Mathematics, Physics, and Chemistry while developing analytical problem-solving habits and event leadership.",
  },
  {
    id: "class10",
    degree: "Secondary School Examination",
    institution: "Girls' High School & College, Prayagraj",
    period: "2021 – 2022",
    scoreLabel: "PERCENTAGE",
    scoreValue: "94%",
    summary:
      "Completed foundational coursework across Science, Mathematics, Social Studies, and Languages with strong academic consistency.",
  },
];

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(" ");
  let line = "";
  let currentY = y;
  for (let n = 0; n < words.length; n++) {
    const testLine = line + words[n] + " ";
    const metrics = ctx.measureText(testLine);
    if (metrics.width > maxWidth && n > 0) {
      ctx.fillText(line.trim(), x, currentY);
      line = words[n] + " ";
      currentY += lineHeight;
    } else {
      line = testLine;
    }
  }
  ctx.fillText(line.trim(), x, currentY);
  return currentY + lineHeight;
}

function roundBox(ctx, x, y, w, h, radius) {
  const r = Math.min(radius, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function paintEducationCard(ctx, item, index) {
  const sx = TEX_W / CARD_W;
  const sy = TEX_H / CARD_H;

  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalAlpha = 1;
  ctx.globalCompositeOperation = "source-over";

  // Deep obsidian-crimson universe card base
  const bgGrad = ctx.createLinearGradient(0, 0, TEX_W, TEX_H);
  bgGrad.addColorStop(0, "#1c090c");
  bgGrad.addColorStop(0.55, "#0d090b");
  bgGrad.addColorStop(1, "#18070a");
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, TEX_W, TEX_H);

  ctx.setTransform(sx, 0, 0, sy, 0, 0);

  // Ambient crimson nebula glow inside card
  const neb = ctx.createRadialGradient(
    CARD_W * 0.82,
    CARD_H * 0.16,
    10,
    CARD_W * 0.82,
    CARD_H * 0.16,
    220
  );
  neb.addColorStop(0, "rgba(227, 38, 54, 0.36)");
  neb.addColorStop(0.6, "rgba(140, 12, 24, 0.12)");
  neb.addColorStop(1, "rgba(10, 10, 12, 0)");
  ctx.fillStyle = neb;
  ctx.fillRect(0, 0, CARD_W, CARD_H);

  // Subtle star speckles inside card
  for (let s = 0; s < 26; s += 4) {
    const px = ((s * 73 + index * 41) % (CARD_W - 32)) + 16;
    const py = ((s * 137 + index * 29) % (CARD_H - 32)) + 16;
    ctx.fillStyle = "rgba(255, 75, 75, 0.55)";
    ctx.beginPath();
    ctx.arc(px, py, s % 3 === 0 ? 1.3 : 0.8, 0, Math.PI * 2);
    ctx.fill();
  }

  // Inner crisp border
  roundBox(ctx, 1.5, 1.5, CARD_W - 3, CARD_H - 3, 22);
  ctx.strokeStyle = "rgba(227, 38, 54, 0.52)";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  const pad = CARD_W * 0.067;
  const contentW = CARD_W - pad * 2;

  // Period
  ctx.textBaseline = "alphabetic";
  ctx.textAlign = "right";
  ctx.font = `600 ${CARD_W * 0.029}px "Inter", sans-serif`;
  ctx.fillStyle = "#9e9e9e";
  ctx.fillText(item.period, CARD_W - pad, CARD_H * 0.082);

  // Degree Title
  ctx.textAlign = "left";
  ctx.font = `700 ${CARD_W * 0.0583}px "Inter", sans-serif`;
  ctx.fillStyle = "#ffffff";
  let nextY = wrapText(
    ctx,
    item.degree,
    pad,
    CARD_H * 0.155,
    contentW,
    CARD_W * 0.0722
  );

  // Institution
  ctx.font = `400 ${CARD_W * 0.0361}px "Inter", sans-serif`;
  ctx.fillStyle = "#c8c8c8";
  nextY = wrapText(
    ctx,
    item.institution,
    pad,
    nextY + CARD_H * 0.009,
    contentW,
    CARD_W * 0.0528
  );

  // Score Box
  const boxY = nextY + CARD_H * 0.023;
  const boxH = CARD_H * 0.123;
  roundBox(ctx, pad, boxY, contentW, boxH, 12);
  ctx.fillStyle = "rgba(227, 38, 54, 0.14)";
  ctx.fill();
  ctx.strokeStyle = "rgba(255, 51, 51, 0.4)";
  ctx.lineWidth = 1;
  ctx.stroke();

  ctx.font = `600 ${CARD_W * 0.0306}px "Inter", sans-serif`;
  ctx.fillStyle = "#d8d8d8";
  ctx.textAlign = "left";
  ctx.fillText(item.scoreLabel, pad + CARD_W * 0.044, boxY + boxH * 0.59);

  ctx.font = `800 ${CARD_W * 0.0667}px "Inter", sans-serif`;
  ctx.fillStyle = "#ff4444";
  ctx.textAlign = "right";
  ctx.fillText(
    item.scoreValue,
    CARD_W - pad - CARD_W * 0.044,
    boxY + boxH * 0.65
  );

  // Summary
  ctx.textAlign = "left";
  ctx.font = `300 ${CARD_W * 0.0347}px "Inter", sans-serif`;
  ctx.fillStyle = "#bdbdbd";
  wrapText(
    ctx,
    item.summary,
    pad,
    boxY + boxH + CARD_H * 0.055,
    contentW,
    CARD_W * 0.05
  );

  ctx.setTransform(1, 0, 0, 1, 0, 0);
}

// ------------------------------------------------------------------ WebGL Shaders

const VS_HEAD = `#version 300 es
precision highp float;
precision highp int;
uniform vec2 uView;
uniform vec2 uCentre;
uniform vec4 uPlace;
uniform vec2 uShift;
vec4 toClip(vec2 p) {
    vec2 q = vec2(uPlace.x * p.x - uPlace.y * p.y, uPlace.y * p.x + uPlace.x * p.y);
    float w = 1.0 - q.y * uPlace.z / ${TILT_CAM.toFixed(1)};
    q.y *= uPlace.w;
    vec2 o = uCentre + uShift;
    return vec4(2.0 * (q.x + o.x * w) / uView.x - w, w - 2.0 * (q.y + o.y * w) / uView.y, 0.0, w);
}
`;

const FS_HEAD = `#version 300 es
precision highp float;
precision highp int;
precision highp sampler2DArray;
uniform sampler2DArray uTex;
uniform float uLayer;
uniform vec4 uCrop;
uniform vec2 uSize;
uniform float uRadius;
uniform float uAlpha;
out vec4 outColor;
float rrect(vec2 p, vec2 b, float r) {
    vec2 q = abs(p) - b + r;
    return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}
vec2 cropUv(vec2 uv) { return uCrop.xy + uv * uCrop.zw; }
float cardCover(vec2 uv) {
    float d = rrect((uv - 0.5) * uSize, uSize * 0.5, uRadius);
    float w = max(length(vec2(dFdx(d), dFdy(d))), 1e-4);
    return clamp(-d / w, 0.0, 1.0);
}
`;

const CLOUD = `
uniform sampler2D uNoise;
float vnoise(vec2 c) {
    vec2 i = floor(c), f = c - i;
    f = f * f * (3.0 - 2.0 * f);
    return textureLod(uNoise, (i + f + 0.5) / ${NOISE_SIZE.toFixed(1)}, 0.0).r;
}
float cloud(vec2 p) {
    return 0.62 * vnoise(p * 0.028) + 0.38 * vnoise(p * 0.071 + 19.0);
}
`;

const DUST_BODY_VS =
  VS_HEAD +
  `
in vec2 aP;
uniform vec2 uSize;
uniform vec4 uFlat;
out vec2 vUv;
void main() {
    vUv = aP + 0.5;
    gl_Position = toClip(aP * uSize * uFlat.y + vec2(uFlat.x, 0.0));
}
`;

const DUST_BODY_FS =
  FS_HEAD +
  CLOUD +
  `
in vec2 vUv;
uniform vec4 uFront;
void main() {
    float cover = cardCover(vUv);
    if (cover <= 0.0) discard;
    if (uFront.y >= 0.0) {
        float q = uFront.x > 0.0 ? vUv.x : 1.0 - vUv.x;
        float gone = q + uFront.z * (cloud(vUv * uSize + uLayer * 41.0) - 0.5) - uFront.y;
        ivec2 cell = ivec2(vUv * vec2(${DUST_X}.0, ${DUST_Y}.0));
        int id = cell.y * ${DUST_X} + cell.x;
        float speck = texelFetch(uNoise, ivec2(id & 255, (id >> 8) & 255), 0).g;
        if (gone + uFront.w * (speck - 0.5) > 0.0) discard;
    }
    vec3 col = texture(uTex, vec3(cropUv(vUv), uLayer), ${LOD_BIAS}).rgb;
    float a = cover * uAlpha;
    outColor = vec4(col * a, a);
}
`;

const DUST_VS =
  VS_HEAD +
  `
precision highp sampler2DArray;
uniform sampler2DArray uTex;
uniform float uLayer;
uniform vec4 uCrop;
uniform vec2 uSize;
uniform vec4 uFlat;
uniform vec4 uFront;
uniform vec4 uDust;
uniform float uThin;
uniform float uDust2;
uniform float uAlpha;
out vec3 vCol;
out float vA;
` +
  CLOUD +
  `
void main() {
    int id = gl_VertexID;
    int ix = id % ${DUST_X};
    int iy = id / ${DUST_X};
    vec4 r = texelFetch(uNoise, ivec2(id & 255, (id >> 8) & 255), 0);
    vec2 uv = (vec2(ix, iy) + 0.25 + 0.5 * r.xy) / vec2(${DUST_X}.0, ${DUST_Y}.0);
    float q = uFront.x > 0.0 ? uv.x : 1.0 - uv.x;
    float gone = q + uFront.z * (cloud(uv * uSize + uLayer * 41.0) - 0.5) - uFront.y;
    gone += uFront.w * (r.g - 0.5);
    if (gone < 0.0 || r.b < gone * uThin || r.a > uDust.w) {
        gl_Position = vec4(2.0, 2.0, 0.0, 1.0);
        gl_PointSize = 0.0;
        vCol = vec3(0.0);
        vA = 0.0;
        return;
    }
    float g = max(gone, 0.0);
    float side = uFront.x > 0.0 ? 1.0 : -1.0;
    vec2 s = (uv - 0.5) * uSize;
    float fan = (uv.y - 0.5) * g * uDust.y + (r.g - 0.5) * g * 0.42;
    vec2 p = s + vec2(side * g * uDust.x * (0.6 + 0.8 * r.r), fan * uSize.y);
    gl_Position = toClip(p * uFlat.y + vec2(uFlat.x, 0.0));
    gl_PointSize = uDust.z;
    vec3 texCol = textureLod(uTex, vec3(uCrop.xy + uv * uCrop.zw, uLayer), 1.0).rgb;
    // Tint dissolving grains with crimson cosmic ember glow
    vCol = mix(texCol, vec3(0.95, 0.16, 0.24), 0.35);
    float away = 1.0 - smoothstep(0.3, uDust2, g);
    vA = mix(0.96, 0.34 + 0.56 * r.a, smoothstep(0.0, 0.38, g)) * away * uAlpha;
}
`;

const DUST_FS = `#version 300 es
precision highp float;
in vec3 vCol;
in float vA;
out vec4 outColor;
void main() {
    vec2 c = gl_PointCoord - 0.5;
    float a = vA * clamp((0.5 - length(c)) * 3.2, 0.0, 1.0);
    if (a <= 0.003) discard;
    outColor = vec4(vCol * a, a);
}
`;

function compile(gl, type, src) {
  const s = gl.createShader(type);
  if (!s) return null;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  return s;
}

function makeProgram(gl, vs, fs, attribs) {
  const v = compile(gl, gl.VERTEX_SHADER, vs);
  const f = compile(gl, gl.FRAGMENT_SHADER, fs);
  const id = gl.createProgram();
  if (!v || !f || !id) return null;
  gl.attachShader(id, v);
  gl.attachShader(id, f);
  attribs.forEach((a, i) => gl.bindAttribLocation(id, i, a));
  gl.linkProgram(id);
  if (!gl.getProgramParameter(id, gl.LINK_STATUS)) return null;
  gl.deleteShader(v);
  gl.deleteShader(f);
  return { id, loc: {}, last: {} };
}

function slot(gl, p, name) {
  let s = p.last[name];
  if (!s) {
    p.loc[name] = gl.getUniformLocation(p.id, name);
    s = p.last[name] = new Float64Array(4).fill(NaN);
  }
  return s;
}

function set1(gl, p, name, a) {
  const s = slot(gl, p, name);
  if (s[0] === a) return;
  s[0] = a;
  gl.uniform1f(p.loc[name], a);
}

function set2(gl, p, name, a, b) {
  const s = slot(gl, p, name);
  if (s[0] === a && s[1] === b) return;
  s[0] = a;
  s[1] = b;
  gl.uniform2f(p.loc[name], a, b);
}

function set4(gl, p, name, a, b, c, d) {
  const s = slot(gl, p, name);
  if (s[0] === a && s[1] === b && s[2] === c && s[3] === d) return;
  s[0] = a;
  s[1] = b;
  s[2] = c;
  s[3] = d;
  gl.uniform4f(p.loc[name], a, b, c, d);
}

function seti(gl, p, name, a) {
  const s = slot(gl, p, name);
  if (s[0] === a) return;
  s[0] = a;
  gl.uniform1i(p.loc[name], a);
}

function mulberry(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function clamp01(v) {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function flatScale(a, depth, power) {
  return a <= 1
    ? 1 - depth * Math.pow(a, power)
    : Math.max(0.18, (1 - depth) * Math.pow(a, -0.85));
}

function CosmicStarfield() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    const stars = Array.from({ length: 90 }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.6 + (i % 4) * 0.45,
      speed: 0.7 + (i % 7) * 0.25,
      phase: i * 0.7,
      redTint: i % 4 === 0,
    }));

    const render = (now) => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth || 1200;
      const h = canvas.clientHeight || 800;
      if (
        canvas.width !== Math.round(w * dpr) ||
        canvas.height !== Math.round(h * dpr)
      ) {
        canvas.width = Math.max(1, Math.round(w * dpr));
        canvas.height = Math.max(1, Math.round(h * dpr));
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const t = now * 0.001;
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        if (!s.redTint) continue;
        const alpha =
          0.22 + 0.55 * (0.5 + 0.5 * Math.sin(t * s.speed + s.phase));
        ctx.beginPath();
        ctx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 51, 51, ${alpha.toFixed(3)})`;
        ctx.fill();
      }
      raf = requestAnimationFrame(render);
    };

    raf = requestAnimationFrame(render);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <canvas ref={canvasRef} className="edu-stars-canvas" aria-hidden="true" />
  );
}

export default function Education() {
  const hostRef = useRef(null);
  const canvasRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const stepToRef = useRef(null);

  useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    if (!host || !canvas) return;

    const gl = canvas.getContext("webgl2", {
      alpha: true,
      antialias: false,
      premultipliedAlpha: true,
      preserveDrawingBuffer: false,
    });
    if (!gl) return;

    const bodyProg = makeProgram(gl, DUST_BODY_VS, DUST_BODY_FS, ["aP"]);
    const dustProg = makeProgram(gl, DUST_VS, DUST_FS, []);
    if (!bodyProg || !dustProg) return;

    // Quad VAO
    const quadVao = gl.createVertexArray();
    const quadBuf = gl.createBuffer();
    gl.bindVertexArray(quadVao);
    gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([
        -0.5, -0.5, 0.5, -0.5, -0.5, 0.5, 0.5, -0.5, 0.5, 0.5, -0.5, 0.5,
      ]),
      gl.STATIC_DRAW
    );
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.bindVertexArray(null);

    const emptyVao = gl.createVertexArray();

    // Noise Texture
    const rand = mulberry(1337);
    const noiseData = new Uint8Array(NOISE_SIZE * NOISE_SIZE * 4);
    for (let i = 0; i < NOISE_SIZE * NOISE_SIZE; i++) {
      noiseData[i * 4] = Math.floor(rand() * 256);
      noiseData[i * 4 + 1] = Math.floor(rand() * 256);
      noiseData[i * 4 + 2] = Math.floor(rand() * 256);
      noiseData[i * 4 + 3] = Math.floor(rand() * 256);
    }
    const noiseTex = gl.createTexture();
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, noiseTex);
    gl.texImage2D(
      gl.TEXTURE_2D,
      0,
      gl.RGBA8,
      NOISE_SIZE,
      NOISE_SIZE,
      0,
      gl.RGBA,
      gl.UNSIGNED_BYTE,
      noiseData
    );
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT);

    // Card Texture Array
    const count = EDUCATION_ITEMS.length;
    const texArray = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D_ARRAY, texArray);
    gl.texStorage3D(gl.TEXTURE_2D_ARRAY, 4, gl.RGBA8, TEX_W, TEX_H, count);

    const paintCanvas = document.createElement("canvas");
    paintCanvas.width = TEX_W;
    paintCanvas.height = TEX_H;
    const pctx = paintCanvas.getContext("2d");

    EDUCATION_ITEMS.forEach((item, idx) => {
      paintEducationCard(pctx, item, idx);
      gl.texSubImage3D(
        gl.TEXTURE_2D_ARRAY,
        0,
        0,
        0,
        idx,
        TEX_W,
        TEX_H,
        1,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        paintCanvas
      );
    });
    gl.generateMipmap(gl.TEXTURE_2D_ARRAY);
    gl.texParameteri(
      gl.TEXTURE_2D_ARRAY,
      gl.TEXTURE_MIN_FILTER,
      gl.LINEAR_MIPMAP_LINEAR
    );
    gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

    let pos = 0;
    let vel = 0;
    let target = 0;
    let dragging = false;
    let dragStartX = 0;
    let dragStartPos = 0;
    let lastReportedIndex = 0;
    let raf = 0;
    let lastTime = performance.now();

    stepToRef.current = (idx) => {
      const currentWrapped = ((Math.round(pos) % count) + count) % count;
      let diff = idx - currentWrapped;
      if (diff > count / 2) diff -= count;
      if (diff < -count / 2) diff += count;
      target = Math.round(pos) + diff;
    };

    const onPointerDown = (e) => {
      dragging = true;
      dragStartX = e.clientX;
      dragStartPos = pos;
      vel = 0;
      try {
        canvas.setPointerCapture(e.pointerId);
      } catch {}
    };

    const onPointerMove = (e) => {
      if (!dragging) return;
      const dx = e.clientX - dragStartX;
      target = dragStartPos - dx / 360;
    };

    const onPointerUp = (e) => {
      if (!dragging) return;
      dragging = false;
      target = Math.round(target);
      try {
        canvas.releasePointerCapture(e.pointerId);
      } catch {}
    };

    const onWheel = (e) => {
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : 0;
      if (delta !== 0) {
        e.preventDefault();
        target += delta * 0.0022;
        clearTimeout(onWheel._snapTimer);
        onWheel._snapTimer = setTimeout(() => {
          target = Math.round(target);
        }, 140);
      }
    };

    canvas.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    canvas.addEventListener("wheel", onWheel, { passive: false });

    const render = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const omega = dragging ? DRAG_OMEGA : SNAP_OMEGA;
      let acc = dt;
      while (acc > 0) {
        const h = Math.min(STEP, acc);
        const f = -omega * omega * (pos - target) - 2 * omega * vel;
        vel += f * h;
        pos += vel * h;
        acc -= h;
      }

      const wrappedIdx = ((Math.round(pos) % count) + count) % count;
      if (wrappedIdx !== lastReportedIndex) {
        lastReportedIndex = wrappedIdx;
        setActiveIndex(wrappedIdx);
      }

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, host.clientWidth || 900);
      const h = Math.max(1, host.clientHeight || 540);
      const bw = Math.round(w * dpr);
      const bh = Math.round(h * dpr);
      if (canvas.width !== bw || canvas.height !== bh) {
        canvas.width = bw;
        canvas.height = bh;
      }

      gl.viewport(0, 0, bw, bh);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);

      const scaleUI = Math.min(1, w / 680);
      const pitch = 430 * scaleUI;
      const depth = 0.34;
      const power = 1.45;
      const dissolve = 1.05;
      const ragged = 0.28;
      const speckle = 0.22;
      const fadeOut = 1.35;

      // Sort back-to-front so center card renders last on top
      const slots = [-2, -1, 0, 1, 2].sort((a, b) => {
        const da = Math.abs(Math.round(pos) + a - pos);
        const db = Math.abs(Math.round(pos) + b - pos);
        return db - da;
      });

      for (const s of slots) {
        const cardSlot = Math.round(pos) + s;
        const d = cardSlot - pos;
        const absD = Math.abs(d);
        if (absD > 1.8) continue;

        const layer = ((cardSlot % count) + count) % count;
        const xOffset = d * pitch;
        const sc = flatScale(absD, depth, power);
        const alpha = clamp01(1 - Math.max(0, absD - 0.85) / (fadeOut - 0.85));
        if (alpha <= 0.005) continue;

        // Dissolve front progresses inward as card moves away from center
        const frontEdge = s === 0 ? -1 : clamp01(absD * dissolve);

        const sideDir = d >= 0 ? -1.0 : 1.0;

        // 1. Draw solid card body
        gl.useProgram(bodyProg.id);
        seti(gl, bodyProg, "uTex", 0);
        seti(gl, bodyProg, "uNoise", 1);
        set2(gl, bodyProg, "uView", w, h);
        set2(gl, bodyProg, "uCentre", w * 0.5, h * 0.5);
        set4(gl, bodyProg, "uPlace", 1, 0, 0, 1);
        set2(gl, bodyProg, "uShift", 0, 0);
        set1(gl, bodyProg, "uLayer", layer);
        set4(gl, bodyProg, "uCrop", 0, 0, 1, 1);
        set2(gl, bodyProg, "uSize", CARD_W * scaleUI, CARD_H * scaleUI);
        set1(gl, bodyProg, "uRadius", 22 * scaleUI);
        set1(gl, bodyProg, "uAlpha", alpha);
        set4(gl, bodyProg, "uFlat", xOffset, sc, 0, 0);
        set4(gl, bodyProg, "uFront", sideDir, frontEdge, ragged, speckle);

        gl.bindVertexArray(quadVao);
        gl.drawArrays(gl.TRIANGLES, 0, 6);

        // 2. Draw disintegrating dust particles
        if (frontEdge > 0.005) {
          gl.useProgram(dustProg.id);
          seti(gl, dustProg, "uTex", 0);
          seti(gl, dustProg, "uNoise", 1);
          set2(gl, dustProg, "uView", w, h);
          set2(gl, dustProg, "uCentre", w * 0.5, h * 0.5);
          set4(gl, dustProg, "uPlace", 1, 0, 0, 1);
          set2(gl, dustProg, "uShift", 0, 0);
          set1(gl, dustProg, "uLayer", layer);
          set4(gl, dustProg, "uCrop", 0, 0, 1, 1);
          set2(gl, dustProg, "uSize", CARD_W * scaleUI, CARD_H * scaleUI);
          set4(gl, dustProg, "uFlat", xOffset, sc, 0, 0);
          set4(gl, dustProg, "uFront", sideDir, frontEdge, ragged, speckle);
          set4(
            gl,
            dustProg,
            "uDust",
            195 * scaleUI,
            0.65,
            2.6 * dpr,
            0.92
          );
          set1(gl, dustProg, "uThin", 0.55);
          set1(gl, dustProg, "uDust2", 1.15);
          set1(gl, dustProg, "uAlpha", alpha);

          gl.bindVertexArray(emptyVao);
          gl.drawArrays(gl.POINTS, 0, DUST_COUNT);
        }
      }

      raf = requestAnimationFrame(render);
    };

    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
      canvas.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      canvas.removeEventListener("wheel", onWheel);
    };
  }, []);

  const handleKeyDown = (e) => {
    if (e.key === "ArrowRight") {
      stepToRef.current?.((activeIndex + 1) % EDUCATION_ITEMS.length);
    } else if (e.key === "ArrowLeft") {
      stepToRef.current?.(
        (activeIndex - 1 + EDUCATION_ITEMS.length) % EDUCATION_ITEMS.length
      );
    }
  };

  return (
    <section
      className="education-section"
      id="education"
      tabIndex={0}
      onKeyDown={handleKeyDown}
    >
      <CosmicStarfield />

      <div className="edu-container">
        <header className="edu-header">
          <h2 className="edu-heading">
            <span>EDUCATION</span>
          </h2>
        </header>

        <div ref={hostRef} className="edu-dust-stage">
          <canvas ref={canvasRef} className="edu-dust-canvas" />
        </div>

        <div
          className="edu-nav-pills"
          role="tablist"
          aria-label="Education stages"
        >
          {EDUCATION_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={activeIndex === idx}
              className={`edu-pill-btn ${
                activeIndex === idx ? "is-active" : ""
              }`}
              onClick={() => stepToRef.current?.(idx)}
            >
              {idx === 0 ? "B.Tech" : idx === 1 ? "Class XII" : "Class X"}
            </button>
          ))}
        </div>
        
      </div>
    </section>
  );
}