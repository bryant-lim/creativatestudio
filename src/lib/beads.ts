/**
 * Dependency-free WebGL renderer for the bead sculptures.
 *
 * Every shape is a stack of flat 2D drawings that get "inflated" into 3D and
 * filled with beads. Each bead is one GL point shaded as a lit sphere, so a
 * whole sculpture is a single draw call, cheap enough for phones.
 */

export type ShapeName =
  | "logo" | "browser" | "code" | "phone" | "chart" | "bot" | "lifebuoy"
  | "server" | "heart";

interface Layer {
  draw: (c: CanvasRenderingContext2D) => void;
  /** Centre of the layer on the depth axis. */
  z: number;
  /** Half thickness. */
  depth: number;
  /** Edge rounding radius, in drawing pixels. */
  round: number;
}

const SIZE = 200;
const FLOATS = 8; // x y z radius | r g b seed
const CYAN = "#0ceaf5";
const BLUE = "#4f8df7";
const PURPLE = "#8b5cf6";
const MAGENTA = "#f012f0";
const DEEP = "#3b2a86";

const rect = (
  c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number, fill: string | CanvasGradient,
) => {
  c.fillStyle = fill;
  c.beginPath();
  // roundRect is missing on older in-app browsers.
  c.moveTo(x + r, y);
  c.arcTo(x + w, y, x + w, y + h, r);
  c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r);
  c.arcTo(x, y, x + w, y, r);
  c.fill();
};

const dot = (c: CanvasRenderingContext2D, x: number, y: number, r: number, fill: string) => {
  c.fillStyle = fill;
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  c.fill();
};

/** The logo's own diagonal: magenta bottom-left to cyan top-right. */
const brand = (c: CanvasRenderingContext2D) => {
  const g = c.createLinearGradient(30, 170, 170, 30);
  g.addColorStop(0, MAGENTA);
  g.addColorStop(0.5, PURPLE);
  g.addColorStop(1, CYAN);
  return g;
};

const stroke = (c: CanvasRenderingContext2D, width: number, points: number[][]) => {
  c.strokeStyle = brand(c);
  c.lineWidth = width;
  c.lineCap = c.lineJoin = "round";
  c.beginPath();
  points.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
  c.stroke();
};

