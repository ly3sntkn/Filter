import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

/* -------------------------------------------------------------------------- */
/*  GLSL                                                                       */
/* -------------------------------------------------------------------------- */

// Bruit simplex 3D (Ashima Arts, licence MIT)
const NOISE = /* glsl */ `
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
float fbm(vec3 p){
  float v=0.0; float a=0.5;
  for(int i=0;i<OCTAVES;i++){ v+=a*snoise(p); p*=2.03; a*=0.5; }
  return v;
}
`;

// Brume volumétrique : on « marche » le long du rayon à l'intérieur de la sphère.
const FOG_VERT = /* glsl */ `
varying vec3 vPos;
void main(){
  vPos = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const FOG_FRAG = /* glsl */ `
uniform float uTime;
uniform float uAgitation;
uniform float uOpen;
uniform vec3 uCam;
uniform vec2 uMouse;
varying vec3 vPos;
${NOISE}

const float R = 0.97;

float density(vec3 p){
  float t = uTime * (0.10 + 0.45 * uAgitation);
  vec3 q = p;
  float ang = t * 0.9 + length(p.xz) * (1.4 + 2.2 * uAgitation) + uOpen * 3.0;
  float c = cos(ang), s = sin(ang);
  q.xz = mat2(c, -s, s, c) * q.xz;
  q.xy -= uMouse * (0.25 + 0.6 * uAgitation);
  float n = fbm(q * (1.6 + 0.6 * uAgitation) + vec3(0.0, -t * 1.6, t * 0.7));
  float r = length(p);
  float d = smoothstep(-0.15, 0.55, n) * smoothstep(R, 0.25 + 0.4 * uOpen, r);
  // À l'ouverture, la brume se retire vers les bords et laisse passer la lumière.
  d *= mix(1.0, smoothstep(0.35, 0.9, r) * 0.7, uOpen);
  return d;
}

