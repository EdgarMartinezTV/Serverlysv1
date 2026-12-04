/**
 * Snowfall engine — WebGL2, instanced, stateless.
 *
 * WHY STATELESS. Every flake's position is a pure function of (its random
 * seed, the simulated time, the integrated wind) evaluated in the vertex
 * shader. The CPU never touches a flake after start-up: per frame it uploads
 * a handful of uniforms and issues one draw call per depth plane. That is what
 * keeps a few hundred flakes at 60 fps on a phone without heat.
 *
 *   fall    terminal velocity per flake (drag already balanced gravity — real
 *           snow reaches it within centimetres), plus a slow vertical flutter
 *   drift   global wind, integrated on the CPU (gusts ease in and out), scaled
 *           per plane by parallax so near flakes cross the screen faster
 *   eddies  two incommensurate sines per flake + a height-dependent term, so
 *           no two flakes move in step and the pattern never visibly repeats
 *   tumble  in-plane spin plus a flip (foreshortening) that occasionally turns
 *           a crystal face-on to the key light — that is the glint
 *   recycle a flake leaving the bottom re-enters above the top with a NEW
 *           column (hashed from its cycle count), always off screen
 *
 * Time is simulated time (paused time does not advance), so movement is frame
 * rate independent and resumes exactly where it stopped.
 *
 * WHERE IT RUNS: inside a Web Worker on OffscreenCanvas (snow.worker.ts), so
 * shader compilation, texture upload and every draw happen off the main
 * thread. Measured 2026-12-04: on the main thread, the GPU driver's
 * synchronous shader/pipeline compile alone was a 1.6 s (desktop) to 6.6 s
 * (mobile) long task in Lighthouse. This file is the GL core; the loop lives
 * in the worker, and snowfall.tsx only reports size and visibility.
 */
import type { SnowEffect, SnowLayer } from "@/campaigns/types";
import { ATLAS_COLS, ATLAS_ROWS } from "./snow-atlas";

