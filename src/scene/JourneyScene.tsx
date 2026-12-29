import { useEffect, useMemo, useRef, type RefObject } from 'react';
import { Canvas, useFrame, useLoader, useThree } from '@react-three/fiber';
import {
  AdditiveBlending,
  CanvasTexture,
  CatmullRomCurve3,
  Color,
  DoubleSide,
  MathUtils,
  SRGBColorSpace,
  TextureLoader,
  Vector3,
  type Group,
  type Mesh,
  type MeshBasicMaterial,
  type PerspectiveCamera,
  type ShaderMaterial,
  type SpriteMaterial,
  type Texture,
} from 'three';
import { asset } from '../content/portfolio';

export interface JourneySceneProps {
  progressRef: RefObject<number>;
  /** Part of the page in view: 0 intro and About, 1 skills, 2 projects, 3 AVA, 4 experience, 5 contact. */
  zone: number;
  reduced: boolean;
  light: boolean;
}

const START_U = 0.02;
const SPAN_U = 0.96;
const TRAIL_GAP = 0.022;
const CAMERA_Z = 9;
const STILL_CAMERA_Z = 13.5;
const FOV = 38;

// Sky zone numbers, in page order.
const ZONE_SUN = 0;
const ZONE_EARTH = 1;
const ZONE_GIANT = 2;
const ZONE_NEBULA = 3;
const ZONE_MOON = 4;
const ZONE_GALAXY = 5;

// Sky textures, in the order that useLoader loads them. Credits: public/textures/CREDITS.md.
const SKY_TEXTURES = [
  'sun.jpg',
  'earth.jpg',
  'earth-clouds.jpg',
  'saturn.jpg',
  'saturn-ring.png',
  'moon.jpg',
  'nebula.jpg',
  'galaxy.jpg',
].map((file) => asset(`textures/${file}`));
const TEX_SUN = 0;
const TEX_EARTH = 1;
const TEX_CLOUDS = 2;
const TEX_SATURN = 3;
const TEX_RING = 4;
const TEX_MOON = 5;
const TEX_NEBULA = 6;
const TEX_GALAXY = 7;

interface Palette {
  line: string;
  ink: string;
  star: string;
}

function readPalette(): Palette {
  const style = getComputedStyle(document.documentElement);
  const get = (name: string, fallback: string) => style.getPropertyValue(name).trim() || fallback;
  return {
    line: get('--color-line', '#6fb8ff'),
    ink: get('--color-ink', '#f2f7ff'),
    star: get('--color-star', '#ffb36b'),
  };
}

function buildPath() {
  return new CatmullRomCurve3(
    [
      new Vector3(0, 4, 0),
      new Vector3(-1.8, 2.9, 0.6),
      new Vector3(1.7, 1.5, -0.7),
      new Vector3(-1.6, 0, 0.5),
      new Vector3(1.8, -1.5, -0.5),
      new Vector3(-1.1, -2.9, 0.4),
      new Vector3(0, -4, 0),
    ],
    false,
    'catmullrom',
    0.5,
  );
}

// Tiny stars in a wide volume around the path. Most are white,
// a few are pale blue and a few are warm gold.
function makeStarField(count: number, spread: number, tints: string[]) {
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const rgb = tints.map((tint) => new Color(tint));
  for (let i = 0; i < count; i += 1) {
    positions[i * 3] = (Math.random() * 2 - 1) * spread;
    positions[i * 3 + 1] = (Math.random() * 2 - 1) * spread * 0.72;
    positions[i * 3 + 2] = -26 + Math.random() * 22;
    const roll = Math.random();
    const color = rgb[roll < 0.7 ? 0 : roll < 0.88 ? 1 : 2];
    colors[i * 3] = color.r;
    colors[i * 3 + 1] = color.g;
    colors[i * 3 + 2] = color.b;
  }
  return { positions, colors };
}