const SHAPES: Record<Exclude<ShapeName, "logo">, Layer[]> = {
  browser: [
    { z: 0, depth: 0.08, round: 8, draw: (c) => rect(c, 12, 32, 176, 136, 14, DEEP) },
    { z: 0.12, depth: 0.05, round: 6, draw: (c) => rect(c, 12, 32, 176, 24, 11, PURPLE) },
    {
      z: 0.2, depth: 0.05, round: 5, draw: (c) => {
        rect(c, 26, 70, 72, 14, 6, CYAN);
        rect(c, 26, 92, 54, 11, 5, BLUE);
        rect(c, 26, 134, 148, 20, 7, BLUE);
      },
    },
    {
      z: 0.3, depth: 0.08, round: 8, draw: (c) => {
        rect(c, 112, 68, 62, 54, 10, brand(c));
        rect(c, 26, 111, 44, 15, 7, MAGENTA);
      },
    },
  ],
  code: [
    {
      z: 0, depth: 0.2, round: 13, draw: (c) => {
        stroke(c, 24, [[58, 54], [20, 100], [58, 146]]);
        stroke(c, 24, [[142, 54], [180, 100], [142, 146]]);
        stroke(c, 22, [[116, 38], [84, 162]]);
      },
    },
  ],
  phone: [
    { z: 0, depth: 0.12, round: 10, draw: (c) => rect(c, 50, 8, 100, 184, 20, PURPLE) },
    { z: 0.13, depth: 0.03, round: 4, draw: (c) => rect(c, 59, 22, 82, 156, 10, DEEP) },
    {
      z: 0.24, depth: 0.07, round: 7, draw: (c) => {
        rect(c, 67, 32, 66, 44, 9, brand(c));
        rect(c, 67, 84, 29, 29, 8, CYAN);
        rect(c, 104, 84, 29, 29, 8, BLUE);
        rect(c, 67, 121, 29, 29, 8, BLUE);
        rect(c, 104, 121, 29, 29, 8, MAGENTA);
        rect(c, 82, 160, 36, 9, 4, CYAN);
      },
    },
  ],
  chart: [
    {
      z: 0, depth: 0.17, round: 8, draw: (c) => {
        rect(c, 18, 138, 32, 48, 7, MAGENTA);
        rect(c, 62, 114, 32, 72, 7, PURPLE);
        rect(c, 106, 88, 32, 98, 7, BLUE);
        rect(c, 150, 60, 32, 126, 7, CYAN);
      },
    },
    {
      z: 0.22, depth: 0.09, round: 7, draw: (c) => {
        stroke(c, 12, [[20, 108], [66, 80], [98, 62], [148, 22]]);
        stroke(c, 12, [[118, 18], [152, 18], [150, 50]]);
      },
    },
  ],
  bot: [
    {
      z: 0, depth: 0.26, round: 26, draw: (c) => {
        rect(c, 24, 48, 152, 108, 36, brand(c));
        c.beginPath();
        c.moveTo(48, 140);
        c.lineTo(44, 188);
        c.lineTo(96, 150);
        c.fill();
        stroke(c, 10, [[100, 50], [100, 24]]);
        dot(c, 100, 20, 12, CYAN);
      },
    },
    { z: 0.25, depth: 0.05, round: 8, draw: (c) => rect(c, 42, 68, 116, 66, 24, DEEP) },
    {
      z: 0.35, depth: 0.08, round: 9, draw: (c) => {
        dot(c, 74, 96, 11, CYAN);
        dot(c, 126, 96, 11, CYAN);
        rect(c, 84, 115, 32, 9, 4, CYAN);
      },
    },
  ],
  lifebuoy: [
    {
      z: 0, depth: 0.25, round: 25, draw: (c) => {
        for (let i = 0; i < 8; i++) {
          c.strokeStyle = [CYAN, PURPLE, MAGENTA, PURPLE][i % 4];
          c.lineWidth = 50;
          c.beginPath();
          c.arc(100, 100, 64, (i * Math.PI) / 4 - 0.01, ((i + 1) * Math.PI) / 4 + 0.01);
          c.stroke();
        }
      },
    },
  ],
  server: [
    {
      z: 0, depth: 0.34, round: 9, draw: (c) => {
        rect(c, 18, 20, 164, 46, 11, PURPLE);
        rect(c, 18, 77, 164, 46, 11, BLUE);
        rect(c, 18, 134, 164, 46, 11, PURPLE);
      },
    },
    {
      z: 0.38, depth: 0.05, round: 6, draw: (c) => {
        [43, 100, 157].forEach((y, i) => {
          dot(c, 42, y, 8, CYAN);
          dot(c, 66, y, 8, i === 1 ? CYAN : MAGENTA);
          rect(c, 98, y - 6, 66, 12, 5, DEEP);
        });
      },
    },
  ],
  heart: [
    {
      z: 0, depth: 0.36, round: 46, draw: (c) => {
        c.fillStyle = brand(c);
        c.beginPath();
        c.moveTo(100, 182);
        c.bezierCurveTo(-34, 96, 26, -4, 100, 52);
        c.bezierCurveTo(174, -4, 234, 96, 100, 182);
        c.fill();
      },
    },
  ],
};

const logoLayer = (img: HTMLImageElement): Layer[] => [
  {
    z: 0, depth: 0.2, round: 15,
    // The mark is the left 390px of the wide logo file.
    draw: (c) => c.drawImage(img, 14, 0, 370, 370, 4, 4, 192, 192),
  },
];

/** Distance from each filled pixel to the outline (two-pass chamfer). */
function edgeDistance(rgba: Uint8ClampedArray) {
  const d = new Float32Array(SIZE * SIZE);
  const at = (x: number, y: number) => (x < 0 || y < 0 || x >= SIZE || y >= SIZE ? 0 : d[y * SIZE + x]);
  for (let i = 0; i < d.length; i++) d[i] = rgba[i * 4 + 3] > 128 ? 1e4 : 0;
  for (let y = 0; y < SIZE; y++)
    for (let x = 0; x < SIZE; x++) {
      const i = y * SIZE + x;
      if (d[i]) d[i] = Math.min(d[i], at(x - 1, y) + 1, at(x, y - 1) + 1, at(x - 1, y - 1) + 1.41, at(x + 1, y - 1) + 1.41);
    }
  for (let y = SIZE - 1; y >= 0; y--)
    for (let x = SIZE - 1; x >= 0; x--) {
      const i = y * SIZE + x;
      if (d[i]) d[i] = Math.min(d[i], at(x + 1, y) + 1, at(x, y + 1) + 1, at(x + 1, y + 1) + 1.41, at(x - 1, y + 1) + 1.41);
    }
  return d;
}

