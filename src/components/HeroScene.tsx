"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, RoundedBox, Sparkles } from "@react-three/drei";

const LIME = "#B6FF33";
const CYAN = "#38BDF8";
const BLUE = "#2563EB";

type MouseRef = React.RefObject<THREE.Vector2>;

/** Emissive material that ignores tone mapping so it reads as a light source. */
function Glow({ color, i = 2 }: { color: string; i?: number }) {
  return <meshStandardMaterial color={color} emissive={color} emissiveIntensity={i} toneMapped={false} />;
}

/** Soft additive halo (fake bloom) around a light source. */
function Halo({ color, r, o = 0.12 }: { color: string; r: number; o?: number }) {
  return (
    <mesh>
      <sphereGeometry args={[r, 20, 20]} />
      <meshBasicMaterial color={color} transparent opacity={o} depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} />
    </mesh>
  );
}

function Eye({ x, blink }: { x: number; blink: React.RefObject<number> }) {
  const g = useRef<THREE.Group>(null!);
  useFrame(() => {
    g.current.scale.y = blink.current ?? 1;
  });
  return (
    <group ref={g} position={[x, 0, 0]}>
      <RoundedBox args={[0.44, 0.24, 0.05]} radius={0.1} smoothness={4}>
        <Glow color={LIME} i={1.7} />
      </RoundedBox>
      <mesh position={[0, 0, 0.02]} scale={[1, 0.55, 0.3]}>
        <Halo color={LIME} r={0.5} o={0.1} />
      </mesh>
    </group>
  );
}