const VERT = `#version 300 es
precision highp float;
layout(location=0) in vec2 a_corner;
layout(location=1) in vec4 a_seed;   // column, height phase, motion phase, glint chance
layout(location=2) in vec4 a_props;  // size px, speed px/s, alpha, sprite
layout(location=3) in vec4 a_motion; // sway amp px, sway freq, spin rad/s, flutter freq
uniform vec2 u_res;
uniform float u_dpr;
uniform float u_time;
uniform float u_wind;
uniform float u_windNow;
uniform float u_parallax;
uniform float u_row;
uniform float u_gap;
uniform vec3 u_ground;
uniform vec4 u_key;      // x, y, radius, strength (hero fractions)
uniform float u_clear;   // text clearance for front planes
uniform vec4 u_warm0;    // warm practical lights: x, y, radius, strength
uniform vec4 u_warm1;
out vec2 v_uv;
out vec2 v_local;
out float v_alpha;
out vec3 v_color;

float hash(float n) { return fract(sin(n) * 43758.5453123); }

void main() {
  float size = a_props.x;
  float t = u_time;
  float ph = a_seed.z * 6.28318;
  float margin = size * 0.8 + a_motion.x * 1.4 + 16.0;
  float spanX = u_res.x + margin * 2.0;
  // u_gap > 1 leaves empty sky between passes: rare visitors (bokeh).
  float spanY = (u_res.y + margin * 2.0) * u_gap;

  float fall = a_props.y * t + a_seed.y * spanY;
  float cycle = floor(fall / spanY);
  float y = fall - cycle * spanY - margin;
  y += 5.0 * sin(t * a_motion.w * 0.6 + ph);

  float column = fract(a_seed.x + hash(cycle * 17.137 + a_seed.w * 311.7));
  float sway = a_motion.x * (sin(t * a_motion.y + ph) + 0.38 * sin(t * a_motion.y * 2.71 + ph * 1.7));
  sway += a_motion.x * 0.45 * sin(y * 0.011 + t * 0.29 + ph * 2.3);
  float x = column * spanX + u_wind * u_parallax + sway + margin;
  x = mod(x, spanX) - margin;

  float flip = cos(t * a_motion.w + ph * 3.1);
  float face = mix(0.28, 1.0, abs(flip));
  float ang = ph + a_motion.z * t + u_windNow * 0.006 * u_parallax;
  vec2 c = a_corner * vec2(size * face, size) * 0.5;
  float cs = cos(ang), sn = sin(ang);
  vec2 p = vec2(x, y) + vec2(c.x * cs - c.y * sn, c.x * sn + c.y * cs);
  gl_Position = vec4(p.x / u_res.x * 2.0 - 1.0, 1.0 - p.y / u_res.y * 2.0, 0.0, 1.0);

  vec2 cell = a_corner * 0.5 + 0.5;
  cell = mix(vec2(0.012), vec2(0.988), cell);
  v_uv = (vec2(a_props.w, u_row) + cell) / vec2(${ATLAS_COLS}.0, ${ATLAS_ROWS}.0);
  v_local = a_corner;

  // Light. Cold white, warmed toward the blue of the ground near the foot of
  // the hero, brighter under the overhead key light.
  vec2 n = vec2(x, y) / u_res;
  float aspect = u_res.x / u_res.y;
  float low = smoothstep(0.3, 1.05, n.y);
  vec3 col = mix(vec3(0.9, 0.94, 1.0), u_ground, low * 0.6);
  float kd = distance(n * vec2(aspect, 1.0), u_key.xy * vec2(aspect, 1.0));
  float key = 1.0 - smoothstep(0.0, u_key.z * aspect, kd);
  col *= 0.78 + key * u_key.w;
  // Warm-white string lights: flakes drifting past them pick up their colour.
  vec3 warmCol = vec3(1.0, 0.84, 0.62);
  float w0 = 1.0 - smoothstep(0.0, u_warm0.z, distance(n * vec2(aspect, 1.0), u_warm0.xy * vec2(aspect, 1.0)));
  float w1 = 1.0 - smoothstep(0.0, u_warm1.z, distance(n * vec2(aspect, 1.0), u_warm1.xy * vec2(aspect, 1.0)));
  float warm = w0 * w0 * u_warm0.w + w1 * w1 * u_warm1.w;
  col = mix(col, warmCol * 1.15, clamp(warm, 0.0, 0.85));
  // Glint: some crystals flash as a face turns toward the light.
  float glint = step(0.72, a_seed.w) * pow(abs(flip), 28.0) * (0.35 + key);
  col += vec3(glint * 0.9);

  float alpha = a_props.z;
  // Sub-pixel flakes: keep their energy instead of letting the mip average them away.
  alpha *= clamp(5.0 / (size * u_dpr), 1.0, 2.6);
  // Keep the offer readable: front planes thin out over the centred text.
  vec2 q = (n - vec2(0.5, 0.46)) / vec2(0.34, 0.3);
  alpha *= 1.0 - u_clear * (1.0 - smoothstep(0.55, 1.0, length(q)));
  // Flicker of the glint also lifts alpha a touch.
  alpha = min(1.0, alpha * (1.0 + glint * 0.6));
  v_alpha = alpha;
  v_color = min(col, vec3(1.25));
}`;

const FRAG = `#version 300 es
precision mediump float;
in vec2 v_uv;
in vec2 v_local;
in float v_alpha;
in vec3 v_color;
uniform sampler2D u_tex;
uniform float u_bokeh;
uniform float u_fade;
out vec4 o;
void main() {
  float a;
  if (u_bokeh > 0.5) {
    // A flake right in front of the lens: a soft disc with a slightly
    // brighter edge, the way a fast lens renders an out-of-focus point.
    float d = length(v_local);
    float disc = 1.0 - smoothstep(0.78, 1.0, d);
    float rim = smoothstep(0.5, 0.92, d) * disc;
    a = disc * 0.6 + rim * 0.4;
    a *= 0.85 + 0.3 * texture(u_tex, v_uv).a;
  } else {
    a = texture(u_tex, v_uv).a;
  }
  a *= v_alpha * u_fade;
  o = vec4(v_color * a, a);
}`;

