
"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment } from "@react-three/drei";
import { Suspense, useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Sun,
  Moon,
  Sunset,
  Menu,
  X,
} from "lucide-react";

function Tower({ selected }: { selected: number }) {
  return (
    <group position={[0, -2.8, 0]}>
      {/* Building base */}
      <mesh position={[0, -0.25, 0]}>
        <boxGeometry args={[5.3, 0.5, 4.2]} />
        <meshStandardMaterial color="#aaa99f" />
      </mesh>

      {/* 24 residential floors */}
      {Array.from({ length: 24 }, (_, i) => i + 1).map((level) => (
        <group key={level} position={[0, level * 0.22, 0]}>
          <mesh>
            <boxGeometry args={[2.65, 0.205, 2.25]} />
            <meshStandardMaterial
              color={selected === level ? "#d7b77b" : "#66736f"}
              emissive={selected === level ? "#b88b43" : "#000000"}
              emissiveIntensity={selected === level ? 0.65 : 0}
              metalness={0.48}
              roughness={0.28}
            />
          </mesh>

          {/* Glass balcony */}
          <mesh position={[0, 0.015, 1.13]}>
            <boxGeometry args={[2.5, 0.15, 0.035]} />
            <meshStandardMaterial
              color={selected === level ? "#fff0c8" : "#a9c1bf"}
              metalness={0.6}
              roughness={0.18}
            />
          </mesh>
        </group>
      ))}

      {/* Rooftop */}
      <mesh position={[0, 5.48, 0]}>
        <boxGeometry args={[2.85, 0.16, 2.45]} />
        <meshStandardMaterial color="#b8a27d" />
      </mesh>

      <mesh position={[0, 5.8, 0]}>
        <boxGeometry args={[0.12, 0.55, 0.12]} />
        <meshStandardMaterial color="#c8b58e" />
      </mesh>

      {/* Side structure */}
      <mesh position={[-2.5, 0.15, 0]}>
        <boxGeometry args={[0.22, 0.5, 3.2]} />
        <meshStandardMaterial color="#8a958c" />
      </mesh>
    </group>
  );
}

export default function Experience() {
  const [floor, setFloor] = useState(18);
  const [mode, setMode] = useState<"day" | "sunset" | "night">("sunset");
  const [menuOpen, setMenuOpen] = useState(false);
  const [showPlan, setShowPlan] = useState(false);

  return (
    <section className={`hero scene-${mode}`} id="top">

      {/* Navigation */}
      <nav className="nav">
        <a className="brand" href="#top">
          AURELIA<span> RESIDENCES</span>
        </a>

        <div className="nav-links">
          <a href="#about">ABOUT</a>
          <a href="#residences">RESIDENCES</a>
          <a href="#contact">CONTACT</a>
        </div>

        <a className="nav-cta" href="#contact">
          BOOK A VIEWING <ArrowUpRight size={15} />
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="mobile-menu">
          <a href="#about" onClick={() => setMenuOpen(false)}>ABOUT</a>
          <a href="#residences" onClick={() => setMenuOpen(false)}>RESIDENCES</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>CONTACT</a>
        </div>
      )}

      {/* Hero content */}
      <div className="hero-copy">
        <p className="eyebrow">
          A NEW ADDRESS. A NEW PERSPECTIVE.
        </p>

        <h1>
          Live above<br />
          <em>the expected.</em>
        </h1>

        <p className="hero-description">
          A collection of considered residences<br />
          crafted for a life well lived.
        </p>

        <a className="text-link" href="#about">
          DISCOVER AURELIA <ArrowDown size={15} />
        </a>
      </div>

      {/* Transparent 3D canvas */}
      <div className="canvas-wrap">
        <Canvas
          camera={{ position: [8, 7, 10], fov: 36 }}
          dpr={[1, 1.6]}
          gl={{ alpha: true }}
        >
          <ambientLight
            intensity={mode === "night" ? 0.55 : 1.1}
          />

          <directionalLight
            position={[5, 10, 5]}
            intensity={mode === "night" ? 1.1 : 2.3}
            color={mode === "sunset" ? "#ffd1a0" : "#ffffff"}
          />

          <Suspense fallback={null}>
            <Tower selected={floor} />
            <Environment preset="city" />
          </Suspense>

          <OrbitControls
            enablePan={false}
            minDistance={8}
            maxDistance={19}
            minPolarAngle={0.55}
            maxPolarAngle={1.45}
          />
        </Canvas>
      </div>

      {/* Floor and lighting controls */}
      <div className="hero-bottom">
        <div className="floor-picker">
          <span className="eyebrow">EXPLORE THE BUILDING</span>

          <div className="floor-controls">
            <button
              onClick={() => setFloor(Math.max(1, floor - 1))}
              aria-label="Previous floor"
            >
              −
            </button>

            <strong>
              LEVEL {String(floor).padStart(2, "0")}
            </strong>

            <button
              onClick={() => setFloor(Math.min(24, floor + 1))}
              aria-label="Next floor"
            >
              +
            </button>
          </div>

          <input
            aria-label="Select floor"
            type="range"
            min="1"
            max="24"
            value={floor}
            onChange={(e) => setFloor(Number(e.target.value))}
          />

          <button
            className="plan-link"
            onClick={() => setShowPlan(!showPlan)}
          >
            {showPlan ? "CLOSE FLOOR PLAN" : "VIEW FLOOR PLAN"}
            <ArrowUpRight size={14} />
          </button>
        </div>

        {/* Lighting controls */}
        <div className="mode-switch">
          <span>SCENE</span>

          <button
            className={mode === "day" ? "active" : ""}
            onClick={() => setMode("day")}
            aria-label="Day lighting"
          >
            <Sun size={16} />
          </button>

          <button
            className={mode === "sunset" ? "active" : ""}
            onClick={() => setMode("sunset")}
            aria-label="Sunset lighting"
          >
            <Sunset size={16} />
          </button>

          <button
            className={mode === "night" ? "active" : ""}
            onClick={() => setMode("night")}
            aria-label="Night lighting"
          >
            <Moon size={16} />
          </button>
        </div>
      </div>

      {/* Floor plan popup */}
      {showPlan && (
        <div className="floor-popover">
          <button
            className="close-pop"
            onClick={() => setShowPlan(false)}
          >
            ×
          </button>

          <span className="eyebrow">
            LEVEL {floor} / TYPICAL FLOOR
          </span>

          <h3>Residences on this level</h3>

          <div className="mini-plan">
            <div>APT 01<br /><b>2 BED</b></div>
            <div>APT 02<br /><b>3 BED</b></div>
            <div>CORE<br /><b>LIFT</b></div>
            <div>APT 03<br /><b>2 BED</b></div>
          </div>

          <p>
            3 residences · 1,180–1,640 sq. ft. · Private balconies
          </p>

          <a href="#contact" className="dark-button">
            ENQUIRE ABOUT THIS FLOOR
          </a>
        </div>
      )}

      <div className="hero-index">
        01 <span>/</span> 04
      </div>
    </section>
  );
}