function Robot({ still, mouse }: { still: boolean; mouse: MouseRef }) {
  const root = useRef<THREE.Group>(null!);
  const head = useRef<THREE.Group>(null!);
  const eyes = useRef<THREE.Group>(null!);
  const bars = useRef<(THREE.Mesh | null)[]>([]);
  const tip = useRef<THREE.Mesh>(null!);
  const scan = useRef<THREE.Mesh>(null!);
  const ring1 = useRef<THREE.Mesh>(null!);
  const ring2 = useRef<THREE.Mesh>(null!);
  const cubes = useRef<THREE.Group>(null!);
  const reactor = useRef<THREE.Mesh>(null!);
  const blink = useRef(1);

  useFrame((state, dt) => {
    const t = still ? 1.2 : state.clock.elapsedTime;
    const m = mouse.current ?? new THREE.Vector2();
    if (!still) {
      // body floats; head + eyes follow the cursor
      root.current.position.y = Math.sin(t * 1.1) * 0.1;
      root.current.rotation.y = THREE.MathUtils.damp(root.current.rotation.y, m.x * 0.25, 3, dt);
      head.current.rotation.y = THREE.MathUtils.damp(head.current.rotation.y, m.x * 0.5, 4, dt);
      head.current.rotation.x = THREE.MathUtils.damp(head.current.rotation.x, -m.y * 0.3, 4, dt);
      eyes.current.position.x = THREE.MathUtils.damp(eyes.current.position.x, m.x * 0.1, 8, dt);
      eyes.current.position.y = THREE.MathUtils.damp(eyes.current.position.y, 0.15 + m.y * 0.05, 8, dt);
      cubes.current.rotation.y = t * 0.35;
      ring1.current.rotation.z = t * 0.4;
      ring2.current.rotation.y = -t * 0.3;
    }
    // blink every ~4.2s
    const ph = t % 4.2;
    blink.current = ph < 0.16 ? 0.08 + Math.abs(ph - 0.08) * 11 : 1;
    // voice equalizer
    bars.current.forEach((b, i) => {
      if (b) b.scale.y = 0.25 + Math.abs(Math.sin(t * 6 + i * 0.95)) * (still ? 0.4 : 1.1);
    });
    // antenna pulse, scan ring sweep, reactor pulse
    const pulse = 0.6 + Math.abs(Math.sin(t * 2.4)) * 0.8;
    tip.current.scale.setScalar(pulse);
    scan.current.position.y = Math.sin(t * 1.3) * 1.1 + 0.2;
    reactor.current.rotation.z = t * 1.2;
  });

  const metal = { color: "#1b2233", metalness: 0.88, roughness: 0.28, envMapIntensity: 1.3 } as const;
  const plate = { color: "#2b3550", metalness: 0.9, roughness: 0.22, envMapIntensity: 1.4 } as const;

  return (
    <group ref={root} position={[0, -0.1, 0]}>
      {/* ---------- head ---------- */}
      <group ref={head} position={[0, 0.9, 0]} scale={1.22}>
        <RoundedBox args={[2.0, 1.7, 1.7]} radius={0.38} smoothness={6}>
          <meshStandardMaterial {...metal} />
        </RoundedBox>
        {/* brow plate */}
        <RoundedBox args={[1.5, 0.14, 0.2]} radius={0.05} smoothness={3} position={[0, 0.7, 0.8]}>
          <meshStandardMaterial {...plate} />
        </RoundedBox>
        <mesh position={[0, 0.7, 0.915]}>
          <boxGeometry args={[0.9, 0.025, 0.02]} />
          <Glow color={CYAN} i={2.5} />
        </mesh>
        {/* visor */}
        <RoundedBox args={[1.72, 0.9, 0.16]} radius={0.28} smoothness={6} position={[0, 0.15, 0.82]}>
          <meshStandardMaterial color="#03050a" metalness={1} roughness={0.05} envMapIntensity={1.6} />
        </RoundedBox>
        <group ref={eyes} position={[0, 0.15, 0.93]}>
          <Eye x={-0.42} blink={blink} />
          <Eye x={0.42} blink={blink} />
        </group>
        {/* mouth equalizer */}
        <group position={[0, -0.52, 0.87]}>
          {Array.from({ length: 7 }).map((_, i) => (
            <mesh key={i} position={[(i - 3) * 0.13, 0, 0]} ref={(el) => { bars.current[i] = el; }}>
              <boxGeometry args={[0.07, 0.12, 0.03]} />
              <Glow color={i % 2 ? CYAN : LIME} i={2.6} />
            </mesh>
          ))}
        </group>
        {/* ear pods */}
        {[-1, 1].map((s) => (
          <group key={s} position={[s * 1.1, 0, 0]}>
            <mesh rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.36, 0.36, 0.28, 40]} />
              <meshStandardMaterial {...plate} />
            </mesh>
            <mesh position={[s * 0.15, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
              <torusGeometry args={[0.22, 0.035, 16, 48]} />
              <Glow color={LIME} i={3} />
            </mesh>
          </group>
        ))}
        {/* antenna */}
        <mesh position={[0, 1.15, 0]}>
          <cylinderGeometry args={[0.03, 0.045, 0.6, 12]} />
          <meshStandardMaterial {...plate} />
        </mesh>
        <mesh ref={tip} position={[0, 1.5, 0]}>
          <sphereGeometry args={[0.085, 20, 20]} />
          <Glow color={LIME} i={4} />
        </mesh>
        <group position={[0, 1.5, 0]}>
          <Halo color={LIME} r={0.3} o={0.12} />
        </group>
      </group>

      {/* ---------- neck + shoulders ---------- */}
      <mesh position={[0, -0.28, 0]}>
        <cylinderGeometry args={[0.38, 0.46, 0.4, 32]} />
        <meshStandardMaterial {...metal} />
      </mesh>
      <mesh position={[0, -0.2, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.42, 0.02, 12, 64]} />
        <Glow color={CYAN} i={2.5} />
      </mesh>
      <group position={[0, 0.18, 0]}>
      <RoundedBox args={[3.7, 1.0, 1.5]} radius={0.42} smoothness={6} position={[0, -1.2, -0.05]}>
        <meshStandardMaterial {...metal} />
      </RoundedBox>
      <RoundedBox args={[1.4, 0.08, 0.06]} radius={0.03} smoothness={3} position={[0, -0.88, 0.72]}>
        <Glow color={LIME} i={2.6} />
      </RoundedBox>
      {/* arc reactor */}
      <mesh position={[0, -1.3, 0.72]}>
        <circleGeometry args={[0.26, 40]} />
        <Glow color={CYAN} i={3.2} />
      </mesh>
      <mesh ref={reactor} position={[0, -1.3, 0.73]}>
        <torusGeometry args={[0.34, 0.03, 12, 6]} />
        <Glow color={LIME} i={2} />
      </mesh>
      </group>

      {/* ---------- holographic rings + scan beam ---------- */}
      <mesh ref={ring1} position={[0, 0.9, 0]} rotation={[Math.PI / 2.2, 0, 0]}>
        <torusGeometry args={[2.35, 0.014, 12, 160]} />
        <meshBasicMaterial color={CYAN} transparent opacity={0.7} toneMapped={false} />
      </mesh>
      <mesh ref={ring2} position={[0, 0.9, 0]} rotation={[0.35, 0, 0.5]}>
        <torusGeometry args={[2.5, 0.01, 12, 160]} />
        <meshBasicMaterial color={LIME} transparent opacity={0.45} toneMapped={false} />
      </mesh>
      <mesh ref={scan} position={[0, 0.75, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.5, 0.018, 8, 96]} />
        <meshBasicMaterial color={LIME} transparent opacity={0.55} depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} />
      </mesh>

      {/* orbiting data cubes */}
      <group ref={cubes} position={[0, 0.5, 0]}>
        {[0, 1, 2, 3].map((i) => {
          const a = (i / 4) * Math.PI * 2;
          return (
            <RoundedBox
              key={i}
              args={[0.22, 0.22, 0.22]}
              radius={0.05}
              smoothness={3}
              position={[Math.cos(a) * 2.7, Math.sin(i * 1.7) * 0.9, Math.sin(a) * 2.7]}
              rotation={[i, i * 0.7, 0]}
            >
              <meshStandardMaterial color="#10141f" emissive={i % 2 ? CYAN : LIME} emissiveIntensity={0.9} metalness={0.8} roughness={0.25} />
            </RoundedBox>
          );
        })}
      </group>

      {/* base glow rings */}
      <mesh position={[0, -2.15, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.9, 0.02, 12, 120]} />
        <meshBasicMaterial color={CYAN} transparent opacity={0.6} toneMapped={false} />
      </mesh>
      <mesh position={[0, -2.15, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.4, 0.012, 12, 120]} />
        <meshBasicMaterial color={LIME} transparent opacity={0.35} toneMapped={false} />
      </mesh>
    </group>
  );
}

