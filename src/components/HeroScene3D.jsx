import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, Lightformer, Sparkles } from '@react-three/drei';
import { Color, DoubleSide, MathUtils } from 'three';

const gridVertex = `
uniform float uTime;
varying vec2 vUv;
varying float vElevation;

void main() {
  vUv = uv;
  vec3 pos = position;
  float wave = sin(pos.x * 0.45 + uTime * 0.7) * 0.35 + cos(pos.y * 0.45 + uTime * 0.5) * 0.35;
  pos.z += wave;
  vElevation = wave;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
}
`;

const gridFragment = `
uniform float uTime;
varying vec2 vUv;
varying float vElevation;

void main() {
  vec2 grid = abs(fract(vUv * 36.0 - 0.5) - 0.5) / fwidth(vUv * 36.0);
  float line = min(grid.x, grid.y);
  float gridAlpha = 1.0 - min(line, 1.0);

  float dist = length(vUv - 0.5) * 2.0;
  float radialFade = smoothstep(1.05, 0.15, dist);

  vec3 indigo = vec3(0.388, 0.400, 0.945);
  vec3 cyan = vec3(0.133, 0.827, 0.933);
  vec3 color = mix(indigo, cyan, smoothstep(-0.5, 0.5, vElevation));

  float alpha = gridAlpha * radialFade * 0.28;
  gl_FragColor = vec4(color, alpha);
}
`;

function AuroraGrid() {
  const uniforms = useMemo(() => ({ uTime: { value: 0 } }), []);

  useFrame(({ clock }) => {
    uniforms.uTime.value = clock.getElapsedTime();
  });

  return (
    <mesh position={[0, -3.1, -2]} rotation={[-Math.PI / 2.25, 0, 0]}>
      <planeGeometry args={[28, 28, 72, 72]} />
      <shaderMaterial
        vertexShader={gridVertex}
        fragmentShader={gridFragment}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        side={DoubleSide}
      />
    </mesh>
  );
}

function GlassMonolithCluster() {
  const groupRef = useRef();
  const ringARef = useRef();
  const ringBRef = useRef();

  useFrame(({ clock, pointer, camera, size }, delta) => {
    const t = clock.getElapsedTime();
    const scrollProgress = Math.min(window.scrollY / Math.max(size.height, 1), 1.5);

    if (groupRef.current) {
      groupRef.current.rotation.y = MathUtils.damp(
        groupRef.current.rotation.y,
        t * 0.14 + pointer.x * 0.35,
        3.5,
        delta,
      );
      groupRef.current.rotation.x = MathUtils.damp(
        groupRef.current.rotation.x,
        pointer.y * 0.18 - scrollProgress * 0.2,
        3.5,
        delta,
      );
      groupRef.current.position.y = MathUtils.damp(
        groupRef.current.position.y,
        0.15 + scrollProgress * 1.4,
        3.5,
        delta,
      );
    }

    if (ringARef.current) {
      ringARef.current.rotation.z = t * 0.22;
      ringARef.current.rotation.x = Math.PI / 3 + Math.sin(t * 0.3) * 0.08;
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.z = -t * 0.16;
      ringBRef.current.rotation.y = Math.PI / 4 + Math.cos(t * 0.25) * 0.1;
    }

    camera.position.x = MathUtils.damp(camera.position.x, pointer.x * 0.55, 3, delta);
    camera.position.y = MathUtils.damp(camera.position.y, 0.5 + pointer.y * 0.35, 3, delta);
    camera.lookAt(0.6, 0, 0);
  });

  return (
    <group ref={groupRef} position={[2.3, 0.15, -1.2]}>
      {/* Central dark obsidian-glass core */}
      <Float speed={1.6} rotationIntensity={0.45} floatIntensity={0.65}>
        <mesh castShadow>
          <icosahedronGeometry args={[1.42, 1]} />
          <meshPhysicalMaterial
            color={new Color('#0f1428')}
            metalness={0.35}
            roughness={0.12}
            clearcoat={1}
            clearcoatRoughness={0.08}
            iridescence={0.95}
            iridescenceIOR={1.45}
            reflectivity={1}
          />
        </mesh>

        {/* Inner wireframe accent */}
        <mesh scale={1.03}>
          <icosahedronGeometry args={[1.42, 1]} />
          <meshBasicMaterial color="#6366f1" wireframe transparent opacity={0.22} />
        </mesh>
      </Float>

      {/* Satellite prisms */}
      <Float speed={2.2} rotationIntensity={0.8} floatIntensity={0.9}>
        <mesh position={[-2.1, 1.35, -0.6]} rotation={[0.4, 0.7, 0.2]}>
          <octahedronGeometry args={[0.38, 0]} />
          <meshPhysicalMaterial
            color="#111936"
            metalness={0.5}
            roughness={0.1}
            iridescence={1}
            clearcoat={1}
          />
        </mesh>
      </Float>

      <Float speed={1.9} rotationIntensity={0.7} floatIntensity={0.8}>
        <mesh position={[1.95, -1.3, 0.45]} rotation={[0.9, 0.2, 0.5]}>
          <octahedronGeometry args={[0.3, 0]} />
          <meshPhysicalMaterial
            color="#0e2a38"
            metalness={0.45}
            roughness={0.12}
            iridescence={1}
            clearcoat={1}
          />
        </mesh>
      </Float>

      {/* Sleek orbital rings */}
      <mesh ref={ringARef}>
        <torusGeometry args={[2.35, 0.012, 16, 120]} />
        <meshBasicMaterial color="#818cf8" transparent opacity={0.38} />
      </mesh>
      <mesh ref={ringBRef}>
        <torusGeometry args={[2.95, 0.009, 16, 120]} />
        <meshBasicMaterial color="#22d3ee" transparent opacity={0.24} />
      </mesh>
    </group>
  );
}

export default function HeroScene3D({ onReady, onFailure }) {
  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [0, 0.5, 7.2], fov: 44 }}
      gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener('webglcontextlost', () => onFailure?.(), { once: true });
        onReady?.();
      }}
    >
      <fog attach="fog" args={['#06070c', 6, 20]} />
      <ambientLight intensity={0.35} />
      <directionalLight position={[6, 6, 5]} intensity={1.8} color="#818cf8" />
      <directionalLight position={[-6, -4, 4]} intensity={1.4} color="#22d3ee" />
      <pointLight position={[2, 1, 3]} intensity={2.2} color="#a5b4fc" distance={9} />

      <Environment resolution={256}>
        <Lightformer
          form="rect"
          intensity={3}
          color="#6366f1"
          scale={[8, 2, 1]}
          position={[4, 4, 2]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={2.5}
          color="#22d3ee"
          scale={[6, 2, 1]}
          position={[-5, -2, 3]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="ring"
          intensity={1.5}
          color="#ffffff"
          scale={5}
          position={[0, 6, -3]}
          target={[0, 0, 0]}
        />
      </Environment>

      <GlassMonolithCluster />
      <AuroraGrid />
      <Sparkles
        count={90}
        scale={[14, 8, 8]}
        size={1.7}
        speed={0.3}
        opacity={0.45}
        color="#a5b4fc"
      />
    </Canvas>
  );
}
