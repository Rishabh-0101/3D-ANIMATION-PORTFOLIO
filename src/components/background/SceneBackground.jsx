import { Suspense, useMemo, useRef, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles, Line, MeshDistortMaterial, Text, Html } from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import { useLocation } from "react-router-dom";
import * as THREE from "three";

/* Maps each route to a background "mood" — geometry + palette. The canvas
   itself never unmounts between routes, so the animation never stops; only
   the variant prop changes, and each scene cross-fades via its own opacity. */
const ROUTE_VARIANTS = {
  "/": "techverse",
  "/about": "orbit",
  "/academics": "bars",
  "/achievements": "stars",
  "/certificates": "hex",
  "/gallery": "frames",
  "/diary": "pages",
  "/resume": "sheets",
  "/contact": "network",
  "/terminal": "stream",
};

function variantForPath(pathname) {
  return ROUTE_VARIANTS[pathname] || "chip";
}

/* ---------- shared building blocks ---------- */
function OrbitRing({ radius, speed, tilt, color, count = 6 }) {
  const ref = useRef();
  useFrame((state) => {
    if (ref.current) ref.current.rotation.z = state.clock.getElapsedTime() * speed;
  });
  const nodes = useMemo(
    () => Array.from({ length: count }).map((_, i) => {
      const a = (i / count) * Math.PI * 2;
      return [Math.cos(a) * radius, Math.sin(a) * radius, 0];
    }),
    [count, radius]
  );
  const points = useMemo(() => {
    const pts = [];
    for (let i = 0; i <= 64; i++) {
      const a = (i / 64) * Math.PI * 2;
      pts.push(new THREE.Vector3(Math.cos(a) * radius, Math.sin(a) * radius, 0));
    }
    return pts;
  }, [radius]);
  return (
    <group ref={ref} rotation={[tilt, 0.4, 0]}>
      <Line points={points} color={color} transparent opacity={0.3} lineWidth={1} />
      {nodes.map((pos, i) => (
        <mesh key={i} position={pos}>
          <sphereGeometry args={[0.05, 10, 10]} />
          <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.1} />
        </mesh>
      ))}
    </group>
  );
}

/* ---------- HOME: central levitating chip ---------- */
function ChipScene() {
  const group = useRef();
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (group.current) {
      group.current.rotation.y = t * 0.22;
      group.current.rotation.x = Math.sin(t * 0.3) * 0.08;
    }
  });
  return (
    <group>
      <Float speed={1.3} rotationIntensity={0.3} floatIntensity={0.8}>
        <group ref={group}>
          <mesh>
            <boxGeometry args={[1.5, 0.2, 1.5]} />
            <meshStandardMaterial color="#0f151f" metalness={0.6} roughness={0.25} emissive="#0d3a40" emissiveIntensity={0.35} />
          </mesh>
          <mesh position={[0, 0.15, 0]}>
            <boxGeometry args={[0.85, 0.06, 0.85]} />
            <MeshDistortMaterial color="#4fd9e8" emissive="#4fd9e8" emissiveIntensity={1.4} distort={0.15} speed={2} roughness={0.1} />
          </mesh>
        </group>
      </Float>
      <OrbitRing radius={2.2} speed={0.32} tilt={0.6} color="#4fd9e8" count={7} />
      <OrbitRing radius={2.9} speed={-0.2} tilt={-0.35} color="#ffb347" count={5} />
    </group>
  );
}

/* ---------- ABOUT: slow orbiting identity rings ---------- */
function OrbitScene() {
  return (
    <group>
      <Float speed={1} floatIntensity={0.6}>
        <mesh>
          <sphereGeometry args={[0.7, 32, 32]} />
          <MeshDistortMaterial color="#4fd9e8" emissive="#1c5c63" emissiveIntensity={0.6} distort={0.35} speed={1.4} roughness={0.2} />
        </mesh>
      </Float>
      <OrbitRing radius={1.8} speed={0.25} tilt={0.9} color="#ffb347" count={4} />
      <OrbitRing radius={2.6} speed={-0.18} tilt={0.2} color="#b6ff6a" count={6} />
      <OrbitRing radius={3.3} speed={0.12} tilt={-0.7} color="#4fd9e8" count={8} />
    </group>
  );
}