/** Request at most 30 frames per second, only while the scene is visible. */
function RenderSchedule({ active }: { active: boolean }) {
  const invalidate = useThree((state) => state.invalidate);
  useEffect(() => {
    if (!active) return;
    const timer = window.setInterval(() => invalidate(), 1000 / 30);
    return () => window.clearInterval(timer);
  }, [active, invalidate]);
  return null;
}

export default function HeroScene() {
  const wrap = useRef<HTMLDivElement>(null);
  const mouse = useRef(new THREE.Vector2(0.2, 0.05));
  const [active, setActive] = useState(true);
  // Client-only module (ssr:false), so window is safe in lazy initializers.
  const [still] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [small] = useState(() => window.matchMedia("(max-width: 767px)").matches);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    let inView = true;
    const syncActive = () => setActive(inView && !document.hidden);
    const io = new IntersectionObserver(([e]) => {
      inView = e.isIntersecting;
      syncActive();
    });
    document.addEventListener("visibilitychange", syncActive);
    syncActive();
    io.observe(el);
    // The robot watches the cursor anywhere on the page.
    const onMove = (e: PointerEvent) => {
      if (still || small || !inView || document.hidden || e.pointerType === "touch") return;
      const r = el.getBoundingClientRect();
      mouse.current.set(
        THREE.MathUtils.clamp(((e.clientX - r.left) / r.width) * 2 - 1, -1.3, 1.3),
        THREE.MathUtils.clamp(-(((e.clientY - r.top) / r.height) * 2 - 1), -1.3, 1.3)
      );
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", syncActive);
      window.removeEventListener("pointermove", onMove);
    };
  }, [still, small]);

  return (
    <div ref={wrap} className="absolute inset-0">
      <Canvas
        frameloop="demand"
        dpr={1}
        camera={{ position: [0, 0.2, 8.6], fov: 40 }}
        gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
      >
        <RenderSchedule active={active && !still && !small} />
        {/* Procedural studio lighting: no network HDR. */}
        <Environment resolution={128} frames={1}>
          <Lightformer form="rect" intensity={6} color={LIME} position={[-5, 2, 3]} scale={[4, 8, 1]} />
          <Lightformer form="rect" intensity={6} color={CYAN} position={[5, 1, 3]} scale={[4, 8, 1]} />
          <Lightformer form="rect" intensity={5} color="#ffffff" position={[0, 5, 2]} scale={[8, 2, 1]} />
          <Lightformer form="rect" intensity={3} color={BLUE} position={[0, -3, -4]} scale={[10, 3, 1]} />
        </Environment>
        <ambientLight intensity={0.3} />
        <pointLight position={[-3.5, 2.5, 3.5]} intensity={45} color={LIME} />
        <pointLight position={[3.5, 0.5, 3.5]} intensity={45} color={CYAN} />
        <pointLight position={[0, 3, -3.5]} intensity={70} color={BLUE} />
        <Robot still={still || small} mouse={mouse} />
        <Sparkles count={small ? 0 : 30} scale={[9, 6, 4]} size={2.4} speed={still ? 0 : 0.35} color={LIME} opacity={0.7} />
        <Sparkles count={small ? 0 : 20} scale={[8, 5, 4]} size={2} speed={still ? 0 : 0.25} color={CYAN} opacity={0.7} />
      </Canvas>
    </div>
  );
}
