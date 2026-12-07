import {
  DoubleSide,
  Matrix3,
  Mesh,
  NoBlending,
  OrthographicCamera,
  PlaneGeometry,
  Scene,
  ShaderMaterial,
  Vector3,
  Vector4,
  WebGLRenderer,
} from 'three';

/*
  Forme de mercure liquide, rendue en raymarching (fonctions de distance signée).
  - Une seule forme sur la page. Elle se pose dans des « emplacements » réservés par la mise
    en page (éléments [data-morph-slot]) et prend la forme demandée par chacun :
    blob → œil → main → carte → fonte (dans les tarifs).
  - Lumière de studio procédurale (softbox, fond crème, sol encre) : vrais reflets, pas de lueur.
*/

const SHAPES = { blob: 0, eye: 1, hand: 2, card: 3, melt: 4 };
const QUAD = 1.45; // marge autour de la forme (unités objet)

const VERT = /* glsl */ `
varying vec2 vUv;
void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`;

const FRAG = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform float uTime;
uniform vec4 uW;        // poids blob, œil, main, carte
uniform float uMelt;
uniform float uFade;
uniform float uAmp;
uniform mat3 uRot;
uniform vec3 uPullDir;
uniform float uPull;
uniform float uPx;      // taille d'un pixel en unités objet (anticrénelage)

vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0); const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy)); vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz); vec3 l=1.0-g; vec3 i1=min(g.xyz,l.zxy); vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx; vec3 x2=x0-i2+C.yyy; vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857; vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z); vec4 x_=floor(j*ns.z); vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy; vec4 y=y_*ns.x+ns.yyyy; vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy); vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0; vec4 s1=floor(b1)*2.0+1.0; vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy; vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x); vec3 p1=vec3(a0.zw,h.y); vec3 p2=vec3(a1.xy,h.z); vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x; p1*=norm.y; p2*=norm.z; p3*=norm.w;
  vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0); m=m*m;
  return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}

float smin(float a,float b,float k){ float h=clamp(0.5+0.5*(b-a)/k,0.0,1.0); return mix(b,a,h)-k*h*(1.0-h); }
float smax(float a,float b,float k){ return -smin(-a,-b,k); }
float sdRoundBox(vec3 p, vec3 b, float r){ vec3 q=abs(p)-b+r; return length(max(q,0.0))+min(max(q.x,max(q.y,q.z)),0.0)-r; }
float sdCapsule(vec3 p, vec3 a, vec3 b, float r){ vec3 pa=p-a, ba=b-a; float h=clamp(dot(pa,ba)/dot(ba,ba),0.0,1.0); return length(pa-ba*h)-r; }
float sdRect2(vec2 p, vec2 b, float r){ vec2 q=abs(p)-b+r; return length(max(q,0.0))+min(max(q.x,q.y),0.0)-r; }

float sBlob(vec3 p){ return length(p) - 0.74; }

float sEye(vec3 p){
  vec3 q = p; q.z *= 2.2;
  float lens = smax(length(q - vec3(0.0, 0.62, 0.0)) - 1.05, length(q - vec3(0.0, -0.62, 0.0)) - 1.05, 0.08) * 0.45;
  float iris = length(p - vec3(0.0, 0.0, 0.08)) - 0.34;
  float d = smin(lens, iris, 0.05);
  d = smax(d, -(length(p - vec3(0.0, 0.0, 0.46)) - 0.14), 0.03);
  return d;
}

float sHand(vec3 p){
  p /= 0.92;
  float palm = sdRoundBox(p - vec3(0.0, -0.24, 0.0), vec3(0.34, 0.34, 0.09), 0.09);
  float f = sdCapsule(p, vec3(-0.26, 0.02, 0.0), vec3(-0.31, 0.5, 0.0), 0.078);
  f = min(f, sdCapsule(p, vec3(-0.085, 0.06, 0.0), vec3(-0.095, 0.74, 0.0), 0.084));
  f = min(f, sdCapsule(p, vec3(0.085, 0.06, 0.0), vec3(0.105, 0.68, 0.0), 0.084));
  f = min(f, sdCapsule(p, vec3(0.25, 0.02, 0.0), vec3(0.31, 0.44, 0.0), 0.074));
  f = min(f, sdCapsule(p, vec3(0.28, -0.36, 0.02), vec3(0.58, -0.04, 0.05), 0.088));
  float d = smin(palm, f, 0.07);
  d = smin(d, sdCapsule(p, vec3(0.0, -0.62, 0.0), vec3(0.0, -0.84, 0.0), 0.22), 0.12);
  return d * 0.92;
}