/* ---------- ACADEMICS: pulsing bar-chart grid ---------- */
function BarsScene() {
  const group = useRef();
  const bars = useMemo(() => Array.from({ length: 24 }).map((_, i) => ({
    x: (i % 6) * 0.9 - 2.25,
    z: Math.floor(i / 6) * 0.9 - 1.35,
    h: 0.6 + Math.random() * 1.6,
    phase: Math.random() * Math.PI * 2,
  })), []);
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (group.current) group.current.rotation.y = t * 0.08;
    group.current?.children.forEach((mesh, i) => {
      const b = bars[i];
      if (!b) return;
      const s = 0.6 + Math.sin(t * 0.8 + b.phase) * 0.35;
      mesh.scale.y = Math.max(0.2, s * b.h);
      mesh.position.y = mesh.scale.y / 2 - 1;
    });
  });
  return (
    <group ref={group} rotation={[0.35, 0, 0]}>
      {bars.map((b, i) => (
        <mesh key={i} position={[b.x, 0, b.z]}>
          <boxGeometry args={[0.32, 1, 0.32]} />
          <meshStandardMaterial color={i % 3 === 0 ? "#4fd9e8" : i % 3 === 1 ? "#ffb347" : "#b6ff6a"} emissive="#0d2b30" emissiveIntensity={0.5} />
        </mesh>
      ))}
    </group>
  );
}

/* ---------- ACHIEVEMENTS: rotating star / medal field ---------- */
function StarsScene() {
  const group = useRef();
  useFrame((state) => {
    if (group.current) group.current.rotation.y = state.clock.getElapsedTime() * 0.1;
  });
  const medals = useMemo(() => Array.from({ length: 10 }).map((_, i) => {
    const a = (i / 10) * Math.PI * 2;
    const r = 2.1 + (i % 3) * 0.5;
    return [Math.cos(a) * r, Math.sin(i * 1.7) * 1.1, Math.sin(a) * r];
  }), []);
  return (
    <group ref={group}>
      {medals.map((pos, i) => (
        <Float key={i} speed={1.2 + (i % 3) * 0.3} floatIntensity={1.1} rotationIntensity={0.8}>
          <mesh position={pos}>
            <torusGeometry args={[0.26, 0.09, 12, 24]} />
            <meshStandardMaterial color="#ffb347" emissive="#ffb347" emissiveIntensity={0.9} metalness={0.7} roughness={0.25} />
          </mesh>
        </Float>
      ))}
      <Sparkles count={70} scale={7} size={2} speed={0.3} color="#ffb347" opacity={0.5} />
    </group>
  );
}

/* ---------- CERTIFICATES: floating hex badge plates ---------- */
function HexScene() {
  const group = useRef();
  useFrame((state) => {
    if (group.current) group.current.rotation.y = state.clock.getElapsedTime() * 0.09;
  });
  const hexes = useMemo(() => Array.from({ length: 8 }).map((_, i) => {
    const a = (i / 8) * Math.PI * 2;
    return [Math.cos(a) * 2.4, Math.sin(a * 1.3) * 0.8, Math.sin(a) * 2.4];
  }), []);
  return (
    <group ref={group}>
      {hexes.map((pos, i) => (
        <Float key={i} speed={1} rotationIntensity={0.5} floatIntensity={0.7}>
          <mesh position={pos} rotation={[0.3, 0, 0]}>
            <cylinderGeometry args={[0.4, 0.4, 0.06, 6]} />
            <meshStandardMaterial color="#4fd9e8" emissive="#1c5c63" emissiveIntensity={0.7} metalness={0.5} roughness={0.3} />
          </mesh>
        </Float>
      ))}
    </group>
  );
}

/* ---------- GALLERY: drifting photo-frame planes ---------- */
function FramesScene() {
  const group = useRef();
  useFrame((state) => {
    if (group.current) group.current.rotation.y = state.clock.getElapsedTime() * 0.06;
  });
  const frames = useMemo(() => Array.from({ length: 9 }).map((_, i) => ({
    pos: [(i % 3 - 1) * 1.7, Math.floor(i / 3) * 1.3 - 1.3, (Math.random() - 0.5) * 1.5],
    r: (Math.random() - 0.5) * 0.4,
  })), []);
  return (
    <group ref={group}>
      {frames.map((f, i) => (
        <Float key={i} speed={0.8} floatIntensity={0.5}>
          <mesh position={f.pos} rotation={[0, f.r, 0]}>
            <planeGeometry args={[0.85, 0.6]} />
            <meshStandardMaterial color="#141b27" emissive="#4fd9e8" emissiveIntensity={0.15} side={THREE.DoubleSide} />
          </mesh>
        </Float>
      ))}
    </group>
  );
}

