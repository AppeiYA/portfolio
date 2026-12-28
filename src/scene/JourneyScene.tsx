import { useMemo, useRef, type RefObject } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Billboard, RoundedBox } from '@react-three/drei';
import {
  CatmullRomCurve3,
  MathUtils,
  Vector3,
  type Group,
  type Mesh,
  type MeshStandardMaterial,
  type PerspectiveCamera,
} from 'three';

export interface JourneySceneProps {
  progressRef: RefObject<number>;
  reduced: boolean;
  light: boolean;
}

// One stop in the 3D path for each HTML stop, in the same order.
const STOP_U = [0.11, 0.31, 0.51, 0.71, 0.91];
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
  action: string;
  edge: string;
  ok: string;
  card: string;
}

function readPalette(): Palette {
  const style = getComputedStyle(document.documentElement);
  const get = (name: string, fallback: string) => style.getPropertyValue(name).trim() || fallback;
  return {
    line: get('--color-line', '#1d4ed8'),
    action: get('--color-action', '#c2410c'),
    edge: get('--color-edge', '#d5deea'),
    ok: get('--color-ok', '#166534'),
    card: get('--color-card', '#ffffff'),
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
  const queue = stops[QUEUE_INDEX];
  // A job leaves the main path at the queue stop and returns to it.
  const branch = new CatmullRomCurve3(
    [
      queue.clone().add(new Vector3(0.05, -0.05, 0)),
      queue.clone().add(new Vector3(1.5, -0.15, 0.8)),
      queue.clone().add(new Vector3(2.5, -0.95, 0.1)),
      queue.clone().add(new Vector3(1.6, -1.75, -0.7)),
      queue.clone().add(new Vector3(0.45, -1.15, -0.25)),
      queue.clone().add(new Vector3(0.12, -0.4, 0.12)),
    ],
    true,
    'catmullrom',
    0.5,
  );
  return { main, stops, branch };
}

function Journey({ progressRef, reduced, light }: JourneySceneProps) {
  const palette = useMemo(readPalette, []);
  const { main, stops, branch } = useMemo(buildCurves, []);
  const packetRef = useRef<Group>(null);
  const jobRef = useRef<Group>(null);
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

    // The request packet rides the main path.
    main.getPointAt(u, point);
    if (packetRef.current) {
      packetRef.current.position.copy(point);
      if (!reduced) {
        packetRef.current.rotation.x = Math.sin(elapsed * 1.3) * 0.35;
        packetRef.current.rotation.y = elapsed * 0.9;
        packetRef.current.rotation.z = Math.sin(elapsed * 0.8) * 0.2;
      }
    }

    // Short trail behind the packet.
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

    // The lit part of the path grows behind the packet.
    const geometry = litTubeRef.current?.geometry;
    if (geometry?.index) {
      const triangles = Math.floor(geometry.index.count / 6);
      geometry.setDrawRange(0, Math.ceil(triangles * u) * 6);
    }

    // Each stop lights up when the packet reaches it.
    for (let index = 0; index < STOP_U.length; index += 1) {
      const lit = u >= STOP_U[index];
      const material = stopMatRefs.current[index];
      const group = stopRefs.current[index];
      if (material && litFlags.current[index] !== lit) {
        litFlags.current[index] = lit;
        material.color.set(lit ? palette.line : palette.edge);
        material.emissive.set(lit ? palette.line : palette.card);
        material.emissiveIntensity = lit ? 0.45 : 0;
      }
      if (group) {
        const pulse = reduced ? 0 : Math.sin(elapsed * 2.2 + index) * 0.06;
        const target = lit ? 1.12 + pulse : 0.82;
        group.scale.setScalar(reduced ? target : MathUtils.damp(group.scale.x, target, 5, dt));
      }
    }

    // At the queue stop, a job leaves the main path, loops, and comes back.
    const queueLit = u >= STOP_U[QUEUE_INDEX];
    if (jobRef.current) {
      jobRef.current.visible = queueLit;
      if (queueLit) {
        const t = reduced ? 0.55 : (elapsed * 0.3) % 1;
        branch.getPointAt(t, point);
        jobRef.current.position.copy(point);
        if (!reduced) jobRef.current.rotation.y = elapsed * 1.6;
      }
    }

    // Normal mode: the camera travels with the packet. Reduced motion: still shot.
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
      {/* Full path, dim until the packet passes */}
      <mesh>
        <tubeGeometry args={[main, light ? 70 : 130, 0.065, 8, false]} />
        <meshBasicMaterial color={palette.line} transparent opacity={0.22} depthWrite={false} />
      </mesh>
      {/* Lit part of the path */}
      <mesh ref={litTubeRef}>
        <tubeGeometry args={[main, light ? 70 : 130, 0.075, 8, false]} />
        <meshBasicMaterial color={palette.line} transparent opacity={0.95} />
      </mesh>
      {/* Queue branch */}
      <mesh>
        <tubeGeometry args={[branch, 64, 0.045, 6, true]} />
        <meshBasicMaterial color={palette.action} transparent opacity={0.4} depthWrite={false} />
      </mesh>

      {stops.map((stop, index) => (
        <Billboard key={index} position={[stop.x, stop.y, stop.z]}>
          <group
            ref={(node) => {
              stopRefs.current[index] = node;
            }}
          >
            <mesh>
              <torusGeometry args={[0.3, 0.065, 12, 36]} />
              <meshStandardMaterial
                ref={(material) => {
                  stopMatRefs.current[index] = material;
                }}
                color={palette.edge}
                roughness={0.35}
                metalness={0.15}
              />
            </mesh>
            <mesh>
              <sphereGeometry args={[0.09, 12, 12]} />
              <meshBasicMaterial color={palette.card} />
            </mesh>
          </group>
        </Billboard>
      ))}

      {/* Request packet */}
      <group ref={packetRef}>
        <mesh>
          <sphereGeometry args={[0.58, 14, 14]} />
          <meshBasicMaterial color={palette.action} transparent opacity={0.09} depthWrite={false} />
        </mesh>
        <RoundedBox args={[0.46, 0.46, 0.46]} radius={0.09} smoothness={light ? 2 : 3}>
          <meshStandardMaterial
            color={palette.action}
            emissive={palette.action}
            emissiveIntensity={0.25}
            roughness={0.3}
            metalness={0.1}
          />
        </RoundedBox>
      </group>

      {Array.from({ length: trailCount }, (_, index) => (
        <mesh
          key={index}
          ref={(node) => {
            trailRefs.current[index] = node;
          }}
        >
          <sphereGeometry args={[0.11, 10, 10]} />
          <meshBasicMaterial color={palette.line} transparent opacity={0.75 - index * 0.14} depthWrite={false} />
        </mesh>
      ))}

      {/* Queue job */}
      <group ref={jobRef} visible={false}>
        <RoundedBox args={[0.3, 0.3, 0.3]} radius={0.06} smoothness={2}>
          <meshStandardMaterial
            color={palette.ok}
            emissive={palette.ok}
            emissiveIntensity={0.2}
            roughness={0.35}
            metalness={0.1}
          />
        </RoundedBox>
      </group>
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
      <ambientLight intensity={1.15} />
      <directionalLight position={[4, 6, 8]} intensity={1.3} />
      <Journey {...props} />
    </Canvas>
  );
}