/** Cold mist: soft banks drifting with the wind along the foot of the hero. */
const MIST_VERT = `#version 300 es
layout(location=0) in vec2 a_corner;
uniform float u_height;
out vec2 v_p;
void main() {
  // Quad over the bottom u_height of the hero only: no fill cost above it.
  float y = mix(1.0 - u_height, 1.0, a_corner.y * 0.5 + 0.5);
  v_p = vec2(a_corner.x * 0.5 + 0.5, y);
  gl_Position = vec4(a_corner.x, 1.0 - y * 2.0, 0.0, 1.0);
}`;

const MIST_FRAG = `#version 300 es
precision highp float;
in vec2 v_p;
uniform vec2 u_res;
uniform float u_time;
uniform float u_drift;
uniform float u_height;
uniform float u_strength;
uniform vec3 u_tint;
uniform float u_fade;
out vec4 o;
float bank(vec2 p, float cx, float cy, vec2 r, float speed, float aspect) {
  // Centre wraps across a span wider than the screen, so a bank leaves on
  // one side fully faded and returns on the other unseen.
  float span = aspect + 1.6;
  float x = mod(cx * span + u_drift * speed + u_time * speed * 0.004, span) - 0.8;
  vec2 d = (p - vec2(x, cy)) / r;
  return exp(-dot(d, d));
}
void main() {
  float aspect = u_res.x / u_res.y;
  float y = (v_p.y - (1.0 - u_height)) / u_height;
  vec2 p = vec2(v_p.x * aspect, y);
  float m = 0.0;
  m += bank(p, 0.05, 1.00, vec2(0.55, 0.42), 1.0, aspect) * 0.9;
  m += bank(p, 0.32, 0.90, vec2(0.45, 0.36), 0.7, aspect) * 0.7;
  m += bank(p, 0.58, 1.05, vec2(0.60, 0.45), 1.2, aspect) * 0.85;
  m += bank(p, 0.80, 0.95, vec2(0.40, 0.33), 0.85, aspect) * 0.65;
  m += bank(p, 0.45, 1.10, vec2(0.80, 0.30), 0.5, aspect) * 0.6;
  m *= smoothstep(0.0, 0.75, y);
  float a = clamp(m, 0.0, 1.0) * u_strength * u_fade;
  o = vec4(u_tint * a, a);
}`;

/* ── Instance data ────────────────────────────────────────────────────────── */

/** Pool sized for a 2560×1600 hero; smaller heroes draw a prefix of it. */
const POOL_MEGAPIXELS = 4.1;
const FLOATS = 12;

export function mulberry(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), s | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function buildInstances(layer: SnowLayer, pool: number, seed: number): Float32Array {
  const r = mulberry(seed);
  const data = new Float32Array(pool * FLOATS);
  const lerp = (a: [number, number], k: number) => a[0] + (a[1] - a[0]) * k;
  for (let i = 0; i < pool; i++) {
    const o = i * FLOATS;
    // Size and speed correlate (bigger flakes fall a little faster), with noise.
    const k = Math.pow(r(), 1.6);
    const size = lerp(layer.size, k);
    const speed = lerp(layer.speed, Math.min(1, Math.max(0, k * 0.6 + r() * 0.4)));
    data[o + 0] = r();
    data[o + 1] = r();
    data[o + 2] = r();
    data[o + 3] = r();
    data[o + 4] = size;
    data[o + 5] = speed;
    data[o + 6] = lerp(layer.alpha, r());
    data[o + 7] = layer.sprites[Math.floor(r() * layer.sprites.length)];
    data[o + 8] = lerp(layer.sway, r());
    data[o + 9] = 0.25 + r() * 0.55; // sway rad/s
    data[o + 10] = (r() - 0.5) * (layer.focus >= 2 ? 0.8 : 1.6); // spin rad/s
    data[o + 11] = 0.6 + r() * 1.6; // flutter rad/s
  }
  return data;
}