function Stars({ light, reduced, palette }: { light: boolean; reduced: boolean; palette: Palette }) {
  const groupRef = useRef<Group>(null);
  const tints = useMemo(
    () => [palette.ink, palette.line, palette.star],
    [palette.ink, palette.line, palette.star],
  );
  const small = useMemo(() => makeStarField(light ? 180 : 420, 22, tints), [light, tints]);
  const bright = useMemo(() => makeStarField(light ? 26 : 64, 20, tints), [light, tints]);

  useFrame((state) => {
    if (reduced || !groupRef.current) return;
    groupRef.current.rotation.z = state.clock.elapsedTime * 0.006;
  });

  return (
    <group ref={groupRef}>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[small.positions, 3]} />
          <bufferAttribute attach="attributes-color" args={[small.colors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          vertexColors
          size={0.04}
          sizeAttenuation
          transparent
          opacity={0.55}
          depthWrite={false}
        />
      </points>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[bright.positions, 3]} />
          <bufferAttribute attach="attributes-color" args={[bright.colors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          vertexColors
          size={0.08}
          sizeAttenuation
          transparent
          opacity={0.9}
          depthWrite={false}
        />
      </points>
    </group>
  );
}

// --- Sky shaders ---

// Textured sphere with a soft light on one side and a coloured glow at the edge.
const PLANET_VERT = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vView;
  void main() {
    vUv = uv;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vView = normalize(-mv.xyz);
    gl_Position = projectionMatrix * mv;
  }
`;

const PLANET_FRAG = /* glsl */ `
  uniform sampler2D uMap;
  uniform float uOpacity;
  uniform vec3 uLight;
  uniform vec3 uAtmo;
  uniform float uAtmoStrength;
  uniform vec3 uTint;
  uniform float uLift;
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vView;
  void main() {
    vec3 n = normalize(vNormal);
    float ndl = dot(n, normalize(uLight));
    float light = uLift + (1.0 - uLift) * smoothstep(-0.2, 0.8, ndl);
    vec3 col = texture2D(uMap, vUv).rgb * uTint * light;
    float rim = pow(1.0 - max(dot(n, normalize(vView)), 0.0), 3.0);
    col += uAtmo * rim * uAtmoStrength * (0.35 + 0.65 * smoothstep(-0.5, 0.5, ndl));
    gl_FragColor = vec4(col, uOpacity);
  }
`;

// Saturn ring: a flat ring that reads the ring strip from the inner edge to the outer edge.
const RING_VERT = /* glsl */ `
  uniform float uInner;
  uniform float uOuter;
  varying float vR;
  void main() {
    vR = (length(position.xy) - uInner) / (uOuter - uInner);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const RING_FRAG = /* glsl */ `
  uniform sampler2D uMap;
  uniform float uOpacity;
  varying float vR;
  void main() {
    vec4 tex = texture2D(uMap, vec2(clamp(vR, 0.0, 1.0), 0.5));
    gl_FragColor = vec4(tex.rgb * vec3(1.0, 0.95, 0.86), tex.a * uOpacity);
  }
`;

// Glowing background image (nebula, galaxy). Black areas add nothing.
const GLOW_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const GLOW_FRAG = /* glsl */ `
  uniform sampler2D uMap;
  uniform float uOpacity;
  uniform vec3 uTint;
  uniform float uGlow;
  varying vec2 vUv;
  void main() {
    // Dark parts of the image fade out, and the outer edge fades to a soft round shape.
    float d = distance(vUv, vec2(0.5));
    float edge = 1.0 - smoothstep(0.26, 0.5, d);
    vec3 col = texture2D(uMap, vUv).rgb * uTint * uGlow;
    float lum = clamp(max(col.r, max(col.g, col.b)) * 1.35, 0.0, 1.0);
    gl_FragColor = vec4(col, lum * edge * uOpacity);
  }
`;

const WHITE: [number, number, number] = [1, 1, 1];
const WARM: [number, number, number] = [1.22, 1.12, 1.02];
const SATURN_TINT: [number, number, number] = [1, 0.96, 0.88];
const PURPLE: [number, number, number] = [0.95, 0.7, 1.35];
const LIGHT_DIR = new Vector3(-0.55, 0.62, 0.58).normalize();

function planetUniforms(
  map: Texture,
  atmo: string,
  atmoStrength: number,
  lift: number,
  tint: [number, number, number] = WHITE,
) {
  return {
    uMap: { value: map },
    uOpacity: { value: 0 },
    uLight: { value: LIGHT_DIR },
    uAtmo: { value: new Color(atmo) },
    uAtmoStrength: { value: atmoStrength },
    uTint: { value: new Color(tint[0], tint[1], tint[2]) },
    uLift: { value: lift },
  };
}

// Soft round glow for the star's corona.
function makeGlowTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    g.addColorStop(0, 'rgba(255, 255, 255, 1)');
    g.addColorStop(0.18, 'rgba(255, 236, 196, 0.9)');
    g.addColorStop(0.4, 'rgba(255, 190, 110, 0.38)');
    g.addColorStop(0.7, 'rgba(255, 150, 70, 0.1)');
    g.addColorStop(1, 'rgba(255, 140, 60, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
  }
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  return texture;
}

interface SkyItemProps {
  active: boolean;
  reduced: boolean;
}

function fadeStep(current: number, active: boolean, reduced: boolean, dt: number, speed: number) {
  const target = active ? 1 : 0;
  return reduced ? target : MathUtils.damp(current, target, speed, dt);
}

// Textured planet with a soft atmosphere edge and a cloud layer. It turns slowly and drifts a little.
function Planet({
  active,
  reduced,
  light,
  map,
  clouds,
  position,
  radius,
  spin,
  tilt = [0, 0, 0],
  atmo,
  atmoStrength = 1,
  lift = 0.16,
  tint = WHITE,
  phase = 0,
}: SkyItemProps & {
  light: boolean;
  map: Texture;
  clouds?: Texture;
  position: [number, number, number];
  radius: number;
  spin: number;
  tilt?: [number, number, number];
  atmo: string;
  atmoStrength?: number;
  lift?: number;
  tint?: [number, number, number];
  phase?: number;
}) {
  const groupRef = useRef<Group>(null);
  const meshRef = useRef<Mesh>(null);
  const matRef = useRef<ShaderMaterial>(null);
  const cloudRef = useRef<Mesh>(null);
  const cloudMatRef = useRef<MeshBasicMaterial>(null);
  const fade = useRef(0);
  const uniforms = useMemo(
    () => planetUniforms(map, atmo, atmoStrength, lift, tint),
    [map, atmo, atmoStrength, lift, tint],
  );

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.1);
    fade.current = fadeStep(fade.current, active, reduced, dt, 2.4);
    const opacity = fade.current;
    const elapsed = state.clock.elapsedTime;
    if (matRef.current) matRef.current.uniforms.uOpacity.value = opacity;
    const group = groupRef.current;
    if (group) {
      group.visible = opacity > 0.004;
      if (!reduced) group.position.y = position[1] + Math.sin(elapsed * 0.22 + phase) * 0.18;
    }
    if (cloudMatRef.current) cloudMatRef.current.opacity = opacity * 0.5;
    if (!reduced) {
      if (meshRef.current) meshRef.current.rotation.y = elapsed * spin + phase;
      if (cloudRef.current) cloudRef.current.rotation.y = elapsed * (spin + 0.015) + phase;
    }
  });

  const segments: [number, number] = light ? [32, 20] : [64, 44];

  return (
    <group ref={groupRef} position={position} rotation={tilt}>
      <mesh ref={meshRef}>
        <sphereGeometry args={[radius, segments[0], segments[1]]} />
        <shaderMaterial
          ref={matRef}
          vertexShader={PLANET_VERT}
          fragmentShader={PLANET_FRAG}
          uniforms={uniforms}
          transparent
        />
      </mesh>
      {clouds && (
        <mesh ref={cloudRef}>
          <sphereGeometry args={[radius * 1.012, segments[0], segments[1]]} />
          <meshBasicMaterial
            ref={cloudMatRef}
            map={clouds}
            transparent
            opacity={0}
            depthWrite={false}
          />
        </mesh>
      )}
    </group>
  );
}