/* ---------- DIARY: drifting paper / ink particles ---------- */
function PagesScene() {
  const group = useRef();
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (group.current) group.current.rotation.y = t * 0.05;
  });
  const sheets = useMemo(() => Array.from({ length: 6 }).map((_, i) => [
    (Math.random() - 0.5) * 3.5, (Math.random() - 0.5) * 2.2, (Math.random() - 0.5) * 2,
  ]), []);
  return (
    <group ref={group}>
      {sheets.map((pos, i) => (
        <Float key={i} speed={0.7} rotationIntensity={0.6} floatIntensity={0.9}>
          <mesh position={pos} rotation={[0.2, 0.3, 0]}>
            <planeGeometry args={[0.7, 0.95]} />
            <meshStandardMaterial color="#e8f1f4" emissive="#ffb347" emissiveIntensity={0.08} side={THREE.DoubleSide} transparent opacity={0.12} />
          </mesh>
        </Float>
      ))}
      <Sparkles count={50} scale={6} size={1.6} speed={0.25} color="#b6ff6a" opacity={0.4} />
    </group>
  );
}

/* ---------- RESUME: stacking document sheets ---------- */
function SheetsScene() {
  const group = useRef();
  useFrame((state) => {
    if (group.current) group.current.rotation.y = Math.sin(state.clock.getElapsedTime() * 0.15) * 0.3;
  });
  return (
    <group ref={group}>
      {Array.from({ length: 5 }).map((_, i) => (
        <mesh key={i} position={[0, i * 0.09 - 0.2, 0]} rotation={[-0.4, 0, (i - 2) * 0.02]}>
          <planeGeometry args={[1.4, 1.9]} />
          <meshStandardMaterial color="#141b27" emissive="#4fd9e8" emissiveIntensity={0.12} side={THREE.DoubleSide} />
        </mesh>
      ))}
    </group>
  );
}

/* ---------- CONTACT: network graph nodes ---------- */
function NetworkScene() {
  const group = useRef();
  const nodes = useMemo(() => Array.from({ length: 12 }).map(() => new THREE.Vector3(
    (Math.random() - 0.5) * 4.5, (Math.random() - 0.5) * 2.8, (Math.random() - 0.5) * 2.5
  )), []);
  useFrame((state) => {
    if (group.current) group.current.rotation.y = state.clock.getElapsedTime() * 0.07;
  });
  return (
    <group ref={group}>
      {nodes.map((pos, i) => (
        <mesh key={i} position={pos}>
          <sphereGeometry args={[0.06, 10, 10]} />
          <meshStandardMaterial color="#4fd9e8" emissive="#4fd9e8" emissiveIntensity={1.2} />
        </mesh>
      ))}
      {nodes.slice(0, -1).map((pos, i) => (
        <Line key={i} points={[pos, nodes[i + 1]]} color="#2b8b96" transparent opacity={0.35} lineWidth={1} />
      ))}
    </group>
  );
}

/* ---------- TERMINAL: vertical data-stream bars ---------- */
function StreamScene() {
  const group = useRef();
  const cols = useMemo(() => Array.from({ length: 14 }).map((_, i) => ({
    x: (i - 6.5) * 0.45, speed: 0.4 + Math.random() * 0.6, offset: Math.random() * 10,
  })), []);
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    group.current?.children.forEach((mesh, i) => {
      const c = cols[i];
      if (!c) return;
      mesh.position.y = (((t * c.speed + c.offset) % 4) - 2);
    });
  });
  return (
    <group ref={group}>
      {cols.map((c, i) => (
        <mesh key={i} position={[c.x, 0, 0]}>
          <boxGeometry args={[0.05, 0.7, 0.05]} />
          <meshStandardMaterial color="#b6ff6a" emissive="#b6ff6a" emissiveIntensity={1.4} />
        </mesh>
      ))}
    </group>
  );
}