void main(){
  vec3 ro = uCam;
  vec3 rd = normalize(vPos - uCam);
  float b = dot(ro, rd);
  float cc = dot(ro, ro) - R * R;
  float h = b * b - cc;
  if (h < 0.0) discard;
  h = sqrt(h);
  float t0 = max(-b - h, 0.0);
  float t1 = -b + h;
  float stepLen = (t1 - t0) / float(STEPS);
  float jitter = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);

  vec3 col = vec3(0.0);
  float trans = 1.0;
  float pulse = 1.0 + 0.12 * sin(uTime * 1.3) + 0.06 * sin(uTime * 3.1);

  for (int i = 0; i < STEPS; i++) {
    vec3 p = ro + rd * (t0 + (float(i) + jitter) * stepLen);
    float r = length(p);
    float d = density(p);
    vec3 fogCol = mix(vec3(0.30, 0.18, 0.52), vec3(0.78, 0.58, 1.0), d);
    fogCol = mix(fogCol, vec3(0.50, 0.10, 0.20), smoothstep(0.55, 0.95, r) * 0.45);
    float core = exp(-r * r * (7.0 - 4.5 * uOpen)) * (0.45 + 1.5 * uOpen + 0.35 * uAgitation) * pulse;
    vec3 light = vec3(1.0, 0.80, 0.42) * core;
    float a = d * stepLen * 3.4;
    col += trans * (fogCol * a * 1.3 + light * stepLen * 1.4);
    trans *= exp(-a);
  }
  col = 1.0 - exp(-col * 1.25); // compression douce : la lumière dorée reste dorée
  gl_FragColor = vec4(col, 1.0);
}
`;

// Verre : reflet de Fresnel irisé + deux reflets spéculaires « peints »
const GLASS_VERT = /* glsl */ `
varying vec3 vN;
varying vec3 vV;
void main(){
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vN = normalize(mat3(modelMatrix) * normal);
  vV = normalize(cameraPosition - wp.xyz);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;
const GLASS_FRAG = /* glsl */ `
uniform float uOpen;
uniform float uAgitation;
varying vec3 vN;
varying vec3 vV;
void main(){
  vec3 n = normalize(vN);
  vec3 v = normalize(vV);
  float f = pow(1.0 - max(dot(n, v), 0.0), 2.6);
  vec3 rim = mix(vec3(0.42, 0.28, 0.78), vec3(1.0, 0.82, 0.5), smoothstep(0.2, 1.0, f));
  vec3 L1 = normalize(vec3(-0.55, 0.75, 0.6));
  float s1 = pow(max(dot(n, normalize(L1 + v)), 0.0), 140.0) * 1.6;
  vec3 L2 = normalize(vec3(0.7, -0.25, 0.55));
  float s2 = pow(max(dot(n, normalize(L2 + v)), 0.0), 36.0) * 0.22;
  vec3 col = rim * f * (0.85 + 0.6 * uOpen + 0.3 * uAgitation) + vec3(1.0, 0.97, 0.9) * s1 + vec3(0.85, 0.7, 1.0) * s2;
  gl_FragColor = vec4(col, 1.0);
}
`;

// Paillettes dorées qui flottent dans la boule
const MOTES_VERT = /* glsl */ `
uniform float uTime;
uniform float uOpen;
uniform float uPixelRatio;
attribute float aPhase;
attribute float aSize;
varying float vAlpha;
void main(){
  vec3 p = position;
  float a = uTime * (0.15 + aPhase * 0.1) + aPhase * 6.28;
  p.xz = mat2(cos(a), -sin(a), sin(a), cos(a)) * p.xz;
  p.y += sin(uTime * 0.6 + aPhase * 10.0) * 0.06;
  p *= 1.0 + uOpen * 0.18;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = aSize * uPixelRatio * (8.0 / -mv.z);
  vAlpha = 0.35 + 0.65 * (0.5 + 0.5 * sin(uTime * 2.0 + aPhase * 20.0));
}
`;
const MOTES_FRAG = /* glsl */ `
varying float vAlpha;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float d = length(c);
  float glow = smoothstep(0.5, 0.0, d);
  float cross = max(smoothstep(0.06, 0.0, abs(c.x)), smoothstep(0.06, 0.0, abs(c.y))) * smoothstep(0.5, 0.1, d);
  gl_FragColor = vec4(vec3(1.0, 0.85, 0.5) * (glow * glow + cross * 0.6) * vAlpha, 1.0);
}
`;

// Onde de choc dorée au moment de l'ouverture
const RING_FRAG = /* glsl */ `
uniform float uProgress;
varying vec2 vUv;
void main(){
  float r = length(vUv - 0.5) * 2.0;
  float radius = uProgress;
  float w = 0.04 + 0.1 * uProgress;
  float ring = smoothstep(w, 0.0, abs(r - radius));
  float fade = (1.0 - uProgress) * step(0.001, uProgress);
  gl_FragColor = vec4(vec3(1.0, 0.82, 0.48) * ring * fade, 1.0);
}
`;
const UV_VERT = /* glsl */ `
varying vec2 vUv;
void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`;

// Mélange additif qui n'écrit pas l'alpha : le canvas reste transparent et la lumière
// s'ajoute au fond de la page (le canvas est composité en alpha prémultiplié).
const GLOW = {
  transparent: true,
  depthWrite: false,
  blending: THREE.CustomBlending,
  blendEquation: THREE.AddEquation,
  blendSrc: THREE.OneFactor,
  blendDst: THREE.OneFactor,
  blendSrcAlpha: THREE.ZeroFactor,
  blendDstAlpha: THREE.OneFactor,
};

/* -------------------------------------------------------------------------- */
/*  Objets                                                                     */
/* -------------------------------------------------------------------------- */

function Environment() {
  const { gl, scene } = useThree();
  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = env;
    return () => {
      scene.environment = null;
      env.dispose();
      pmrem.dispose();
    };
  }, [gl, scene]);
  return null;
}