/* ── One canvas, one GL context, one or two depth planes ─────────────────── */

type Plane = { layer: SnowLayer; vao: WebGLVertexArrayObject; pool: number };

export class PlaneRenderer {
  readonly gl: WebGL2RenderingContext;
  private prog: WebGLProgram;
  private u: Record<string, WebGLUniformLocation | null> = {};
  private planes: Plane[] = [];
  private buffers: WebGLBuffer[] = [];
  private tex: WebGLTexture;
  private mist: { prog: WebGLProgram; vao: WebGLVertexArrayObject; u: Record<string, WebGLUniformLocation | null> } | null = null;

  constructor(
    readonly canvas: OffscreenCanvas,
    layers: SnowLayer[],
    atlas: OffscreenCanvas,
    seed: number,
    withMist: boolean,
  ) {
    const gl = canvas.getContext("webgl2", {
      alpha: true,
      premultipliedAlpha: true,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: "low-power",
      preserveDrawingBuffer: false,
    }) as WebGL2RenderingContext | null;
    if (!gl) throw new Error("webgl2");
    if (softwareGL(gl)) {
      gl.getExtension("WEBGL_lose_context")?.loseContext();
      throw new Error("software webgl");
    }
    this.gl = gl;
    this.prog = link(gl, VERT, FRAG);
    for (const n of ["u_res", "u_dpr", "u_time", "u_wind", "u_windNow", "u_parallax", "u_row", "u_gap", "u_ground", "u_key", "u_clear", "u_tex", "u_bokeh", "u_fade", "u_warm0", "u_warm1"]) {
      this.u[n] = gl.getUniformLocation(this.prog, n);
    }

    this.tex = gl.createTexture()!;
    gl.bindTexture(gl.TEXTURE_2D, this.tex);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, atlas);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

    const corners = gl.createBuffer()!;
    this.buffers.push(corners);
    gl.bindBuffer(gl.ARRAY_BUFFER, corners);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

