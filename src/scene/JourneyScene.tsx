import { useMemo, useRef, type RefObject } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import {
  CatmullRomCurve3,
  Color,
  DoubleSide,
  MathUtils,
  Vector3,
  type Group,
  type Mesh,
  type MeshBasicMaterial,
  type MeshStandardMaterial,
  type PerspectiveCamera,
} from 'three';

export interface JourneySceneProps {
  progressRef: RefObject<number>;
  reduced: boolean;
  light: boolean;
}

// One planet in the 3D path for each HTML stop, in the same order.
const STOP_U = [0.11, 0.31, 0.51, 0.71, 0.91];
const PLANET_SIZES = [0.4, 0.3, 0.46, 0.32, 0.42];
const RINGED = new Set([1, 3, 4]);
const QUEUE_INDEX = 3;
const START_U = 0.02;
const SPAN_U = 0.96;
const TRAIL_GAP = 0.022;
const CAMERA_Z = 9;
const STILL_CAMERA_Z = 13.5;
const FOV = 38;

// On wide screens, move the scene into the empty right margin beside the text.
function sideShift(width: number, height: number, depth: number) {
  if (width < 1024) return 0;
  const halfWidth = Math.tan((FOV * Math.PI) / 360) * depth * (width / Math.max(height, 1));
  return Math.max(0, Math.min(3, halfWidth - 2.55));
}

interface Palette {
  line: string;
  ink: string;
  star: string;
  cyan: string;
  planet: string;
}

function readPalette(): Palette {
  const style = getComputedStyle(document.documentElement);
  const get = (name: string, fallback: string) => style.getPropertyValue(name).trim() || fallback;
  return {
    line: get('--color-line', '#6fb8ff'),
    ink: get('--color-ink', '#f2f7ff'),
    star: get('--color-star', '#ffb36b'),
    cyan: get('--color-ok', '#7fd6e6'),
    planet: get('--color-planet', '#3f5488'),
  };
}

function buildCurves() {
  const main = new CatmullRomCurve3(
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
  const stops = STOP_U.map((u) => main.getPointAt(u));
  return { main, stops };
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
    positions[i * 3 + 2] = -26 + Math.random() * 32;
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

function Journey({ progressRef, reduced, light }: JourneySceneProps) {
  const palette = useMemo(readPalette, []);
  const { main, stops } = useMemo(buildCurves, []);
  const packetRef = useRef<Group>(null);
  const moonRef = useRef<Mesh>(null);
  const moonMatRef = useRef<MeshBasicMaterial>(null);
  const litTubeRef = useRef<Mesh>(null);
  const trailRefs = useRef<(Mesh | null)[]>([]);
  const stopRefs = useRef<(Group | null)[]>([]);
  const stopMatRefs = useRef<(MeshStandardMaterial | null)[]>([]);
  const litFlags = useRef<boolean[]>(STOP_U.map(() => false));
  const uRef = useRef(reduced ? 1 : START_U);
  const { size } = useThree();
  const shift = sideShift(size.width, size.height, reduced ? STILL_CAMERA_Z : CAMERA_Z);
  const point = useMemo(() => new Vector3(), []);
  const lookTarget = useMemo(() => new Vector3(), []);
  const trailCount = light ? 2 : 4;

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.1);
    const targetU = reduced ? 1 : START_U + SPAN_U * MathUtils.clamp(progressRef.current, 0, 1);
    const u = reduced ? 1 : MathUtils.damp(uRef.current, targetU, 4.5, dt);
    uRef.current = u;
    const elapsed = reduced ? 0 : state.clock.elapsedTime;

    // The light rides the main path from planet to planet.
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

    // Each planet lights up when the light reaches it.
    for (let index = 0; index < STOP_U.length; index += 1) {
      const lit = u >= STOP_U[index];
      const material = stopMatRefs.current[index];
      const group = stopRefs.current[index];
      if (material && litFlags.current[index] !== lit) {
        litFlags.current[index] = lit;
        material.color.set(lit ? palette.ink : palette.planet);
        material.emissiveIntensity = lit ? 0.35 : 0;
      }
      if (group) {
        const pulse = reduced ? 0 : Math.sin(elapsed * 2.2 + index) * 0.05;
        const target = lit ? 1.1 + pulse : 0.9;
        group.scale.setScalar(reduced ? target : MathUtils.damp(group.scale.x, target, 5, dt));
      }
    }

    // At the queue planet, a moon leaves the path, loops, and comes back.
    const queueLit = u >= STOP_U[QUEUE_INDEX];
    if (moonRef.current) {
      moonRef.current.visible = queueLit;
      if (queueLit) {
        const angle = reduced ? 0.9 : elapsed * 0.9;
        moonRef.current.position.set(Math.cos(angle) * 1.15, Math.sin(angle) * 1.15, 0);
      }
    }
    if (moonMatRef.current) {
      moonMatRef.current.opacity = queueLit ? 1 : 0;
    }

    // Normal mode: the camera travels with the light. Reduced motion: still shot.
    const camera = state.camera as PerspectiveCamera;
    // The camera stays on the centre line so the shifted scene sits in the right margin.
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
    <group position={[shift, 0, 0]} rotation={[0.05, 0.2, 0.02]}>
      <Stars light={light} reduced={reduced} palette={palette} />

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

      {stops.map((stop, index) => (
        <group key={index} position={[stop.x, stop.y, stop.z]}>
          <group
            ref={(node) => {
              stopRefs.current[index] = node;
            }}
          >
            <mesh>
              <sphereGeometry args={[PLANET_SIZES[index], light ? 16 : 28, light ? 16 : 28]} />
              <meshStandardMaterial
                ref={(material) => {
                  stopMatRefs.current[index] = material;
                }}
                color={palette.planet}
                emissive={palette.ink}
                emissiveIntensity={0}
                roughness={0.85}
                metalness={0}
              />
            </mesh>
            {RINGED.has(index) && (
              <mesh rotation={[Math.PI / 2.5, 0.35, 0.25]}>
                <torusGeometry args={[PLANET_SIZES[index] * 1.75, 0.012, 6, 48]} />
                <meshBasicMaterial
                  color={palette.line}
                  transparent
                  opacity={0.45}
                  depthWrite={false}
                />
              </mesh>
            )}
          </group>
        </group>
      ))}

      {/* Queue planet: a moon orbits it, then returns to the path */}
      <group
        position={[stops[QUEUE_INDEX].x, stops[QUEUE_INDEX].y, stops[QUEUE_INDEX].z]}
        rotation={[1.15, 0.2, 0]}
      >
        <mesh>
          <torusGeometry args={[1.15, 0.008, 6, 64]} />
          <meshBasicMaterial color={palette.line} transparent opacity={0.25} depthWrite={false} />
        </mesh>
        <mesh ref={moonRef} visible={false}>
          <sphereGeometry args={[0.13, 14, 14]} />
          <meshBasicMaterial ref={moonMatRef} color={palette.cyan} transparent opacity={0} />
        </mesh>
      </group>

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
        far: 60,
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