float sCard(vec3 p){
  float d = sdRoundBox(p, vec3(0.55, 0.84, 0.035), 0.06);
  // cadre en relief + soleil gravé sur la face
  float frame = abs(sdRect2(p.xy, vec2(0.46, 0.75), 0.04)) - 0.012;
  float sun = abs(length(p.xy - vec2(0.0, 0.06)) - 0.2) - 0.014;
  float dot0 = length(p.xy - vec2(0.0, 0.06)) - 0.06;
  float relief = min(min(frame, sun), dot0);
  relief = max(relief, abs(p.z - 0.035) - 0.018);
  return smin(d, relief, 0.012);
}

float sMelt(vec3 p){
  // la carte s'affaisse, coule vers le bas puis s'étale en flaque
  float m = uMelt;
  vec3 q = p;
  float n = snoise(vec3(p.x * 3.0, 0.0, uTime * 0.15));
  q.y += m * (0.25 + 0.35 * (0.5 + 0.5 * n)) * smoothstep(0.9, -0.9, p.y);
  q.x *= 1.0 - 0.25 * m;
  float c = sCard(q);
  float puddle = sdRoundBox(p - vec3(0.0, -0.86, 0.0), vec3(0.62 * (0.6 + 0.4 * m), 0.025, 0.36), 0.025);
  return mix(smin(c, puddle + (1.0 - m) * 0.5, 0.2), puddle, smoothstep(0.55, 1.0, m));
}

float map(vec3 p){
  float pull = pow(max(dot(normalize(p + 1e-4), uPullDir), 0.0), 3.0) * uPull;
  vec3 q = uRot * p;
  float breath = 1.0 + 0.025 * sin(uTime * 0.9);
  q /= breath;
  float d = 0.0;
  if (uW.x > 0.001) d += uW.x * sBlob(q);
  if (uW.y > 0.001) d += uW.y * sEye(q);
  if (uW.z > 0.001) d += uW.z * sHand(q);
  if (uW.w > 0.001) d += uW.w * (uMelt > 0.001 ? sMelt(q) : sCard(q));
  d *= breath;
  d += uAmp * snoise(q * 1.35 + vec3(0.0, uTime * 0.16, uTime * 0.09));
  d -= pull * 0.22;
  return d;
}

vec3 calcNormal(vec3 p){
  const vec2 k = vec2(1.0, -1.0);
  float e = 0.0015;
  return normalize(k.xyy * map(p + k.xyy * e) + k.yyx * map(p + k.yyx * e) + k.yxy * map(p + k.yxy * e) + k.xxx * map(p + k.xxx * e));
}

// Studio : fond crème, grande boîte à lumière au-dessus, deux bandes latérales, sol encre,
// et un petit réflecteur rouge brique (le seul accent de couleur).
vec3 env(vec3 r){
  vec3 cream = vec3(0.945, 0.922, 0.867);
  vec3 col = mix(vec3(0.42, 0.39, 0.35), cream, smoothstep(-0.25, 0.35, r.y));
  // sol : gris chaud, avec une fine ligne d'horizon sombre qui dessine la forme
  col = mix(col, vec3(0.36, 0.33, 0.30), smoothstep(-0.12, -0.6, r.y));
  col = mix(col, vec3(0.09, 0.08, 0.07), smoothstep(0.09, 0.0, abs(r.y + 0.16)) * 0.85);
  float top = smoothstep(0.62, 0.78, r.y) * smoothstep(0.62, 0.38, abs(r.x));
  col = mix(col, vec3(1.35), top);
  float left = smoothstep(0.14, 0.05, abs(r.x + 0.78)) * smoothstep(0.62, 0.42, abs(r.y - 0.08));
  col = mix(col, vec3(1.25), left);
  float right = smoothstep(0.08, 0.02, abs(r.x - 0.86)) * smoothstep(0.45, 0.28, abs(r.y));
  col = mix(col, vec3(1.1, 1.06, 1.0), right * 0.8);
  float accent = smoothstep(0.16, 0.08, length(r.xy - vec2(0.5, -0.28))) * step(0.0, r.z);
  col = mix(col, vec3(0.76, 0.22, 0.12), accent * 0.85);
  return col;
}