/* ---------- HOME: futuristic CSE/AI/dev "tech universe" ---------- */
const TECH_LABELS = [
  "React", "JS", "Python", "C++", "Java", "Node", "Linux", "GitHub", "Docker",
  "K8s", "SQL", "Cloud", "Shield", "Git", "API", "ML",
];

function HoloLaptop() {
  const group = useRef();
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (group.current) group.current.rotation.y = t * 0.18;
  });
  const codeLines = useMemo(() => Array.from({ length: 7 }).map((_, i) => ({
    y: 0.42 - i * 0.11, w: 0.4 + Math.random() * 0.55,
  })), []);
  return (
    <Float speed={1.1} rotationIntensity={0.2} floatIntensity={0.6}>
      <group ref={group}>
        {/* base */}
        <mesh position={[0, -0.55, 0]} rotation={[-0.15, 0, 0]}>
          <boxGeometry args={[1.7, 0.06, 1.1]} />
          <meshStandardMaterial color="#0f151f" metalness={0.7} roughness={0.25} emissive="#0d3a40" emissiveIntensity={0.3} />
        </mesh>
        {/* screen */}
        <mesh position={[0, 0.05, -0.5]} rotation={[-1.65, 0, 0]}>
          <boxGeometry args={[1.7, 1.05, 0.04]} />
          <meshStandardMaterial color="#0a0e14" metalness={0.5} roughness={0.3} />
        </mesh>
        <mesh position={[0, 0.06, -0.478]} rotation={[-1.65, 0, 0]}>
          <planeGeometry args={[1.5, 0.88]} />
          <meshStandardMaterial color="#04191c" emissive="#4fd9e8" emissiveIntensity={0.25} />
        </mesh>
        {codeLines.map((c, i) => (
          <mesh key={i} position={[-0.55 + c.w / 2, c.y, -0.46]} rotation={[-1.65, 0, 0]}>
            <planeGeometry args={[c.w, 0.045]} />
            <meshStandardMaterial color={i % 3 === 0 ? "#4fd9e8" : i % 3 === 1 ? "#ffb347" : "#b6ff6a"} emissive={i % 3 === 0 ? "#4fd9e8" : i % 3 === 1 ? "#ffb347" : "#b6ff6a"} emissiveIntensity={1.4} transparent opacity={0.85} />
          </mesh>
        ))}
      </group>
    </Float>
  );
}

function NeuralBrain() {
  const group = useRef();
  const nodes = useMemo(() => Array.from({ length: 16 }).map(() => {
    const v = new THREE.Vector3(
      (Math.random() - 0.5) * 1.6,
      (Math.random() - 0.5) * 1.2,
      (Math.random() - 0.5) * 1.2
    );
    return v;
  }), []);
  const edges = useMemo(() => {
    const e = [];
    for (let i = 0; i < nodes.length; i++) {
      const j = (i + 1 + Math.floor(Math.random() * 3)) % nodes.length;
      e.push([nodes[i], nodes[j]]);
    }
    return e;
  }, [nodes]);
  useFrame((state) => {
    if (group.current) group.current.rotation.y = state.clock.getElapsedTime() * 0.15;
  });
  return (
    <group ref={group} position={[-2.6, 0.6, -0.6]}>
      {nodes.map((pos, i) => (
        <mesh key={i} position={pos}>
          <sphereGeometry args={[0.045, 8, 8]} />
          <meshStandardMaterial color="#b28bff" emissive="#b28bff" emissiveIntensity={1.5} />
        </mesh>
      ))}
      {edges.map(([a, b], i) => (
        <Line key={i} points={[a, b]} color="#8a5cf6" transparent opacity={0.35} lineWidth={1} />
      ))}
    </group>
  );
}