function Stand() {
  const geometry = useMemo(() => {
    const profile = [
      [0, -1.62], [1.02, -1.62], [1.1, -1.57], [1.08, -1.5], [0.96, -1.46], [0.78, -1.4],
      [0.6, -1.3], [0.52, -1.18], [0.5, -1.08], [0.58, -0.98], [0.7, -0.88], [0.72, -0.8],
      [0.64, -0.76], [0.58, -0.815], [0.4, -0.917], [0.2, -0.98], [0, -1.0],
    ].map(([x, y]) => new THREE.Vector2(x, y));
    return new THREE.LatheGeometry(profile, 96);
  }, []);
  return (
    <group>
      <mesh geometry={geometry}>
        <meshStandardMaterial color="#C9A24B" metalness={1} roughness={0.28} envMapIntensity={1.1} />
      </mesh>
      {/* Anneau gravé */}
      <mesh position={[0, -1.46, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.97, 0.018, 12, 120]} />
        <meshStandardMaterial color="#E6C980" metalness={1} roughness={0.2} />
      </mesh>
      <mesh position={[0, -1.2, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.52, 0.014, 10, 80]} />
        <meshStandardMaterial color="#6E1A2B" metalness={0.6} roughness={0.35} />
      </mesh>
    </group>
  );
}

function Motes({ count, uniforms }) {
  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const pos = new Float32Array(count * 3);
    const phase = new Float32Array(count);
    const size = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      // répartition uniforme dans une sphère de rayon 0.8
      const r = 0.8 * Math.cbrt(Math.random());
      const th = Math.random() * Math.PI * 2;
      const ph = Math.acos(2 * Math.random() - 1);
      pos.set([r * Math.sin(ph) * Math.cos(th), r * Math.cos(ph), r * Math.sin(ph) * Math.sin(th)], i * 3);
      phase[i] = Math.random();
      size[i] = 2 + Math.random() * 5;
    }
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('aPhase', new THREE.BufferAttribute(phase, 1));
    g.setAttribute('aSize', new THREE.BufferAttribute(size, 1));
    return g;
  }, [count]);
  return (
    <points geometry={geo} renderOrder={2}>
      <shaderMaterial
        vertexShader={MOTES_VERT}
        fragmentShader={MOTES_FRAG}
        uniforms={uniforms}
        {...GLOW}
      />
    </points>
  );
}