// The star for the intro and About: a bright sphere with a wide, soft, pulsing corona.
function Sun({ active, reduced, light, map }: SkyItemProps & { light: boolean; map: Texture }) {
  const groupRef = useRef<Group>(null);
  const meshRef = useRef<Mesh>(null);
  const matRef = useRef<ShaderMaterial>(null);
  const innerRef = useRef<SpriteMaterial>(null);
  const outerRef = useRef<SpriteMaterial>(null);
  const fade = useRef(0);
  const glow = useMemo(makeGlowTexture, []);
  const uniforms = useMemo(() => planetUniforms(map, '#ffb45c', 1.5, 1, WARM), [map]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.1);
    fade.current = fadeStep(fade.current, active, reduced, dt, 2.2);
    const opacity = fade.current;
    const elapsed = state.clock.elapsedTime;
    if (matRef.current) matRef.current.uniforms.uOpacity.value = opacity;
    if (innerRef.current) innerRef.current.opacity = opacity * 0.9;
    if (outerRef.current) outerRef.current.opacity = opacity * 0.62;
    if (groupRef.current) groupRef.current.visible = opacity > 0.004;
    if (!reduced && meshRef.current) meshRef.current.rotation.y = elapsed * 0.025;
    if (!reduced && groupRef.current) {
      const pulse = 1 + Math.sin(elapsed * 0.7) * 0.03;
      groupRef.current.scale.setScalar(pulse);
    }
  });

  const segments: [number, number] = light ? [32, 20] : [56, 36];

  return (
    <group ref={groupRef} position={[2.2, 2.9, -14]}>
      <mesh ref={meshRef}>
        <sphereGeometry args={[2, segments[0], segments[1]]} />
        <shaderMaterial
          ref={matRef}
          vertexShader={PLANET_VERT}
          fragmentShader={PLANET_FRAG}
          uniforms={uniforms}
          transparent
        />
      </mesh>
      <sprite scale={[15, 15, 1]}>
        <spriteMaterial
          ref={outerRef}
          map={glow}
          color="#ffb060"
          transparent
          opacity={0}
          blending={AdditiveBlending}
          depthWrite={false}
        />
      </sprite>
      <sprite scale={[7, 7, 1]}>
        <spriteMaterial
          ref={innerRef}
          map={glow}
          color="#ffe2b0"
          transparent
          opacity={0}
          blending={AdditiveBlending}
          depthWrite={false}
        />
      </sprite>
    </group>
  );
}

