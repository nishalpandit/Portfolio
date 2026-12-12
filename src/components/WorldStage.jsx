import { Component, Suspense, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import {
  Environment,
  Float,
  MeshTransmissionMaterial,
  Sparkles,
} from '@react-three/drei';
import { Bloom, EffectComposer, Vignette } from '@react-three/postprocessing';
import * as THREE from 'three';

const skillPoints = [
  { name: 'Python', point: [-2.3, 0.8, 0] },
  { name: 'Django', point: [-1.25, 1.5, -0.5] },
  { name: 'DRF', point: [0, 1.15, 0.2] },
  { name: 'PostgreSQL', point: [1.4, 1.35, -0.2] },
  { name: 'AI imaging', point: [2.4, 0.55, 0.3] },
  { name: 'Geolocation', point: [1.9, -0.8, -0.5] },
  { name: 'Automation', point: [0.55, -1.5, 0.1] },
  { name: 'Operations', point: [-1.1, -1.35, -0.4] },
  { name: 'Commerce', point: [-2.25, -0.45, 0.25] },
];

const projectPoints = [
  [-2.35, 0.45, -0.4],
  [-1.2, -0.62, 0.3],
  [0.12, 0.85, -0.8],
  [1.48, -0.38, -0.35],
  [2.55, 0.62, -1.1],
  [-2.2, -1.28, -1.2],
  [-0.75, 1.75, -1.5],
  [0.8, -1.65, -1.05],
  [2.25, -1.25, -0.8],
  [0.1, -0.05, 0.5],
];

const planeColors = ['#d8ff3e', '#826cff', '#42b8d5', '#ff8b67', '#a8a2ff'];

function smoothstep(edge0, edge1, value) {
  const t = THREE.MathUtils.clamp((value - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

function interpolateRoute(progress) {
  const points = [
    { at: 0, camera: [0, 0, 9.4], look: [0, 0, 0] },
    { at: 0.22, camera: [0.1, 0.1, 9.2], look: [0, 0, 0] },
    { at: 0.28, camera: [1.35, 0.25, 9.1], look: [0, 0, 0] },
    { at: 0.5, camera: [0, 0.5, 8.8], look: [0, 0, 0] },
    { at: 0.54, camera: [-1.6, 0.2, 8.9], look: [0, 0, 0] },
    { at: 0.78, camera: [-0.25, -0.15, 8.2], look: [0, 0, 0] },
    { at: 0.84, camera: [0.2, 0.8, 9.8], look: [0, 0, 0] },
    { at: 1, camera: [0.4, 0.8, 10.1], look: [0, 0, 0] },
  ];
  const index = points.findIndex((point) => point.at >= progress);
  if (index <= 0) return points[0];
  const previous = points[index - 1];
  const next = points[index];
  const amount = (progress - previous.at) / (next.at - previous.at);
  return {
    camera: previous.camera.map((value, axis) => THREE.MathUtils.lerp(value, next.camera[axis], amount)),
    look: previous.look.map((value, axis) => THREE.MathUtils.lerp(value, next.look[axis], amount)),
  };
}

function CameraRoute({ progress, interaction }) {
  const { camera } = useThree();
  const lookAt = useRef(new THREE.Vector3());
  const destination = useRef(new THREE.Vector3());
  const destinationLook = useRef(new THREE.Vector3());

  useFrame(() => {
    const route = interpolateRoute(progress.get());
    const [x, y, z] = route.camera;
    destination.current.set(x + interaction.current.x * 0.2, y - interaction.current.y * 0.16, z);
    destinationLook.current.set(...route.look);
    camera.position.lerp(destination.current, 0.045);
    lookAt.current.lerp(destinationLook.current, 0.05);
    camera.lookAt(lookAt.current);
  });

  return null;
}

function GlassCenterpiece({ progress, interaction }) {
  const sculpture = useRef();
  const orbit = useRef();
  const narrow = useThree((state) => state.size.width < 600);

  useFrame((state, delta) => {
    if (!sculpture.current) return;
    const point = interaction.current;
    sculpture.current.rotation.x += (point.y * 0.36 + point.dragY - sculpture.current.rotation.x) * 0.035;
    sculpture.current.rotation.y += (state.clock.elapsedTime * 0.12 + point.x * 0.6 + point.dragX - sculpture.current.rotation.y) * 0.035;
    sculpture.current.rotation.z += delta * 0.025;
    sculpture.current.position.y = Math.sin(state.clock.elapsedTime * 0.62) * 0.12;
    const heroScale = 1 - smoothstep(0.18, 0.4, progress.get()) * 0.98;
    sculpture.current.scale.setScalar(Math.max(heroScale, 0.015));
    if (orbit.current) orbit.current.rotation.z -= delta * 0.045;
  });

  return (
    <group position={narrow ? [2.4, 0.1, 0] : [1.8, 0.1, 0]} scale={narrow ? 0.78 : 1}>
      <Float speed={0.75} rotationIntensity={0.08} floatIntensity={0.18}>
        <group ref={sculpture}>
          <mesh>
            <torusKnotGeometry args={[1.04, 0.31, 220, 32, 2, 3]} />
            <MeshTransmissionMaterial
              backside
              backsideThickness={0.18}
              chromaticAberration={0.12}
              color="#dcd5ff"
              distortion={0.16}
              distortionScale={0.2}
              ior={1.42}
              iridescence={0.9}
              metalness={0.2}
              roughness={0.08}
              samples={4}
              thickness={0.72}
              transmission={1}
            />
          </mesh>
          <mesh ref={orbit} rotation={[1.05, 0.28, 0]}>
            <torusGeometry args={[1.8, 0.009, 10, 160]} />
            <meshBasicMaterial color="#7165ff" transparent opacity={0.68} />
          </mesh>
          <mesh rotation={[-0.65, 0.3, 0.6]}>
            <torusGeometry args={[2.1, 0.006, 8, 140]} />
            <meshBasicMaterial color="#f38862" transparent opacity={0.6} />
          </mesh>
          <mesh position={[-0.18, 0.12, 0.08]}>
            <icosahedronGeometry args={[0.43, 2]} />
            <meshPhysicalMaterial color="#f4b77a" metalness={0.82} roughness={0.19} clearcoat={1} />
          </mesh>
        </group>
      </Float>
    </group>
  );
}

function SpatialProject({ point, index, activeIndex }) {
  const group = useRef();
  const scale = useRef(new THREE.Vector3());
  const selected = index === activeIndex;
  const color = planeColors[index % planeColors.length];

  useFrame((state) => {
    if (!group.current) return;
    const targetScale = selected ? 1.14 : 0.86;
    scale.current.setScalar(targetScale);
    group.current.scale.lerp(scale.current, 0.08);
    group.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.22 + index) * 0.11;
  });

  return (
    <group ref={group} position={point} rotation={[0.04, 0.16, (index % 2 ? -1 : 1) * 0.06]}>
      <mesh>
        <boxGeometry args={[0.88, 1.13, 0.08]} />
        <meshPhysicalMaterial
          color={selected ? color : '#d7d2c8'}
          metalness={0.28}
          roughness={0.3}
          clearcoat={0.86}
          transparent
          opacity={selected ? 0.98 : 0.58}
        />
      </mesh>
      <mesh position={[0, 0.12, 0.052]}>
        <planeGeometry args={[0.68, 0.48]} />
        <meshBasicMaterial color={color} transparent opacity={selected ? 0.78 : 0.28} />
      </mesh>
      <mesh position={[-0.13, -0.3, 0.057]}>
        <boxGeometry args={[0.42, 0.035, 0.012]} />
        <meshBasicMaterial color="#24232a" />
      </mesh>
      <mesh position={[0.04, -0.39, 0.057]}>
        <boxGeometry args={[0.62, 0.025, 0.012]} />
        <meshBasicMaterial color="#6e6b73" transparent opacity={0.68} />
      </mesh>
    </group>
  );
}

function ProjectWorld({ progress, activeIndex }) {
  const group = useRef();

  useFrame((state) => {
    const amount = smoothstep(0.19, 0.34, progress.get()) * (1 - smoothstep(0.48, 0.61, progress.get()));
    if (!group.current) return;
    group.current.scale.setScalar(Math.max(amount, 0.015));
    group.current.rotation.y += (Math.sin(state.clock.elapsedTime * 0.2) * 0.04 - group.current.rotation.y) * 0.025;
  });

  return (
    <group ref={group}>
      {projectPoints.map((point, index) => (
        <SpatialProject key={index} index={index} point={point} activeIndex={activeIndex} />
      ))}
      <mesh position={[0, 0, -2.4]}>
        <torusGeometry args={[3.05, 0.008, 6, 180]} />
        <meshBasicMaterial color="#7165ff" transparent opacity={0.34} />
      </mesh>
    </group>
  );
}

function TechNode({ name, point, active }) {
  const node = useRef();
  const scaleTarget = useRef(new THREE.Vector3());
  useFrame((state) => {
    if (!node.current) return;
    scaleTarget.current.setScalar(active ? 1.62 : 1);
    node.current.scale.lerp(scaleTarget.current, 0.12);
    node.current.position.y = point[1] + Math.sin(state.clock.elapsedTime * 0.7 + point[0]) * 0.055;
  });

  return (
    <group ref={node} position={point}>
      <mesh>
        <icosahedronGeometry args={[active ? 0.115 : 0.075, 2]} />
        <meshStandardMaterial
          color={active ? '#d8ff3e' : '#7465ed'}
          emissive={active ? '#c1e52d' : '#7165ff'}
          emissiveIntensity={active ? 1.2 : 0.24}
          metalness={0.32}
          roughness={0.24}
        />
      </mesh>
    </group>
  );
}

function TechConstellation({ progress, activeSkill }) {
  const group = useRef();
  const points = new Float32Array(skillPoints.flatMap(({ point }) => point));
  const links = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 0], [1, 7], [2, 6], [3, 5]];
  const linePoints = new Float32Array(links.flatMap(([a, b]) => [...skillPoints[a].point, ...skillPoints[b].point]));

  useFrame((state) => {
    const amount = smoothstep(0.52, 0.66, progress.get()) * (1 - smoothstep(0.78, 0.88, progress.get()));
    if (!group.current) return;
    group.current.scale.setScalar(Math.max(amount, 0.015));
    group.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.14) * 0.12;
  });

  return (
    <group ref={group}>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[linePoints, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color="#7165ff" transparent opacity={0.34} />
      </lineSegments>
      {skillPoints.map(({ name, point }) => (
        <TechNode key={name} name={name} point={point} active={activeSkill === name} />
      ))}
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[points, 3]} />
        </bufferGeometry>
        <pointsMaterial color="#d8ff3e" size={0.04} sizeAttenuation transparent opacity={0.65} />
      </points>
    </group>
  );
}

