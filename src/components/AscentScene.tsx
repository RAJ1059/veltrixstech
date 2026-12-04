"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import type { MotionValue } from "motion/react";
import { STAGES, easeProgress, pathY, pathZ } from "@/lib/ascent";

const LIME = "#B6FF33";
const CYAN = "#38BDF8";
const PEAK_Z = -84;

/** Procedural valley + peak. Topographic contour lines, relief shading, distance fog. */
const VERT = /* glsl */ `
  varying float vH;
  varying vec3 vWorld;
  float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p){
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
               mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
  }
  float fbm(vec2 p){
    float a = 0.5, s = 0.0;
    for (int i = 0; i < 5; i++) { s += a * noise(p); p = p * 2.03 + vec2(7.1, 3.7); a *= 0.5; }
    return s;
  }
  float height(vec2 xz){
    float ridged = 1.0 - abs(fbm(xz * 0.045) * 2.0 - 1.0);
    float base = fbm(xz * 0.03) * 10.0 + ridged * ridged * 9.0;
    float corridor = smoothstep(4.0, 26.0, abs(xz.x));
    return base * corridor;
  }
  void main(){
    vec4 w = modelMatrix * vec4(position, 1.0);
    float h = height(w.xz);
    w.y += h;
    vH = h;
    vWorld = w.xyz;
    gl_Position = projectionMatrix * viewMatrix * w;
  }
`;

const FRAG = /* glsl */ `
  uniform vec3 uCam;
  varying float vH;
  varying vec3 vWorld;
  const vec3 LIME = vec3(0.714, 1.0, 0.2);
  const vec3 CYAN = vec3(0.22, 0.74, 0.97);
  const vec3 BG = vec3(0.027, 0.035, 0.055);

  float lines(float s){
    // floor the width: on perfectly flat ground fwidth() is 0 and smoothstep(0,0,x) is undefined (paints the area solid)
    float w = max(fwidth(s), 0.0005);
    float fr = fract(s);
    float d = min(fr, 1.0 - fr);
    return 1.0 - smoothstep(0.0, w * 1.4, d);
  }

  void main(){
    vec3 n = normalize(cross(dFdx(vWorld), dFdy(vWorld)));
    float diff = clamp(dot(n, normalize(vec3(-0.5, 0.8, 0.35))), 0.0, 1.0);

    float minor = lines(vH * 0.8);
    float major = lines(vH * 0.16);
    // no contour lines on perfectly flat ground (otherwise the whole plateau sits on the h=0 line)
    float slope = smoothstep(0.0008, 0.02, fwidth(vH));
    minor *= slope;
    major *= slope;
    vec2 g = vWorld.xz / 6.0;
    float grid = max(lines(g.x), lines(g.y));

    vec3 base = mix(vec3(0.018, 0.026, 0.055), vec3(0.04, 0.09, 0.2), clamp(vH / 18.0, 0.0, 1.0));
    base += diff * vec3(0.02, 0.05, 0.1);
    vec3 lineCol = mix(CYAN, LIME, smoothstep(2.0, 16.0, vH));

    vec3 col = base + lineCol * (minor * 0.75 + major * 1.25) + CYAN * grid * 0.07;
    col += LIME * smoothstep(14.0, 22.0, vH) * 0.3;

    float dist = length(vWorld - uCam);
    float fog = clamp(1.0 - exp(-dist * 0.013), 0.0, 1.0);
    gl_FragColor = vec4(mix(col, BG, fog * 0.92), 1.0);
  }
`;

function Terrain({ small }: { small: boolean }) {
  const mat = useRef<THREE.ShaderMaterial>(null!);
  const geo = useMemo(() => {
    const g = new THREE.PlaneGeometry(170, 230, small ? 110 : 220, small ? 150 : 300);
    g.rotateX(-Math.PI / 2);
    return g;
  }, [small]);
  const uniforms = useMemo(() => ({ uCam: { value: new THREE.Vector3() } }), []);
  useFrame((state) => {
    mat.current.uniforms.uCam.value.copy(state.camera.position);
  });
  return (
    <mesh geometry={geo} position={[0, 0, -45]} frustumCulled={false}>
      <shaderMaterial ref={mat} vertexShader={VERT} fragmentShader={FRAG} uniforms={uniforms} />
    </mesh>
  );
}