// Ringed giant for the projects: textured planet with a thin, tilted ring.
function RingedGiant({
  active,
  reduced,
  light,
  map,
  ringMap,
}: SkyItemProps & { light: boolean; map: Texture; ringMap: Texture }) {
  const groupRef = useRef<Group>(null);
  const meshRef = useRef<Mesh>(null);
  const matRef = useRef<ShaderMaterial>(null);
  const ringRef = useRef<ShaderMaterial>(null);
  const fade = useRef(0);
  const uniforms = useMemo(
    () => planetUniforms(map, '#ffd9a0', 0.5, 0.34, SATURN_TINT),
    [map],
  );
  const ringUniforms = useMemo(
    () => ({
      uMap: { value: ringMap },
      uOpacity: { value: 0 },
      uInner: { value: 2.75 },
      uOuter: { value: 5.6 },
    }),
    [ringMap],
  );

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.1);
    fade.current = fadeStep(fade.current, active, reduced, dt, 2.4);
    const opacity = fade.current;
    const elapsed = state.clock.elapsedTime;
    if (matRef.current) matRef.current.uniforms.uOpacity.value = opacity;
    if (ringRef.current) ringRef.current.uniforms.uOpacity.value = opacity;
    const group = groupRef.current;
    if (group) {
      group.visible = opacity > 0.004;
      if (!reduced) group.position.y = 0.5 + Math.sin(elapsed * 0.22 + 1.3) * 0.18;
    }
    if (!reduced && meshRef.current) meshRef.current.rotation.y = elapsed * 0.05 + 0.6;
  });

  const segments: [number, number] = light ? [32, 20] : [64, 44];

  return (
    <group ref={groupRef} position={[2.7, 0.5, -14]} rotation={[0.42, 0, 0.36]}>
      <mesh ref={meshRef}>
        <sphereGeometry args={[2.2, segments[0], segments[1]]} />
        <shaderMaterial
          ref={matRef}
          vertexShader={PLANET_VERT}
          fragmentShader={PLANET_FRAG}
          uniforms={uniforms}
          transparent
        />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[2.75, 5.6, light ? 72 : 128, 1]} />
        <shaderMaterial
          ref={ringRef}
          vertexShader={RING_VERT}
          fragmentShader={RING_FRAG}
          uniforms={ringUniforms}
          transparent
          side={DoubleSide}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