function Scene({ progress, interaction, activeProject, activeSkill }) {
  return (
    <>
      <fog attach="fog" args={['#ece9e1', 13, 28]} />
      <ambientLight intensity={1.25} color="#fff4e6" />
      <directionalLight position={[-4, 5, 5]} intensity={3.1} color="#fff8ef" />
      <directionalLight position={[4, 1, -3]} intensity={3.6} color="#8c7bff" />
      <pointLight position={[2, -3, 4]} intensity={25} color="#a6e3ff" distance={12} />
      <CameraRoute progress={progress} interaction={interaction} />
      <GlassCenterpiece progress={progress} interaction={interaction} />
      <ProjectWorld progress={progress} activeIndex={activeProject} />
      <TechConstellation progress={progress} activeSkill={activeSkill} />
      <Sparkles count={84} scale={[10, 6, 8]} size={2.2} speed={0.18} opacity={0.45} color="#8d7aff" />
      <EnvironmentBoundary>
        <Suspense fallback={null}>
          <Environment files={`${import.meta.env.BASE_URL}studio.hdr`} resolution={256} />
        </Suspense>
      </EnvironmentBoundary>
      <EffectComposer multisampling={0}>
        <Bloom intensity={0.2} luminanceThreshold={0.78} luminanceSmoothing={0.25} mipmapBlur />
        <Vignette eskil={false} offset={0.2} darkness={0.18} />
      </EffectComposer>
    </>
  );
}

class EnvironmentBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error) {
    console.warn('Studio HDR unavailable; continuing with realtime scene lighting.', error);
  }

  render() {
    return this.state.failed ? (
      <Environment resolution={64}>
        <mesh position={[0, 0, -4]}>
          <sphereGeometry args={[2, 16, 16]} />
          <meshBasicMaterial color="#f4e3c9" />
        </mesh>
        <mesh position={[-3, 2, -2]}>
          <sphereGeometry args={[1.2, 12, 12]} />
          <meshBasicMaterial color="#7165ff" />
        </mesh>
        <mesh position={[3, -1, -3]}>
          <sphereGeometry args={[1.4, 12, 12]} />
          <meshBasicMaterial color="#f59669" />
        </mesh>
      </Environment>
    ) : this.props.children;
  }
}

export function StageFallback() {
  return (
    <div aria-hidden="true" className="world-fallback">
      <div className="fallback-orb" />
      <div className="fallback-ring fallback-ring-a" />
      <div className="fallback-ring fallback-ring-b" />
    </div>
  );
}

class StageErrorBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error) {
    console.warn('3D stage unavailable; using the lightweight visual fallback.', error);
  }

  render() {
    return this.state.failed ? <StageFallback /> : this.props.children;
  }
}

export default function WorldStage({ progress, interaction, activeProject, activeSkill, reducedMotion }) {
  if (reducedMotion) return <StageFallback />;

  return (
    <StageErrorBoundary>
      <div aria-hidden="true" className="world-stage">
        <Canvas
          camera={{ position: [0, 0, 9.4], fov: 36 }}
          dpr={[1, 2]}
          fallback={<StageFallback />}
          gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
          onCreated={({ gl }) => {
            gl.setClearColor('#ece9e1', 0);
            gl.toneMapping = THREE.ACESFilmicToneMapping;
            gl.toneMappingExposure = 1.12;
          }}
        >
          <Scene
            activeProject={activeProject}
            activeSkill={activeSkill}
            interaction={interaction}
            progress={progress}
          />
        </Canvas>
      </div>
    </StageErrorBoundary>
  );
}