function CrystalBall({ open, lite, tilt }) {
  const group = useRef();
  const ballGroup = useRef();
  const fogMesh = useRef();
  const hovered = useRef(false);
  const lastPointer = useRef(new THREE.Vector2());
  const agitation = useRef(0);
  const openT = useRef(0);
  const ringT = useRef(0);
  const tmp = useMemo(() => new THREE.Vector3(), []);
  const { camera, gl } = useThree();

  const fogUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uAgitation: { value: 0 },
      uOpen: { value: 0 },
      uCam: { value: new THREE.Vector3() },
      uMouse: { value: new THREE.Vector2() },
    }),
    [],
  );
  const glassUniforms = useMemo(() => ({ uOpen: fogUniforms.uOpen, uAgitation: fogUniforms.uAgitation }), [fogUniforms]);
  const moteUniforms = useMemo(
    () => ({ uTime: fogUniforms.uTime, uOpen: fogUniforms.uOpen, uPixelRatio: { value: gl.getPixelRatio() } }),
    [fogUniforms, gl],
  );
  const ringUniforms = useMemo(() => ({ uProgress: { value: 0 } }), []);

  const defines = useMemo(() => ({ STEPS: lite ? 14 : 28, OCTAVES: lite ? 3 : 4 }), [lite]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    fogUniforms.uTime.value = t;

    // Pointeur (souris / doigt) ou gyroscope
    const p = state.pointer;
    const speed = p.distanceTo(lastPointer.current) / Math.max(dt, 0.001);
    lastPointer.current.copy(p);
    const target = tilt.current.active ? tilt.current : p;

    const targetAgit = Math.min(1, (hovered.current ? 0.75 : 0) + speed * 0.08);
    agitation.current = THREE.MathUtils.damp(agitation.current, targetAgit, targetAgit > agitation.current ? 6 : 1.5, dt);
    fogUniforms.uAgitation.value = agitation.current;
    fogUniforms.uMouse.value.lerp(new THREE.Vector2(target.x, target.y), 1 - Math.exp(-4 * dt));

    // La boule suit le curseur
    if (group.current) {
      group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, target.x * 0.35, 3, dt);
      group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, -target.y * 0.15, 3, dt);
      group.current.position.x = THREE.MathUtils.damp(group.current.position.x, target.x * 0.12, 3, dt);
      group.current.position.y = 0.32 + Math.sin(t * 0.8) * 0.03;
    }
    if (ballGroup.current) ballGroup.current.rotation.y += dt * (0.05 + agitation.current * 0.4);

    // Ouverture
    openT.current = THREE.MathUtils.damp(openT.current, open ? 1 : 0, 1.6, dt);
    fogUniforms.uOpen.value = openT.current;
    if (open && ringT.current < 1) ringT.current = Math.min(1, ringT.current + dt * 0.7);
    ringUniforms.uProgress.value = ringT.current >= 1 ? 0 : ringT.current;

    // Caméra dans le repère local de la brume (pour la marche de rayon)
    if (fogMesh.current) fogUniforms.uCam.value.copy(fogMesh.current.worldToLocal(tmp.copy(camera.position)));
  });

  return (
    <group ref={group}>
      <Stand />
      <group ref={ballGroup}>
        <mesh ref={fogMesh} renderOrder={1}>
          <sphereGeometry args={[0.97, lite ? 48 : 64, lite ? 32 : 48]} />
          <shaderMaterial
            vertexShader={FOG_VERT}
            fragmentShader={FOG_FRAG}
            uniforms={fogUniforms}
            defines={defines}
            {...GLOW}
          />
        </mesh>
        <Motes count={lite ? 40 : 90} uniforms={moteUniforms} />
      </group>
      <mesh
        renderOrder={3}
        onPointerOver={() => (hovered.current = true)}
        onPointerOut={() => (hovered.current = false)}
      >
        <sphereGeometry args={[1, 64, 48]} />
        <shaderMaterial
          vertexShader={GLASS_VERT}
          fragmentShader={GLASS_FRAG}
          uniforms={glassUniforms}
          {...GLOW}
        />
      </mesh>
      <mesh renderOrder={4} scale={3.2}>
        <planeGeometry args={[1, 1]} />
        <shaderMaterial
          vertexShader={UV_VERT}
          fragmentShader={RING_FRAG}
          uniforms={ringUniforms}
          {...GLOW}
        />
      </mesh>
      <pointLight position={[0, 0, 0]} color="#E6C980" intensity={open ? 6 : 2} distance={4} />
    </group>
  );
}

/* -------------------------------------------------------------------------- */
/*  Scène                                                                      */
/* -------------------------------------------------------------------------- */

export default function CrystalScene({ open, lite, active = true }) {
  // Gyroscope (mobile) : inclinaison → même rôle que la souris
  const tilt = useRef({ x: 0, y: 0, active: false });
  useEffect(() => {
    const onOrient = (e) => {
      if (e.gamma == null || e.beta == null) return;
      tilt.current.x = THREE.MathUtils.clamp(e.gamma / 35, -1, 1);
      tilt.current.y = THREE.MathUtils.clamp((45 - e.beta) / 35, -1, 1);
      tilt.current.active = true;
    };
    window.addEventListener('deviceorientation', onOrient);
    return () => window.removeEventListener('deviceorientation', onOrient);
  }, []);

  return (
    <Canvas
      frameloop={active ? 'always' : 'never'}
      dpr={lite ? [1, 1.5] : [1, 2]}
      camera={{ position: [0, 0.1, 5.4], fov: 35 }}
      gl={{ antialias: !lite, alpha: true, powerPreference: 'high-performance' }}
      eventSource={typeof document !== 'undefined' ? document.getElementById('hero') ?? undefined : undefined}
      style={{ touchAction: 'pan-y' }}
      aria-hidden="true"
    >
      <ambientLight intensity={0.25} />
      <pointLight position={[-3, 3, 3]} color="#8C6BC0" intensity={30} />
      <pointLight position={[3, -1, 2]} color="#9B2C42" intensity={12} />
      <Environment />
      <CrystalBall open={open} lite={lite} tilt={tilt} />
    </Canvas>
  );
}
