import { Suspense, useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  useGLTF,
  OrbitControls,
  Environment,
  ContactShadows,
  Float,
} from "@react-three/drei";
import type { Group } from "three";

function RotarySwitch() {
  const ref = useRef<Group>(null);
  const { scene } = useGLTF("/models/Rotary_Switch.glb");

  // Clone scene so we can manipulate it without affecting the cache
  const clonedScene = useMemo(() => scene.clone(), [scene]);

  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * 0.3;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
      <group ref={ref} scale={2.5} position={[0, -0.3, 0]}>
        <primitive object={clonedScene} />
      </group>
    </Float>
  );
}

function FallbackGradient() {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        background: "radial-gradient(ellipse at center, rgba(78,205,196,0.15) 0%, transparent 70%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          width: 120,
          height: 120,
          borderRadius: "50%",
          border: "2px solid rgba(78,205,196,0.3)",
          animation: "spin 3s linear infinite",
        }}
      />
    </div>
  );
}

export default function HeroModel() {
  const dpr = useMemo(
    () => Math.min(typeof window !== "undefined" ? window.devicePixelRatio : 1, 1.5),
    []
  );

  // Check for WebGL support
  const hasWebGL = useMemo(() => {
    if (typeof window === "undefined") return false;
    try {
      const canvas = document.createElement("canvas");
      return !!(canvas.getContext("webgl2") || canvas.getContext("webgl"));
    } catch {
      return false;
    }
  }, []);

  if (!hasWebGL) {
    return (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <img
          src="/images/products/IMG_4790.webp"
          alt="Sai Switch Rotary Switch"
          style={{ width: 240, height: 240, objectFit: "contain" }}
        />
      </div>
    );
  }

  return (
    <Suspense fallback={<FallbackGradient />}>
      <Canvas
        dpr={dpr}
        camera={{ position: [0, 1, 4], fov: 45 }}
        gl={{
          powerPreference: "high-performance",
          antialias: false,
          alpha: true,
        }}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 5, 5]} intensity={1} color="#ffffff" />
        <directionalLight position={[-3, 2, -2]} intensity={0.5} color="#4ECDC4" />
        <spotLight
          position={[0, 5, 0]}
          intensity={0.8}
          angle={0.6}
          penumbra={1}
          color="#F7DC6F"
        />

        <Suspense fallback={null}>
          <RotarySwitch />
        </Suspense>

        <ContactShadows
          position={[0, -1.5, 0]}
          opacity={0.4}
          scale={8}
          blur={2}
          far={3}
        />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate={false}
          maxPolarAngle={Math.PI / 1.8}
          minPolarAngle={Math.PI / 3}
        />

        <Environment preset="city" />
      </Canvas>
    </Suspense>
  );
}

// Preload the model
useGLTF.preload("/models/Rotary_Switch.glb");