    layers.forEach((layer, i) => {
      const pool = Math.ceil(layer.perMegapixel * POOL_MEGAPIXELS * 1.4) + 2;
      const vao = gl.createVertexArray()!;
      gl.bindVertexArray(vao);
      gl.bindBuffer(gl.ARRAY_BUFFER, corners);
      gl.enableVertexAttribArray(0);
      gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
      const inst = gl.createBuffer()!;
      this.buffers.push(inst);
      gl.bindBuffer(gl.ARRAY_BUFFER, inst);
      gl.bufferData(gl.ARRAY_BUFFER, buildInstances(layer, pool, seed + i * 101), gl.STATIC_DRAW);
      for (let a = 0; a < 3; a++) {
        gl.enableVertexAttribArray(1 + a);
        gl.vertexAttribPointer(1 + a, 4, gl.FLOAT, false, FLOATS * 4, a * 16);
        gl.vertexAttribDivisor(1 + a, 1);
      }
      this.planes.push({ layer, vao, pool });
    });
    if (withMist) {
      const prog = link(gl, MIST_VERT, MIST_FRAG);
      const vao = gl.createVertexArray()!;
      gl.bindVertexArray(vao);
      gl.bindBuffer(gl.ARRAY_BUFFER, corners);
      gl.enableVertexAttribArray(0);
      gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
      const u: Record<string, WebGLUniformLocation | null> = {};
      for (const n of ["u_res", "u_time", "u_drift", "u_height", "u_strength", "u_tint", "u_fade"]) u[n] = gl.getUniformLocation(prog, n);
      this.mist = { prog, vao, u };
    }
    gl.bindVertexArray(null);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  }

  /** Resolves once every program has finished compiling; throws if one failed. */
  async ready() {
    await linked(this.gl, this.prog);
    if (this.mist) await linked(this.gl, this.mist.prog);
  }

  resize(w: number, h: number, dpr: number) {
    const W = Math.max(1, Math.round(w * dpr));
    const H = Math.max(1, Math.round(h * dpr));
    if (this.canvas.width !== W || this.canvas.height !== H) {
      this.canvas.width = W;
      this.canvas.height = H;
    }
  }

  draw(f: FrameState) {
    const { gl } = this;
    gl.viewport(0, 0, this.canvas.width, this.canvas.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    let misted = !this.mist;
    for (const p of this.planes) {
      // Mist sits in front of the distant veil and behind everything nearer.
      if (!misted && p.layer.name !== "background") {
        this.drawMist(f);
        misted = true;
      }
      this.drawPlane(p, f);
    }
    if (!misted) this.drawMist(f);
    gl.bindVertexArray(null);
  }

  private drawMist(f: FrameState) {
    const m = this.mist;
    if (!m || !f.mist) return;
    const { gl } = this;
    gl.useProgram(m.prog);
    gl.uniform2f(m.u.u_res, f.w, f.h);
    gl.uniform1f(m.u.u_time, f.time);
    gl.uniform1f(m.u.u_drift, (f.windOffset * 0.05) / f.h);
    gl.uniform1f(m.u.u_height, f.mist.height);
    gl.uniform1f(m.u.u_strength, f.mist.strength);
    gl.uniform3fv(m.u.u_tint, f.mist.tint);
    gl.uniform1f(m.u.u_fade, f.fade);
    gl.bindVertexArray(m.vao);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }

  private drawPlane(p: Plane, f: FrameState) {
    const { gl, u } = this;
    gl.useProgram(this.prog);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.tex);
    gl.uniform1i(u.u_tex, 0);
    gl.uniform2f(u.u_res, f.w, f.h);
    gl.uniform1f(u.u_dpr, f.dpr);
    gl.uniform1f(u.u_time, f.time);
    gl.uniform1f(u.u_wind, f.windOffset);
    gl.uniform1f(u.u_windNow, f.wind);
    gl.uniform3fv(u.u_ground, f.ground);
    gl.uniform4fv(u.u_key, f.key);
    gl.uniform4fv(u.u_warm0, f.warm0);
    gl.uniform4fv(u.u_warm1, f.warm1);
    gl.uniform1f(u.u_fade, f.fade);
    const L = p.layer;
    const exact = L.perMegapixel * ((f.w * f.h) / 1e6) * f.density;
    const count = Math.min(p.pool, L.name === "extreme" ? Math.max(1, Math.round(exact)) : Math.round(exact));
    if (!count) return;
    gl.uniform1f(u.u_parallax, L.parallax);
    gl.uniform1f(u.u_row, Math.min(L.focus, 2));
    gl.uniform1f(u.u_bokeh, L.focus === 3 ? 1 : 0);
    gl.uniform1f(u.u_gap, L.name === "extreme" ? 2.6 : 1);
    gl.uniform1f(u.u_clear, L.plane === "front" ? f.clear : 0);
    gl.bindVertexArray(p.vao);
    gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, count);
  }

  destroy() {
    const { gl } = this;
    for (const p of this.planes) gl.deleteVertexArray(p.vao);
    if (this.mist) {
      gl.deleteVertexArray(this.mist.vao);
      gl.deleteProgram(this.mist.prog);
    }
    for (const b of this.buffers) gl.deleteBuffer(b);
    gl.deleteTexture(this.tex);
    gl.deleteProgram(this.prog);
    gl.getExtension("WEBGL_lose_context")?.loseContext();
  }
}

/**
 * Compile + link WITHOUT asking for the result: querying COMPILE/LINK_STATUS
 * forces the driver to finish synchronously (a long task on a slow phone).
 * Call linked() later, after the compile has had time to run.
 */