function buildShape(layers: Layer[], count: number): Float32Array {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = SIZE;
  const c = canvas.getContext("2d", { willReadFrequently: true })!;
  const masks = layers.map((layer) => {
    c.clearRect(0, 0, SIZE, SIZE);
    layer.draw(c);
    const rgba = c.getImageData(0, 0, SIZE, SIZE).data;
    return { layer, rgba, dist: edgeDistance(rgba) };
  });

  const dust = Math.round(count * 0.035);
  const body = count - dust;

  const fill = (step: number) => {
    const beads: number[][] = [];
    masks.forEach(({ layer, rgba, dist }, li) => {
      let row = 0;
      for (let y = step / 2; y < SIZE; y += step * 0.866, row++)
        for (let x = row % 2 ? step : step / 2; x < SIZE; x += step) {
          const i = (y | 0) * SIZE + (x | 0);
          if (dist[i] < 1) continue;
          const k = 1 - Math.min(dist[i] / layer.round, 1);
          const h = layer.depth * Math.sqrt(1 - k * k);
          const bead = (z: number) => [
            (x / SIZE) * 2 - 1, 1 - (y / SIZE) * 2, z, (step / SIZE) * 1.16,
            rgba[i * 4] / 255, rgba[i * 4 + 1] / 255, rgba[i * 4 + 2] / 255,
          ];
          beads.push(bead(layer.z + h));
          if (li === 0) beads.push(bead(layer.z - h));
        }
    });
    return beads;
  };

  // Find the bead spacing that spends the whole budget on this shape.
  let lo = 2, hi = 16;
  for (let i = 0; i < 9; i++) {
    const mid = (lo + hi) / 2;
    if (fill(mid).length > body) lo = mid; else hi = mid;
  }
  const beads = fill(hi);
  for (let i = beads.length - 1; i > 0; i--) {
    const j = (Math.random() * (i + 1)) | 0;
    [beads[i], beads[j]] = [beads[j], beads[i]];
  }

  const out = new Float32Array(count * FLOATS);
  for (let i = 0; i < count; i++) {
    let b = beads[i % beads.length];
    if (i >= body) {
      const a = Math.random() * Math.PI * 2;
      const r = 1.04 + Math.random() * 0.16;
      const cyan = Math.random() > 0.5;
      b = [Math.cos(a) * r, Math.sin(a) * r * 0.42 + Math.cos(a) * 0.3, Math.sin(a) * r * 0.8,
        0.008 + Math.random() * 0.02, cyan ? 0.05 : 0.8, cyan ? 0.9 : 0.2, 0.96];
    }
    out.set(b, i * FLOATS);
    out[i * FLOATS + 7] = Math.random();
  }
  return out;
}

const VERT = `
attribute vec4 a0; attribute vec4 c0; attribute vec4 a1; attribute vec4 c1;
uniform float uMorph, uTime, uPx, uLive;
uniform vec2 uRot; uniform vec3 uPointer;
varying vec3 vCol; varying float vFog;
void main() {
  float s = c0.w;
  float t = clamp(uMorph * 1.7 - s * 0.7, 0.0, 1.0);
  t = t * t * (3.0 - 2.0 * t);
  vec3 p = mix(a0.xyz, a1.xyz, t);
  float burst = sin(t * 3.14159);
  float ang = s * 40.0;
  p += burst * vec3(cos(ang), sin(ang * 1.7), sin(ang * 0.9)) * (0.35 + 0.35 * s);
  float swirl = burst * 1.1;
  p.xz = mat2(cos(swirl), sin(swirl), -sin(swirl), cos(swirl)) * p.xz;
  p.z += uLive * 0.022 * sin(p.x * 4.0 + p.y * 3.0 + uTime * 1.8);
  float cy = cos(uRot.x), sy = sin(uRot.x), cx = cos(uRot.y), sx = sin(uRot.y);
  p = vec3(cy * p.x + sy * p.z, p.y, -sy * p.x + cy * p.z);
  p = vec3(p.x, cx * p.y - sx * p.z, sx * p.y + cx * p.z);
  vec2 away = p.xy - uPointer.xy;
  float push = uPointer.z * exp(-dot(away, away) * 16.0);
  p.xy += normalize(away + 0.0001) * push * 0.13;
  p.z += push * 0.3;
  float w = 4.2 - p.z;
  float zoom = 3.3;
  gl_Position = vec4(p.xy * zoom, (0.5 - p.z * 0.4) * w * 0.8, w);
  gl_PointSize = mix(a0.w, a1.w, t) * zoom * uPx / w;
  vCol = mix(c0.rgb, c1.rgb, t) * (1.0 + push * 0.6);
  vFog = clamp(0.72 + p.z * 0.55, 0.3, 1.0);
}`;