function TechBadges() {
  const group = useRef();
  useFrame((state) => {
    if (group.current) group.current.rotation.y = state.clock.getElapsedTime() * 0.06;
  });
  const items = useMemo(() => TECH_LABELS.map((label, i) => {
    const a = (i / TECH_LABELS.length) * Math.PI * 2;
    const r = 3.3 + (i % 3) * 0.4;
    const y = Math.sin(i * 1.9) * 1.3;
    return { label, pos: [Math.cos(a) * r, y, Math.sin(a) * r] };
  }), []);
  return (
    <group ref={group}>
      {items.map((it, i) => (
        <Float key={it.label} speed={0.9 + (i % 3) * 0.2} floatIntensity={0.7} rotationIntensity={0.3}>
          <group position={it.pos}>
            <mesh>
              <cylinderGeometry args={[0.34, 0.34, 0.045, 6]} />
              <meshStandardMaterial color="#141b27" emissive="#4fd9e8" emissiveIntensity={0.4} metalness={0.5} roughness={0.35} />
            </mesh>
            <Text
              position={[0, 0.03, 0]}
              rotation={[-Math.PI / 2, 0, 0]}
              fontSize={0.12}
              color="#e8f1f4"
              anchorX="center"
              anchorY="middle"
            >
              {it.label}
            </Text>
          </group>
        </Float>
      ))}
    </group>
  );
}

function BlockchainCubes() {
  const group = useRef();
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (group.current) group.current.rotation.y = t * 0.1;
    group.current?.children.forEach((mesh, i) => { mesh.rotation.x = t * (0.3 + i * 0.05); mesh.rotation.z = t * 0.2; });
  });
  const cubes = useMemo(() => Array.from({ length: 5 }).map((_, i) => [2.4 + i * 0.42, -1.1 + Math.sin(i) * 0.2, 1.4 - i * 0.1]), []);
  return (
    <group ref={group}>
      {cubes.map((pos, i) => (
        <mesh key={i} position={pos}>
          <boxGeometry args={[0.22, 0.22, 0.22]} />
          <meshStandardMaterial color="#ffb347" emissive="#ffb347" emissiveIntensity={0.7} metalness={0.6} roughness={0.3} wireframe={i % 2 === 0} />
        </mesh>
      ))}
    </group>
  );
}

function BinaryStream() {
  const group = useRef();
  const cols = useMemo(() => Array.from({ length: 8 }).map((_, i) => ({
    x: -4.4 + i * 0.28, speed: 0.5 + Math.random() * 0.5, offset: Math.random() * 6,
    digits: Array.from({ length: 6 }).map(() => (Math.random() > 0.5 ? "1" : "0")),
  })), []);
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    group.current?.children.forEach((col, i) => {
      const c = cols[i];
      if (!c) return;
      col.position.y = 2.6 - ((t * c.speed + c.offset) % 5.2);
    });
  });
  return (
    <group ref={group}>
      {cols.map((c, i) => (
        <group key={i} position={[c.x, 0, -2.6]}>
          {c.digits.map((d, j) => (
            <Text key={j} position={[0, -j * 0.3, 0]} fontSize={0.16} color="#b6ff6a" anchorX="center" anchorY="middle" fillOpacity={1 - j * 0.13}>
              {d}
            </Text>
          ))}
        </group>
      ))}
    </group>
  );
}

function DigitalGrid() {
  const group = useRef();
  const points = useMemo(() => {
    const lines = [];
    for (let i = -6; i <= 6; i++) {
      lines.push([new THREE.Vector3(i * 0.8, -1.9, -6), new THREE.Vector3(i * 0.8, -1.9, 3)]);
      lines.push([new THREE.Vector3(-4.8, -1.9, i * 0.8 - 1.5), new THREE.Vector3(4.8, -1.9, i * 0.8 - 1.5)]);
    }
    return lines;
  }, []);
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    group.current?.children.forEach((line, i) => {
      const mat = line.material;
      if (mat) mat.opacity = 0.16 + Math.abs(Math.sin(t * 0.6 + i * 0.35)) * 0.24;
    });
  });
  return (
    <group ref={group}>
      {points.map((pts, i) => (
        <Line key={i} points={pts} color="#1c5c63" transparent opacity={0.28} lineWidth={1} />
      ))}
    </group>
  );
}

