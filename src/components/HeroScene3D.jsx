import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import { DoubleSide, MathUtils } from "three";

const vertexShader = `
uniform float time;
varying vec2 coord;
varying float altitude;
varying vec3 surface;
void main(){
  coord=uv;
  vec2 p=position.xy;
  float ridge=0.62*sin(p.x*1.18 + 0.58*cos(p.y*1.55) + time);
  float h=1.3*exp(-0.68*pow(p.y-ridge,2.0))*sin(1.12*p.x + p.y*.65 + time*.55)
    + 0.38*cos(1.48*p.y-p.x*.9) + 0.14*sin(p.x*2.9+p.y*1.8);
  altitude=h;
  surface=(modelViewMatrix*vec4(p.x,h,p.y,1.)).xyz;
  gl_Position=projectionMatrix*vec4(surface,1.);
}`;
const fragmentShader = `
varying vec2 coord;
varying float altitude;
varying vec3 surface;
void main(){
  float level = altitude*29.;
  float line = 1.-smoothstep(.06,.06+fwidth(level)*1.05,abs(fract(level+.5)-.5));
  vec3 normal=normalize(cross(dFdx(surface),dFdy(surface)));
  float rim=pow(1.-abs(dot(normal,normalize(-surface))),2.);
  vec3 ink=mix(vec3(.19,.15,.85),vec3(.11,.94,1.),smoothstep(.17,.87,coord.x+.18*altitude));
  vec3 col=ink*(.12+.16*rim+line*(.66+.43*rim));
  float fog=smoothstep(7.,14.,length(surface));
  gl_FragColor=vec4(mix(col,vec3(.027,.031,.051),fog*.6),1.);
}`;
function Terrain() {
  const mesh = useRef();
  const uniforms = useMemo(() => ({ time: { value: 0 } }), []);
  useFrame(({ clock, pointer, camera, size }, dt) => {
    uniforms.time.value = Math.sin(clock.elapsedTime * 0.12) * 0.32;
    mesh.current.rotation.y = MathUtils.damp(
      mesh.current.rotation.y,
      -0.45 + pointer.x * 0.13,
      4,
      dt,
    );
    camera.position.y = MathUtils.damp(
      camera.position.y,
      4.4 + pointer.y * 0.22 + Math.min(window.scrollY / size.height, 1) * 0.5,
      4,
      dt,
    );
    camera.lookAt(0, 0, 0);
    camera.zoom = Math.min(1.08, (size.width / size.height) * 1.08);
    camera.updateProjectionMatrix();
  });
  return (
    <mesh ref={mesh}>
      <planeGeometry args={[5.5, 4, 170, 120]} />
      <shaderMaterial
        {...{ vertexShader, fragmentShader, uniforms }}
        side={DoubleSide}
      />
    </mesh>
  );
}
export default function HeroScene3D({ onFailure, onReady }) {
  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [2, 4.4, 6.6], fov: 43 }}
      gl={{ alpha: true, antialias: true }}
      fallback={null}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener("webglcontextlost", onFailure, {
          once: true,
        });
        onReady();
      }}
    >
      <fog attach="fog" args={["#07080d", 7, 14]} />
      <Environment files={import.meta.env.BASE_URL + "studio.hdr"} />
      <Terrain />
    </Canvas>
  );
}