function link(gl: WebGL2RenderingContext, vs: string, fs: string): WebGLProgram {
  const sh = (type: number, src: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    return s;
  };
  const p = gl.createProgram()!;
  const v = sh(gl.VERTEX_SHADER, vs);
  const f = sh(gl.FRAGMENT_SHADER, fs);
  gl.attachShader(p, v);
  gl.attachShader(p, f);
  gl.linkProgram(p);
  pending.set(p, [v, f]);
  return p;
}
const pending = new WeakMap<WebGLProgram, [WebGLShader, WebGLShader]>();

/** Waits (across frames, if KHR_parallel_shader_compile exists) then verifies. */
async function linked(gl: WebGL2RenderingContext, p: WebGLProgram) {
  const ext = gl.getExtension("KHR_parallel_shader_compile");
  if (ext) {
    for (let i = 0; i < 120 && !gl.getProgramParameter(p, ext.COMPLETION_STATUS_KHR); i++) {
      await nextFrame();
    }
  }
  const sh = pending.get(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
    const log = (sh && (gl.getShaderInfoLog(sh[0]) || gl.getShaderInfoLog(sh[1]))) || gl.getProgramInfoLog(p);
    throw new Error(log ?? "link");
  }
  if (sh) {
    gl.deleteShader(sh[0]);
    gl.deleteShader(sh[1]);
  }
}

/** Software rasterisers draw WebGL on the CPU: snow there costs more than it gives. */
function softwareGL(gl: WebGL2RenderingContext) {
  const dbg = gl.getExtension("WEBGL_debug_renderer_info");
  const name = String(gl.getParameter(dbg ? dbg.UNMASKED_RENDERER_WEBGL : gl.RENDERER));
  return /swiftshader|llvmpipe|softpipe|software|basic render/i.test(name);
}

/* ── Wind ─────────────────────────────────────────────────────────────────── */

/**
 * Steady breeze + gusts that ease toward a new random target every few
 * seconds, + a slow wobble. Integrated into an offset the shader adds.
 */
export class Wind {
  offset = 0;
  now: number;
  private target: number;
  private next: number;
  private r = mulberry(4242);
  constructor(private cfg: SnowEffect["wind"]) {
    this.now = cfg.base;
    this.target = cfg.base;
    this.next = 3;
  }
  step(t: number, dt: number) {
    if (t >= this.next) {
      const calm = this.r() < 0.35;
      // Occasionally the air nearly stops, or even backs a little.
      this.target = calm ? this.cfg.base * (this.r() * 0.6 - 0.2) : this.cfg.base + this.cfg.gust * Math.pow(this.r(), 1.5);
      const [a, b] = this.cfg.gustEvery;
      this.next = t + a + this.r() * (b - a);
    }
    // Critically damped-ish easing: gusts build and die over ~3 s.
    this.now += (this.target - this.now) * (1 - Math.exp(-dt / 2.8));
    const wobble = Math.sin(t * 0.17) * 2.2 + Math.sin(t * 0.071 + 1.3) * 1.6;
    this.offset += (this.now + wobble) * dt;
  }
}

/* ── Shared types ─────────────────────────────────────────────────────────── */

export type FrameState = {
  w: number;
  h: number;
  dpr: number;
  time: number;
  wind: number;
  windOffset: number;
  ground: Float32Array;
  key: Float32Array;
  warm0: Float32Array;
  warm1: Float32Array;
  mist: { height: number; strength: number; tint: Float32Array } | null;
  clear: number;
  density: number;
  fade: number;
};

export function lightVec(l?: { x: number; y: number; radius: number; strength: number }) {
  return new Float32Array(l ? [l.x, l.y, l.radius, l.strength] : [0, 0, 1, 0]);
}

/** requestAnimationFrame where it exists (window, Chrome/Firefox workers), else a 60 Hz timer. */
export const nextFrame = (): Promise<number> =>
  new Promise((r) => {
    const g = globalThis as typeof globalThis & { requestAnimationFrame?: (cb: (t: number) => void) => number };
    if (typeof g.requestAnimationFrame === "function") g.requestAnimationFrame(r);
    else setTimeout(() => r(performance.now()), 16);
  });