vec3 shade(vec3 p, vec3 rd){
  vec3 n = calcNormal(p);
  vec3 r = reflect(rd, n);
  float ndv = clamp(dot(n, -rd), 0.0, 1.0);
  float fres = 0.72 + 0.28 * pow(1.0 - ndv, 5.0);
  vec3 col = env(r) * fres * vec3(0.93, 0.94, 0.96);
  // irisation de film mince, discrète, sur les bords
  float film = (1.0 - ndv) * 1.6 + 0.35 * snoise(p * 2.0 + uTime * 0.05);
  vec3 iri = 0.5 + 0.5 * cos(6.2831 * (vec3(0.0, 0.33, 0.67) + film));
  col *= mix(vec3(1.0), 0.65 + 0.7 * iri, 0.28 * pow(1.0 - ndv, 1.5));
  // occlusion ambiante bon marché
  float ao = clamp(map(p + n * 0.12) / 0.12, 0.35, 1.0);
  return col * ao;
}

void main(){
  vec2 q = (vUv * 2.0 - 1.0) * ${QUAD.toFixed(2)};
  vec3 ro = vec3(0.0, 0.0, 4.0);
  vec3 rd = normalize(vec3(q, 0.0) - ro);

  // sphère englobante
  float b = dot(ro, rd);
  float c = dot(ro, ro) - 1.42 * 1.42;
  float h = b * b - c;
  vec4 outc = vec4(0.0);

  // ombre de contact douce, sous la forme
  float sh = 1.0 - smoothstep(0.0, 1.0, length((q - vec2(0.0, -1.12)) / vec2(0.78, 0.09)));
  outc = vec4(vec3(0.08, 0.066, 0.06) * sh * 0.16, sh * 0.16) * uFade * (1.0 - 0.6 * uMelt);

  if (h > 0.0) {
    h = sqrt(h);
    float t = max(-b - h, 0.0);
    float tEnd = -b + h;
    float minD = 1e9; float tMin = t;
    bool hit = false;
    for (int i = 0; i < STEPS; i++) {
      vec3 p = ro + rd * t;
      float d = map(p);
      if (d < minD) { minD = d; tMin = t; }
      if (d < 0.0012) { hit = true; break; }
      t += d * 0.72;
      if (t > tEnd) break;
    }
    float a = hit ? 1.0 : clamp(1.0 - minD / (uPx * 1.5), 0.0, 1.0);
    if (a > 0.0) {
      vec3 p = ro + rd * (hit ? t : tMin);
      vec3 col = shade(p, rd);
      a *= uFade;
      outc = vec4(col * a, a) + outc * (1.0 - a);
    }
  }
  gl_FragColor = outc;
}
`;

const smooth = (e0, e1, x) => {
  const t = Math.min(1, Math.max(0, (x - e0) / (e1 - e0)));
  return t * t * (3 - 2 * t);
};
const damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));

export function createLiquid(canvas, { lite = false, onFail } = {}) {
  let renderer;
  try {
    renderer = new WebGLRenderer({ canvas, alpha: true, antialias: false, premultipliedAlpha: true, powerPreference: 'high-performance' });
  } catch (e) {
    onFail?.(e);
    return () => {};
  }
  const dprMax = lite ? 1.25 : 1.5;
  renderer.setClearColor(0x000000, 0);

  const scene = new Scene();
  const camera = new OrthographicCamera(0, 1, 0, 1, -10, 10);
  const uniforms = {
    uTime: { value: 0 },
    uW: { value: new Vector4(1, 0, 0, 0) },
    uMelt: { value: 0 },
    uFade: { value: 1 },
    uAmp: { value: 0.05 },
    uRot: { value: new Matrix3() },
    uPullDir: { value: new Vector3(0, 0, 1) },
    uPull: { value: 0 },
    uPx: { value: 0.01 },
  };
  const material = new ShaderMaterial({
    vertexShader: VERT,
    fragmentShader: FRAG,
    uniforms,
    defines: { STEPS: lite ? 44 : 80 },
    blending: NoBlending,
    side: DoubleSide,
    transparent: true,
    depthTest: false,
    depthWrite: false,
  });
  const quad = new Mesh(new PlaneGeometry(1, 1), material);
  scene.add(quad);

  let W = 0;
  let H = 0;
  const resize = () => {
    W = window.innerWidth;
    H = window.innerHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, dprMax));
    renderer.setSize(W, H, false);
    camera.left = 0;
    camera.right = W;
    camera.top = 0;
    camera.bottom = H;
    camera.updateProjectionMatrix();
  };
  resize();

  // État lissé (inertie)
  const state = {
    x: W * 0.7, y: H * 0.45, size: Math.min(W, H) * 0.4,
    w: [1, 0, 0, 0], melt: 0, fade: 0,
    ox: 0, oy: 0, vx: 0, vy: 0, // décalage « aimant » + vitesse (ressort)
    rx: 0, ry: 0,
  };
  const pointer = { x: -1e4, y: -1e4, active: false };
  const onPointer = (e) => {
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    pointer.active = true;
  };
  window.addEventListener('pointermove', onPointer, { passive: true });
  window.addEventListener('pointerdown', onPointer, { passive: true });

  const readSlots = () =>
    [...document.querySelectorAll('[data-morph-slot]')].map((el) => {
      const r = el.getBoundingClientRect();
      return {
        shape: el.dataset.morphSlot,
        x: r.left + r.width / 2,
        y: r.top + r.height / 2,
        size: Math.min(r.width, r.height),
        vis: Math.max(0, Math.min(r.bottom, H) - Math.max(r.top, 0)) / Math.max(1, r.height),
      };
    });

  // La fonte progresse à mesure que la pile des tarifs remonte dans l'écran
  const weights = (slot) => {
    const i = SHAPES[slot.shape] ?? 0;
    const w = [0, 0, 0, 0];
    w[Math.min(i, 3)] = 1;
    return { w, melt: slot.shape === 'melt' ? smooth(H * 0.62, H * 0.28, slot.y) : 0 };
  };

  let raf = 0;
  let last = performance.now();
  let running = true;
  let idleFrames = 0;
  const rot = new Matrix3();

  const frame = (now) => {
    raf = requestAnimationFrame(frame);
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    uniforms.uTime.value += dt;

    const slots = readSlots();
    if (!slots.length) return;
    const cy = H / 2;
    let ai = -1;
    slots.forEach((s, i) => { if (s.y <= cy) ai = i; });
    const a = slots[Math.max(ai, 0)];
    const b = slots[Math.min(ai + 1, slots.length - 1)];
    const t = ai < 0 || a === b ? 0 : smooth(0.28, 0.72, (cy - a.y) / Math.max(1, b.y - a.y));

    const tx = a.x + (b.x - a.x) * t;
    const ty = a.y + (b.y - a.y) * t;
    const vis = smooth(0.0, 0.45, a.vis + (b.vis - a.vis) * t);
    const tsize = (a.size + (b.size - a.size) * t) * (0.35 + 0.65 * vis);
    const wa = weights(a);
    const wb = weights(b);
    const tw = wa.w.map((v, i) => v + (wb.w[i] - v) * t);
    const tmelt = wa.melt + (wb.melt - wa.melt) * t;

    const k = 7;
    state.x = damp(state.x, tx, k, dt);
    state.y = damp(state.y, ty, k, dt);
    state.size = damp(state.size, tsize, k, dt);
    state.w = state.w.map((v, i) => damp(v, tw[i], 5, dt));
    state.melt = damp(state.melt, tmelt, 4, dt);
    state.fade = damp(state.fade, vis * (1 - smooth(0.6, 0.95, state.melt)), 5, dt);

    // Aimant : ressort amorti vers le pointeur, borné
    const half = state.size / 2;
    let px = 0;
    let py = 0;
    let prox = 0;
    if (pointer.active) {
      const dx = pointer.x - state.x;
      const dy = pointer.y - state.y;
      const dist = Math.hypot(dx, dy) || 1;
      const reach = Math.min(dist, half * 1.4) / dist;
      px = dx * reach * 0.22;
      py = dy * reach * 0.22;
      prox = 1 - smooth(half * 0.6, half * 3, dist);
    }
    const stiff = 38;
    const dampC = 7.5;
    state.vx += ((px - state.ox) * stiff - state.vx * dampC) * dt;
    state.vy += ((py - state.oy) * stiff - state.vy * dampC) * dt;
    state.ox += state.vx * dt;
    state.oy += state.vy * dt;

    // Rotation : suit le décalage + lente dérive
    const time = uniforms.uTime.value;
    state.ry = damp(state.ry, (state.ox / Math.max(half, 1)) * 2.2 + Math.sin(time * 0.35) * 0.25, 4, dt);
    state.rx = damp(state.rx, (state.oy / Math.max(half, 1)) * 1.6 + Math.sin(time * 0.27) * 0.08, 4, dt);
    const cxr = Math.cos(state.rx), sxr = Math.sin(state.rx), cyr = Math.cos(state.ry), syr = Math.sin(state.ry);
    // rot = Rx * Ry (appliquée aux points, d'où la transposée côté forme)
    rot.set(cyr, 0, syr, sxr * syr, cxr, -sxr * cyr, -cxr * syr, sxr, cxr * cyr);
    uniforms.uRot.value.copy(rot);

    const pd = new Vector3(state.ox, -state.oy, half * 0.6).normalize();
    uniforms.uPullDir.value.copy(pd);
    uniforms.uPull.value = damp(uniforms.uPull.value, prox * Math.min(1, Math.hypot(state.vx, state.vy) / 300 + 0.5), 5, dt);

    uniforms.uW.value.set(...state.w);
    uniforms.uMelt.value = state.melt;
    uniforms.uFade.value = state.fade;
    uniforms.uAmp.value = 0.015 + 0.04 * state.w[0] + 0.03 * state.melt;

    // Le quad : centré sur la forme (taille en pixels = forme * QUAD)
    const side = state.size * QUAD;
    quad.position.set(state.x + state.ox, state.y + state.oy, 0);
    quad.scale.set(side, -side, 1);
    uniforms.uPx.value = (2 * QUAD) / Math.max(side * renderer.getPixelRatio(), 1);

    // Rien à montrer : on ne redessine plus (économie de batterie)
    if (state.fade < 0.002) {
      if (idleFrames++ === 0) renderer.clear();
      return;
    }
    idleFrames = 0;
    renderer.render(scene, camera);
  };

  const start = () => {
    if (running) return;
    running = true;
    last = performance.now();
    raf = requestAnimationFrame(frame);
  };
  const stop = () => {
    running = false;
    cancelAnimationFrame(raf);
  };
  const onVis = () => (document.hidden ? stop() : start());
  const onLost = (e) => {
    e.preventDefault();
    stop();
    onFail?.(new Error('context lost'));
  };

  window.addEventListener('resize', resize);
  document.addEventListener('visibilitychange', onVis);
  canvas.addEventListener('webglcontextlost', onLost);
  raf = requestAnimationFrame(frame);

  // Vérifie que le shader a bien compilé (sinon : image statique)
  try {
    renderer.compile(scene, camera);
    const gl = renderer.getContext();
    const prog = renderer.info.programs?.[0];
    if (prog && prog.diagnostics && !prog.diagnostics.runnable) throw new Error('shader');
    if (gl.isContextLost()) throw new Error('lost');
  } catch (e) {
    stop();
    onFail?.(e);
  }

  return () => {
    stop();
    window.removeEventListener('resize', resize);
    window.removeEventListener('pointermove', onPointer);
    window.removeEventListener('pointerdown', onPointer);
    document.removeEventListener('visibilitychange', onVis);
    canvas.removeEventListener('webglcontextlost', onLost);
    material.dispose();
    quad.geometry.dispose();
    renderer.dispose();
  };
}