/* ---------- HOME: glowing sitting-engineer silhouette (stylised, not photoreal) ---------- */
function EngineerSilhouette() {
  const group = useRef();
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (group.current) group.current.rotation.y = -0.35 + Math.sin(t * 0.12) * 0.06;
  });
  const rim = { color: "#4fd9e8", emissive: "#4fd9e8", emissiveIntensity: 1.1, transparent: true, opacity: 0.55, wireframe: true };
  return (
    <group ref={group} position={[0, -1.1, -1.6]}>
      {/* chair */}
      <mesh position={[0, -0.05, -0.35]}>
        <boxGeometry args={[0.7, 0.06, 0.65]} />
        <meshStandardMaterial {...rim} />
      </mesh>
      <mesh position={[0, 0.55, -0.65]}>
        <boxGeometry args={[0.62, 1.1, 0.06]} />
        <meshStandardMaterial {...rim} />
      </mesh>
      {/* torso (hoodie silhouette) */}
      <mesh position={[0, 0.55, 0]}>
        <capsuleGeometry args={[0.26, 0.55, 6, 12]} />
        <meshStandardMaterial color="#0a0e14" emissive="#4fd9e8" emissiveIntensity={0.18} roughness={0.4} transparent opacity={0.9} />
      </mesh>
      {/* head */}
      <mesh position={[0, 1.12, 0.02]}>
        <sphereGeometry args={[0.17, 20, 20]} />
        <meshStandardMaterial color="#0a0e14" emissive="#b28bff" emissiveIntensity={0.3} roughness={0.4} />
      </mesh>
      {/* arms toward a floating keyboard */}
      <mesh position={[-0.2, 0.35, 0.32]} rotation={[0.7, 0, 0.15]}>
        <capsuleGeometry args={[0.06, 0.4, 4, 8]} />
        <meshStandardMaterial color="#0a0e14" emissive="#4fd9e8" emissiveIntensity={0.15} />
      </mesh>
      <mesh position={[0.2, 0.35, 0.32]} rotation={[0.7, 0, -0.15]}>
        <capsuleGeometry args={[0.06, 0.4, 4, 8]} />
        <meshStandardMaterial color="#0a0e14" emissive="#4fd9e8" emissiveIntensity={0.15} />
      </mesh>
      {/* keyboard glow plane */}
      <mesh position={[0, 0.18, 0.55]} rotation={[-1.4, 0, 0]}>
        <planeGeometry args={[0.55, 0.22]} />
        <meshStandardMaterial color="#04191c" emissive="#4fd9e8" emissiveIntensity={0.6} side={THREE.DoubleSide} />
      </mesh>
      {/* rim-light outline halo */}
      <pointLight position={[0, 0.9, 0.6]} intensity={6} color="#4fd9e8" distance={3} />
      <pointLight position={[-0.6, 0.6, -0.4]} intensity={4} color="#b28bff" distance={3} />
    </group>
  );
}

/* ---------- HOME: distant neon city skyline ---------- */
function CitySkyline() {
  const buildings = useMemo(() => Array.from({ length: 22 }).map((_, i) => {
    const x = (i - 10.5) * 0.62 + (Math.random() - 0.5) * 0.2;
    const h = 0.8 + Math.random() * 2.6;
    const c = i % 3 === 0 ? "#4fd9e8" : i % 3 === 1 ? "#b28bff" : "#2b3a55";
    return { x, h, c };
  }), []);
  return (
    <group position={[0, -2.1, -9]}>
      {buildings.map((b, i) => (
        <mesh key={i} position={[b.x, b.h / 2, (i % 2) * -0.6]}>
          <boxGeometry args={[0.4, b.h, 0.4]} />
          <meshStandardMaterial color="#05070b" emissive={b.c} emissiveIntensity={0.35} transparent opacity={0.75} />
        </mesh>
      ))}
    </group>
  );
}

/* ---------- HOME: glassmorphism portfolio stat cards, cycling in and out ---------- */
const PORTFOLIO_CARDS = [
  "Projects", "Hackathons", "Achievements", "Certificates", "Resume",
  "GitHub Stats", "LeetCode Stats", "Codeforces Rating", "CGPA", "SGPA",
  "Skills", "Experience", "Research", "Blogs",
];