// Flat, glowing background image for the purple nebula and the distant galaxy.
function GlowPlane({
  active,
  reduced,
  map,
  position,
  size,
  tint = WHITE,
  glow = 1,
  spin = 0,
  tilt = [0, 0, 0],
  phase = 0,
}: SkyItemProps & {
  map: Texture;
  position: [number, number, number];
  size: [number, number];
  tint?: [number, number, number];
  glow?: number;
  spin?: number;
  tilt?: [number, number, number];
  phase?: number;
}) {
  const meshRef = useRef<Mesh>(null);
  const matRef = useRef<ShaderMaterial>(null);
  const fade = useRef(0);
  const uniforms = useMemo(
    () => ({
      uMap: { value: map },
      uOpacity: { value: 0 },
      uTint: { value: new Color(tint[0], tint[1], tint[2]) },
      uGlow: { value: glow },
    }),
    [map, tint, glow],
  );

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.1);
    fade.current = fadeStep(fade.current, active, reduced, dt, 2);
    const opacity = fade.current;
    const elapsed = state.clock.elapsedTime;
    if (matRef.current) matRef.current.uniforms.uOpacity.value = opacity;
    const mesh = meshRef.current;
    if (mesh) {
      mesh.visible = opacity > 0.004;
      if (!reduced) {
        mesh.position.y = position[1] + Math.sin(elapsed * 0.18 + phase) * 0.2;
        mesh.rotation.z = tilt[2] + elapsed * spin + phase;
      }
    }
  });

  return (
    <mesh ref={meshRef} position={position} rotation={tilt}>
      <planeGeometry args={[size[0], size[1]]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={GLOW_VERT}
        fragmentShader={GLOW_FRAG}
        uniforms={uniforms}
        transparent
        depthWrite={false}
      />
    </mesh>
  );
}