/** One glowing gate per stage, sitting exactly on the flight path. */
function Gates() {
  const gates = useMemo(
    () =>
      Array.from({ length: STAGES }, (_, k) => {
        const cp = (k + 0.5) / STAGES;
        return { z: pathZ(cp), y: pathY(cp), color: k % 2 ? CYAN : LIME };
      }),
    []
  );
  return (
    <>
      {gates.map((g, i) => (
        <group key={i} position={[0, g.y, g.z]}>
          <mesh>
            <torusGeometry args={[6, 0.07, 12, 120]} />
            <meshBasicMaterial color={g.color} toneMapped={false} />
          </mesh>
          <mesh>
            <torusGeometry args={[6, 0.5, 8, 120]} />
            <meshBasicMaterial color={g.color} transparent opacity={0.08} depthWrite={false} blending={THREE.AdditiveBlending} />
          </mesh>
          <mesh>
            <torusGeometry args={[4.2, 0.03, 8, 100]} />
            <meshBasicMaterial color={g.color} transparent opacity={0.5} toneMapped={false} />
          </mesh>
        </group>
      ))}
    </>
  );
}

/** Abstract destination: a floating crystal core, orbiting rings and a launch pad (replaces the old mountain). */
function Monument({ still }: { still: boolean }) {
  const core = useRef<THREE.Group>(null!);
  const inner = useRef<THREE.Group>(null!);
  const rings = useRef<THREE.Group[]>([]);
  const shards = useRef<THREE.Group>(null!);
  const ripples = useRef<THREE.Mesh[]>([]);

  const crystal = useMemo(() => new THREE.OctahedronGeometry(2.6, 0), []);
  const crystalEdges = useMemo(() => new THREE.EdgesGeometry(crystal), [crystal]);
  const innerEdges = useMemo(() => new THREE.EdgesGeometry(new THREE.OctahedronGeometry(1.4, 0)), []);
  const shardData = useMemo(
    () =>
      Array.from({ length: 16 }, (_, i) => ({
        a: (i / 16) * Math.PI * 2,
        r: 5.6 + (i % 3) * 1.2,
        y: (((i * 7) % 9) / 9) * 5 - 2.5,
        s: 0.22 + (i % 4) * 0.09,
        c: i % 2 ? CYAN : LIME,
      })),
    []
  );
  const ringDefs = [
    { r: 4.4, tilt: [Math.PI / 2.2, 0, 0.2], speed: 0.35, c: CYAN },
    { r: 5.4, tilt: [Math.PI / 3, 0, -0.5], speed: -0.25, c: LIME },
    { r: 6.4, tilt: [Math.PI / 1.8, 0, 0.9], speed: 0.18, c: CYAN },
  ] as const;

  useFrame((state) => {
    const t = still ? 1 : state.clock.elapsedTime;
    core.current.rotation.y = t * 0.5;
    core.current.position.y = Math.sin(t * 1.2) * 0.35;
    inner.current.rotation.y = -t * 1.1;
    inner.current.rotation.x = t * 0.6;
    rings.current.forEach((g, i) => {
      if (g) g.rotation.y = t * ringDefs[i].speed * 2;
    });
    shards.current.rotation.y = t * 0.25;
    ripples.current.forEach((m, i) => {
      if (!m) return;
      const f = still ? 0.2 + i * 0.3 : (t * 0.35 + i / 3) % 1;
      m.scale.setScalar(1 + f * 7);
      (m.material as THREE.MeshBasicMaterial).opacity = (1 - f) * 0.6;
    });
  });

  return (
    <group position={[0, 19, PEAK_Z]}>
      {/* crystal core */}
      <group ref={core}>
        <mesh geometry={crystal} scale={[1, 1.9, 1]}>
          <meshBasicMaterial color={LIME} transparent opacity={0.1} depthWrite={false} blending={THREE.AdditiveBlending} side={THREE.DoubleSide} />
        </mesh>
        <lineSegments geometry={crystalEdges} scale={[1, 1.9, 1]}>
          <lineBasicMaterial color={LIME} toneMapped={false} />
        </lineSegments>
        <group ref={inner}>
          <lineSegments geometry={innerEdges}>
            <lineBasicMaterial color={CYAN} toneMapped={false} />
          </lineSegments>
        </group>
        <mesh>
          <sphereGeometry args={[0.55, 20, 20]} />
          <meshBasicMaterial color="#F4FFD6" toneMapped={false} />
        </mesh>
        <mesh>
          <sphereGeometry args={[1.8, 20, 20]} />
          <meshBasicMaterial color={LIME} transparent opacity={0.12} depthWrite={false} blending={THREE.AdditiveBlending} />
        </mesh>
      </group>

      {/* orbiting rings, each with a bead so the spin reads */}
      {ringDefs.map((d, i) => (
        <group key={i} rotation={[d.tilt[0], d.tilt[1], d.tilt[2]]}>
          <group
            ref={(el) => {
              if (el) rings.current[i] = el;
            }}
          >
            <mesh>
              <torusGeometry args={[d.r, 0.045, 8, 120]} />
              <meshBasicMaterial color={d.c} toneMapped={false} />
            </mesh>
            <mesh position={[d.r, 0, 0]}>
              <sphereGeometry args={[0.22, 12, 12]} />
              <meshBasicMaterial color={d.c} toneMapped={false} />
            </mesh>
          </group>
        </group>
      ))}

      {/* drifting shards */}
      <group ref={shards}>
        {shardData.map((s, i) => (
          <mesh key={i} position={[Math.cos(s.a) * s.r, s.y, Math.sin(s.a) * s.r]} scale={s.s * 2.2}>
            <octahedronGeometry args={[0.5, 0]} />
            <meshBasicMaterial color={s.c} transparent opacity={0.85} toneMapped={false} />
          </mesh>
        ))}
      </group>

      {/* launch pad on the ground with pulsing ripples */}
      <group position={[0, -18.8, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <mesh>
          <ringGeometry args={[1.6, 1.75, 64]} />
          <meshBasicMaterial color={LIME} toneMapped={false} side={THREE.DoubleSide} />
        </mesh>
        <mesh>
          <ringGeometry args={[2.6, 2.66, 64]} />
          <meshBasicMaterial color={CYAN} toneMapped={false} side={THREE.DoubleSide} />
        </mesh>
        {[0, 1, 2].map((i) => (
          <mesh
            key={i}
            ref={(el) => {
              if (el) ripples.current[i] = el;
            }}
          >
            <ringGeometry args={[0.98, 1, 64]} />
            <meshBasicMaterial color={LIME} transparent opacity={0.5} depthWrite={false} blending={THREE.AdditiveBlending} side={THREE.DoubleSide} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

/** Scroll-driven camera: eased progress, gentle sway, cursor parallax. */
function Rig({ progress, fixed, still, mouse }: { progress: MotionValue<number>; fixed?: number; still: boolean; mouse: React.RefObject<THREE.Vector2> }) {
  const smooth = useRef(fixed ?? 0);
  const look = useMemo(() => new THREE.Vector3(), []);
  useFrame((state, dt) => {
    const p = THREE.MathUtils.clamp(fixed ?? progress.get(), 0, 1);
    const target = easeProgress(p);
    smooth.current = still ? target : THREE.MathUtils.damp(smooth.current, target, 5, dt);
    const cp = smooth.current;
    const t = still ? 0 : state.clock.elapsedTime;
    const m = mouse.current ?? new THREE.Vector2();
    const x = Math.sin(t * 0.3) * 0.7 * (1 - cp) + m.x * 1.4;
    state.camera.position.set(x, pathY(cp) + m.y * 0.5, pathZ(cp));
    look.set(m.x * 3, THREE.MathUtils.lerp(2.5, 19, Math.pow(cp, 1.5)), pathZ(cp) - 22);
    state.camera.lookAt(look);
    state.camera.rotateZ(Math.sin(t * 0.4) * 0.018 - m.x * 0.02);
  });
  return null;
}

export default function AscentScene({ progress, fixed }: { progress: MotionValue<number>; fixed?: number }) {
  const wrap = useRef<HTMLDivElement>(null);
  const mouse = useRef(new THREE.Vector2());
  const [active, setActive] = useState(false);
  // Client-only module (ssr:false), so window is safe in lazy initializers.
  const [still] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [small] = useState(() => window.matchMedia("(max-width: 1023px)").matches);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    // Render only while this panel is on screen.
    const io = new IntersectionObserver(([e]) => setActive(e.isIntersecting));
    io.observe(el);
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      mouse.current.set((e.clientX / window.innerWidth) * 2 - 1, -((e.clientY / window.innerHeight) * 2 - 1));
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <div ref={wrap} className="absolute inset-0">
      <Canvas
        frameloop={active ? (still && fixed !== undefined ? "demand" : "always") : "never"}
        dpr={small ? [1, 1.25] : [1, 1.5]}
        camera={{ position: [0, 2.6, 14], fov: 58, near: 0.1, far: 260 }}
        gl={{ antialias: !small, powerPreference: "high-performance" }}
      >
        <color attach="background" args={["#07090E"]} />
        <Terrain small={small} />
        <Gates />
        <Monument still={still} />
        <Sparkles count={small ? 120 : 320} scale={[70, 28, 150]} position={[0, 12, -40]} size={4} speed={still ? 0 : 0.3} color={LIME} opacity={0.7} />
        <Sparkles count={small ? 60 : 160} scale={[60, 24, 140]} position={[0, 10, -40]} size={3} speed={still ? 0 : 0.2} color={CYAN} opacity={0.7} />
        <Rig progress={progress} fixed={fixed} still={still} mouse={mouse} />
      </Canvas>
    </div>
  );
}