function FloatingCard({ label, position }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const showDelay = Math.random() * 4000;
    const showTimer = setTimeout(() => setVisible(true), showDelay);
    return () => clearTimeout(showTimer);
  }, []);

  useEffect(() => {
    if (!visible) return;
    const hideTimer = setTimeout(() => setVisible(false), 3200 + Math.random() * 1600);
    return () => clearTimeout(hideTimer);
  }, [visible]);

  useEffect(() => {
    if (visible) return;
    const rescheduleTimer = setTimeout(() => setVisible(true), 2500 + Math.random() * 3500);
    return () => clearTimeout(rescheduleTimer);
  }, [visible]);

  return (
    <Html position={position} center distanceFactor={8} zIndexRange={[1, 0]} style={{ pointerEvents: "none" }}>
      <div
        style={{
          opacity: visible ? 1 : 0,
          transform: `translateY(${visible ? 0 : 8}px) scale(${visible ? 1 : 0.92})`,
          transition: "opacity 0.6s ease, transform 0.6s ease",
          padding: "0.5rem 0.9rem",
          borderRadius: 10,
          background: "rgba(255,255,255,0.06)",
          border: "1px solid rgba(79,217,232,0.4)",
          backdropFilter: "blur(10px)",
          boxShadow: "0 8px 26px -10px rgba(79,217,232,0.5)",
          color: "#eafcff",
          fontFamily: "var(--font-mono, monospace)",
          fontSize: "0.7rem",
          letterSpacing: "0.03em",
          whiteSpace: "nowrap",
        }}
      >
        {label}
      </div>
    </Html>
  );
}

function FloatingCards() {
  const positions = useMemo(() => PORTFOLIO_CARDS.map((label, i) => {
    const a = (i / PORTFOLIO_CARDS.length) * Math.PI * 2;
    const r = 4.4 + (i % 2) * 0.6;
    return { label, pos: [Math.cos(a) * r, Math.sin(i * 2.1) * 1.6 + 0.4, Math.sin(a) * r] };
  }), []);
  return (
    <group>
      {positions.map((p) => (
        <FloatingCard key={p.label} label={p.label} position={p.pos} />
      ))}
    </group>
  );
}

function TechverseScene() {
  return (
    <group>
      <CitySkyline />
      <EngineerSilhouette />
      <HoloLaptop />
      <NeuralBrain />
      <TechBadges />
      <BlockchainCubes />
      <BinaryStream />
      <DigitalGrid />
      <FloatingCards />
      <Sparkles count={140} scale={11} size={2.2} speed={0.3} color="#4fd9e8" opacity={0.55} />
    </group>
  );
}

const SCENES = {
  chip: ChipScene,
  techverse: TechverseScene,
  orbit: OrbitScene,
  bars: BarsScene,
  stars: StarsScene,
  hex: HexScene,
  frames: FramesScene,
  pages: PagesScene,
  sheets: SheetsScene,
  network: NetworkScene,
  stream: StreamScene,
};

function SceneSwitch({ variant }) {
  const Comp = SCENES[variant] || ChipScene;
  return <Comp />;
}

function Rig({ variant }) {
  useFrame((state) => {
    // gentle camera drift keeps every scene feeling alive even at rest
    const t = state.clock.getElapsedTime();
    state.camera.position.x = Math.sin(t * 0.05) * 0.6;
    state.camera.position.y = 1.1 + Math.cos(t * 0.04) * 0.25;
    state.camera.lookAt(0, 0, 0);
  });
  return <SceneSwitch variant={variant} />;
}

export default function SceneBackground() {
  const location = useLocation();
  const variant = variantForPath(location.pathname);

  return (
    <div className="scene-bg-layer" aria-hidden="true">
      <Canvas
        dpr={[1, 1.6]}
        camera={{ position: [0, 1.1, 6.5], fov: 45 }}
        style={{ width: "100%", height: "100%" }}
      >
        <color attach="background" args={["#0a0e14"]} />
        <fog attach="fog" args={["#0a0e14", 7, 15]} />
        <ambientLight intensity={0.5} />
        <pointLight position={[4, 4, 4]} intensity={35} color="#4fd9e8" />
        <pointLight position={[-4, -2, -3]} intensity={18} color="#ffb347" />
        <Suspense fallback={null}>
          <Rig variant={variant} />
          <EffectComposer multisampling={0} disableNormalPass>
            <Bloom intensity={0.55} luminanceThreshold={0.22} luminanceSmoothing={0.35} mipmapBlur radius={0.6} />
          </EffectComposer>
        </Suspense>
      </Canvas>
    </div>
  );
}