// The sky changes with the page part in view:
// star (intro, About), Earth-like planet (skills), ringed giant (projects),
// purple nebula (AVA), rocky moon (experience), distant galaxy (contact).
function Sky({ zone, reduced, light }: { zone: number; reduced: boolean; light: boolean }) {
  const maps = useLoader(TextureLoader, SKY_TEXTURES);
  maps.forEach((map) => {
    map.colorSpace = SRGBColorSpace;
    map.anisotropy = light ? 2 : 4;
  });

  // In reduced motion the scene draws on demand, so ask for a new frame on each zone change.
  const invalidate = useThree((state) => state.invalidate);
  useEffect(() => {
    invalidate();
  }, [zone, invalidate]);

  return (
    <group>
      <Sun active={zone === ZONE_SUN} reduced={reduced} light={light} map={maps[TEX_SUN]} />
      <Planet
        active={zone === ZONE_EARTH}
        reduced={reduced}
        light={light}
        map={maps[TEX_EARTH]}
        clouds={maps[TEX_CLOUDS]}
        position={[-2.8, 1, -13]}
        radius={2.9}
        spin={0.045}
        tilt={[0.15, 0, 0.18]}
        atmo="#6fb8ff"
        atmoStrength={0.95}
        lift={0.12}
      />
      <RingedGiant
        active={zone === ZONE_GIANT}
        reduced={reduced}
        light={light}
        map={maps[TEX_SATURN]}
        ringMap={maps[TEX_RING]}
      />
      <GlowPlane
        active={zone === ZONE_NEBULA}
        reduced={reduced}
        map={maps[TEX_NEBULA]}
        position={[1.4, 0.6, -18]}
        size={[20, 15.1]}
        tint={PURPLE}
        glow={0.62}
        spin={0.003}
      />
      <Planet
        active={zone === ZONE_MOON}
        reduced={reduced}
        light={light}
        map={maps[TEX_MOON]}
        position={[-2.4, 0.7, -13]}
        radius={2.6}
        spin={0.035}
        tilt={[0.2, 0, -0.1]}
        atmo="#cfd8e8"
        atmoStrength={0.25}
        lift={0.1}
        phase={2.1}
      />
      <GlowPlane
        active={zone === ZONE_GALAXY}
        reduced={reduced}
        map={maps[TEX_GALAXY]}
        position={[1.7, 0.9, -15]}
        size={[10.5, 10.5]}
        tilt={[0.5, 0.3, 0.2]}
        glow={1.15}
        spin={0.02}
        phase={4.2}
      />
    </group>
  );
}