const FRAG = `
precision mediump float;
varying vec3 vCol; varying float vFog;
void main() {
  vec2 q = gl_PointCoord * 2.0 - 1.0;
  float r2 = dot(q, q);
  if (r2 > 1.0) discard;
  vec3 n = vec3(q.x, -q.y, sqrt(1.0 - r2));
  float diff = max(dot(n, vec3(-0.42, 0.62, 0.66)), 0.0);
  float spec = pow(max(dot(n, vec3(-0.27, 0.44, 0.86)), 0.0), 38.0);
  float rim = pow(1.0 - n.z, 3.0) * max(n.x - n.y * 0.4, 0.0);
  vec3 col = vCol * (0.24 + 0.92 * diff) * vFog + vec3(0.75) * spec * vFog + vec3(0.1, 0.65, 0.9) * rim * 0.55;
  float a = smoothstep(1.0, 0.8, r2);
  gl_FragColor = vec4(col, a);
}`;

export interface Sculpture {
  show(shape: ShapeName): void;
  destroy(): void;
}

export interface SculptureOptions {
  shape: ShapeName;
  still: boolean;
  onReady: () => void;
  onLost: () => void;
}

export async function createSculpture(canvas: HTMLCanvasElement, opts: SculptureOptions): Promise<Sculpture | null> {
  const phone = window.matchMedia("(max-width: 768px), (pointer: coarse)").matches;
  const count = phone ? 1700 : 4200;
  let dpr = Math.min(window.devicePixelRatio || 1, phone ? 1.75 : 2);

  const logo = new Image();
  logo.src = "/logo.png";
  try {
    await logo.decode();
  } catch {
    return null;
  }

  const gl = canvas.getContext("webgl", { alpha: true, antialias: true, premultipliedAlpha: true, powerPreference: "low-power" });
  if (!gl) return null;

  const program = gl.createProgram()!;
  for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, src);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  gl.enable(gl.DEPTH_TEST);
  gl.enable(gl.SAMPLE_ALPHA_TO_COVERAGE); // smooth bead edges without sorting
  gl.clearColor(0, 0, 0, 0);

  const u = (name: string) => gl.getUniformLocation(program, name);
  const uMorph = u("uMorph"), uTime = u("uTime"), uPx = u("uPx"), uLive = u("uLive"), uRot = u("uRot"), uPointer = u("uPointer");

  const cache = new Map<ShapeName, WebGLBuffer>();
  const bufferFor = (name: ShapeName) => {
    let buffer = cache.get(name);
    if (!buffer) {
      buffer = gl.createBuffer()!;
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(gl.ARRAY_BUFFER, buildShape(name === "logo" ? logoLayer(logo) : SHAPES[name], count), gl.STATIC_DRAW);
      cache.set(name, buffer);
    }
    return buffer;
  };
  const bind = (name: ShapeName, slot: "0" | "1") => {
    gl.bindBuffer(gl.ARRAY_BUFFER, bufferFor(name));
    [["a", 0], ["c", 16]].forEach(([prefix, offset]) => {
      const loc = gl.getAttribLocation(program, `${prefix}${slot}`);
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, 4, gl.FLOAT, false, FLOATS * 4, offset as number);
    });
  };

  let from = opts.shape, to = opts.shape, queued: ShapeName | null = null;
  let morph = 1, time = 0, last = 0, raf = 0, visible = true, dead = false;
  let spin = 0, spinVelocity = 0, tilt = 0, dragging = false, dragX = 0;
  let slow = 0;
  const pointer = { x: 0, y: 0, on: 0, target: 0 };
  bind(from, "0");
  bind(to, "1");

  const resize = () => {
    const w = Math.round(canvas.clientWidth * dpr), h = Math.round(canvas.clientHeight * dpr);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    // Always draw into a centred square so shapes never stretch.
    const side = Math.min(w, h);
    gl.viewport((w - side) / 2, (h - side) / 2, side, side);
    gl.uniform1f(uPx, side);
  };

  const draw = () => {
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.uniform1f(uMorph, morph);
    gl.uniform1f(uTime, time);
    gl.uniform1f(uLive, opts.still ? 0 : 1);
    const sway = opts.still ? -0.45 : Math.sin(time * 0.55) * 0.55;
    gl.uniform2f(uRot, sway + spin, 0.16 + (opts.still ? 0 : Math.sin(time * 0.4) * 0.1) + tilt);
    gl.uniform3f(uPointer, pointer.x, pointer.y, pointer.on);
    gl.drawArrays(gl.POINTS, 0, count);
  };

  const frame = (now: number) => {
    raf = 0;
    if (dead || !visible || document.hidden) return;
    const raw = (now - last) / 1000;
    const dt = Math.min(raw, 0.05);
    last = now;
    time += dt;
    if (morph < 1) {
      morph = Math.min(1, morph + dt / 1.5);
      if (morph === 1) {
        from = to;
        bind(from, "0");
        if (queued && queued !== to) start(queued);
        queued = null;
      }
    }
    if (!dragging) {
      spin += spinVelocity * dt;
      spinVelocity *= Math.exp(-dt * 2.2);
      const home = Math.round(spin / (Math.PI * 2)) * Math.PI * 2;
      spin += (home - spin) * Math.min(1, dt * 0.9);
    }
    pointer.on += (pointer.target - pointer.on) * Math.min(1, dt * 6);
    tilt += (pointer.target * -pointer.y * 0.18 - tilt) * Math.min(1, dt * 3);

    // Struggling device: trade resolution for smoothness.
    slow = raw > 0.028 && raw < 0.5 ? slow + 1 : Math.max(0, slow - 1);
    if (slow > 40 && dpr > 1) {
      dpr = Math.max(1, dpr * 0.75);
      slow = 0;
      resize();
    }
    draw();
    raf = requestAnimationFrame(frame);
  };
  const wake = () => {
    if (dead || opts.still || raf || !visible || document.hidden) return;
    last = performance.now();
    raf = requestAnimationFrame(frame);
  };

  const start = (name: ShapeName) => {
    to = name;
    bind(to, "1");
    morph = 0;
  };

  const place = (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect();
    const half = Math.min(r.width, r.height) / 2;
    pointer.x = ((e.clientX - r.left - r.width / 2) / half) * 1.35;
    pointer.y = (-(e.clientY - r.top - r.height / 2) / half) * 1.35;
  };
  const onMove = (e: PointerEvent) => {
    place(e);
    if (dragging) {
      const dx = (e.clientX - dragX) * 0.011;
      dragX = e.clientX;
      spin += dx;
      spinVelocity = dx * 45;
    } else pointer.target = 1;
  };
  const onDown = (e: PointerEvent) => {
    dragging = true;
    dragX = e.clientX;
    pointer.target = 0;
    canvas.setPointerCapture(e.pointerId);
  };
  const onUp = () => {
    dragging = false;
    pointer.target = 0;
  };
  const onLost = (e: Event) => {
    e.preventDefault();
    dead = true;
    opts.onLost();
  };

  const redraw = () => {
    resize();
    if (!raf) draw();
  };
  const sizeObserver = new ResizeObserver(redraw);
  sizeObserver.observe(canvas);
  const viewObserver = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    wake();
  });
  viewObserver.observe(canvas);
  document.addEventListener("visibilitychange", wake);
  canvas.addEventListener("webglcontextlost", onLost);
  if (!opts.still) {
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointerup", onUp);
    canvas.addEventListener("pointercancel", onUp);
    canvas.addEventListener("pointerleave", onUp);
  }

  redraw();
  opts.onReady();
  wake();

  return {
    show(name) {
      if (dead) return;
      if (opts.still) {
        from = to = name;
        bind(name, "0");
        bind(name, "1");
        draw();
      } else if (morph < 1) queued = name;
      else if (name !== to) start(name);
    },
    destroy() {
      dead = true;
      cancelAnimationFrame(raf);
      sizeObserver.disconnect();
      viewObserver.disconnect();
      document.removeEventListener("visibilitychange", wake);
      canvas.removeEventListener("webglcontextlost", onLost);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointercancel", onUp);
      canvas.removeEventListener("pointerleave", onUp);
      cache.forEach((buffer) => gl.deleteBuffer(buffer));
      gl.deleteProgram(program);
    },
  };
}