function Journey({ progressRef, zone, reduced, light }: JourneySceneProps) {
  const palette = useMemo(readPalette, []);
  const main = useMemo(buildPath, []);
  const packetRef = useRef<Group>(null);
  const litTubeRef = useRef<Mesh>(null);
  const trailRefs = useRef<(Mesh | null)[]>([]);
  const uRef = useRef(reduced ? 1 : START_U);
  const point = useMemo(() => new Vector3(), []);
  const lookTarget = useMemo(() => new Vector3(), []);
  const trailCount = light ? 2 : 4;

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.1);
    const targetU = reduced ? 1 : START_U + SPAN_U * MathUtils.clamp(progressRef.current, 0, 1);
    const u = reduced ? 1 : MathUtils.damp(uRef.current, targetU, 4.5, dt);
    uRef.current = u;
    const elapsed = reduced ? 0 : state.clock.elapsedTime;

    // The light rides the main path.
    main.getPointAt(u, point);
    if (packetRef.current) {
      packetRef.current.position.copy(point);
      if (!reduced) {
        packetRef.current.rotation.z = elapsed * 0.5;
        packetRef.current.scale.setScalar(1 + Math.sin(elapsed * 3) * 0.08);
      }
    }

    // Short trail behind the light.
    for (let i = 0; i < trailCount; i += 1) {
      const mesh = trailRefs.current[i];
      if (!mesh) continue;
      const tu = u - (i + 1) * TRAIL_GAP;
      const visible = tu > 0.001;
      mesh.visible = visible;
      if (visible) {
        main.getPointAt(tu, point);
        mesh.position.copy(point);
        mesh.scale.setScalar(1 - (i + 1) / (trailCount + 1));
      }
    }

    // The lit part of the path grows behind the light.
    const geometry = litTubeRef.current?.geometry;
    if (geometry?.index) {
      const triangles = Math.floor(geometry.index.count / 6);
      geometry.setDrawRange(0, Math.ceil(triangles * u) * 6);
    }

    // Normal mode: the camera travels with the light. Reduced motion: still shot.
    const camera = state.camera as PerspectiveCamera;
    if (reduced) {
      camera.position.set(0, 0, STILL_CAMERA_Z);
      lookTarget.set(0, 0, 0);
      camera.lookAt(lookTarget);
    } else {
      main.getPointAt(u, point);
      camera.position.x = MathUtils.damp(camera.position.x, point.x * 0.25, 3, dt);
      camera.position.y = MathUtils.damp(camera.position.y, point.y * 0.62, 3.4, dt);
      camera.position.z = CAMERA_Z;
      lookTarget.set(point.x * 0.15, point.y * 0.72, 0);
      camera.lookAt(lookTarget);
    }
  });

  return (
    <group rotation={[0.05, 0.2, 0.02]}>
      <Stars light={light} reduced={reduced} palette={palette} />
      <Sky zone={zone} reduced={reduced} light={light} />

      {/* Full path, dim until the light passes */}
      <mesh>
        <tubeGeometry args={[main, light ? 70 : 130, 0.03, 6, false]} />
        <meshBasicMaterial color={palette.line} transparent opacity={0.28} depthWrite={false} />
      </mesh>
      {/* Lit part of the path */}
      <mesh ref={litTubeRef}>
        <tubeGeometry args={[main, light ? 70 : 130, 0.04, 6, false]} />
        <meshBasicMaterial color={palette.line} transparent opacity={0.9} />
      </mesh>

      {/* The light: a small star that travels the path */}
      <group ref={packetRef}>
        <mesh>
          <sphereGeometry args={[0.32, 14, 14]} />
          <meshBasicMaterial color={palette.star} transparent opacity={0.12} depthWrite={false} />
        </mesh>
        <mesh>
          <sphereGeometry args={[0.09, 12, 12]} />
          <meshBasicMaterial color={palette.star} />
        </mesh>
        <mesh>
          <planeGeometry args={[0.85, 0.032]} />
          <meshBasicMaterial
            color={palette.star}
            transparent
            opacity={0.9}
            side={DoubleSide}
            depthWrite={false}
          />
        </mesh>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <planeGeometry args={[0.85, 0.032]} />
          <meshBasicMaterial
            color={palette.star}
            transparent
            opacity={0.9}
            side={DoubleSide}
            depthWrite={false}
          />
        </mesh>
        <mesh rotation={[0, 0, Math.PI / 4]}>
          <planeGeometry args={[0.45, 0.022]} />
          <meshBasicMaterial
            color={palette.star}
            transparent
            opacity={0.55}
            side={DoubleSide}
            depthWrite={false}
          />
        </mesh>
        <mesh rotation={[0, 0, -Math.PI / 4]}>
          <planeGeometry args={[0.45, 0.022]} />
          <meshBasicMaterial
            color={palette.star}
            transparent
            opacity={0.55}
            side={DoubleSide}
            depthWrite={false}
          />
        </mesh>
      </group>

      {Array.from({ length: trailCount }, (_, index) => (
        <mesh
          key={index}
          ref={(node) => {
            trailRefs.current[index] = node;
          }}
        >
          <sphereGeometry args={[0.07, 10, 10]} />
          <meshBasicMaterial
            color={palette.star}
            transparent
            opacity={0.7 - index * 0.14}
            depthWrite={false}
          />
        </mesh>
      ))}
    </group>
  );
}

export default function JourneyScene(props: JourneySceneProps) {
  const { reduced, light } = props;
  return (
    <Canvas
      frameloop={reduced ? 'demand' : 'always'}
      dpr={light ? 1 : [1, 1.75]}
      camera={{
        fov: FOV,
        near: 0.1,
        far: 80,
        position: reduced ? [0, 0, STILL_CAMERA_Z] : [0, 2.2, CAMERA_Z],
      }}
      gl={{ antialias: !light, alpha: true, powerPreference: 'high-performance' }}
    >
      <ambientLight intensity={0.35} />
      <directionalLight position={[4, 6, 8]} intensity={2.2} />
      <Journey {...props} />
    </Canvas>
  );
}
