import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { AdaptiveDpr, AdaptiveEvents, PerformanceMonitor } from "@react-three/drei";
import Particles from "./Particles";
import FloatingLaptop from "./FloatingLaptop";
import FloatingMonitor from "./FloatingMonitor";
import FloatingTokens from "./FloatingTokens";
import ParallaxRig from "./ParallaxRig";
import useIsTouchDevice from "../hooks/useIsTouchDevice";
import useReducedMotion from "../hooks/useReducedMotion";

function SceneFallback() {
  return null; // Suspense fallback inside Canvas must be a 3D-safe node; keep empty.
}

export default function HeroCanvas() {
  const isTouch = useIsTouchDevice();
  const reducedMotion = useReducedMotion();

  // Reduced-motion users still get the scene (it communicates who Soumen is)
  // but with far fewer particles and no parallax rig.
  const particleCount = isTouch ? 140 : 420;

  const content = (
    <>
      <ambientLight intensity={0.35} />
      <pointLight position={[4, 4, 4]} intensity={1.1} color="#5B8CFF" />
      <pointLight position={[-4, -2, -2]} intensity={0.8} color="#B98CFF" />
      <pointLight position={[0, -3, 3]} intensity={0.4} color="#4CE0D2" />

      <fog attach="fog" args={["#05070D", 6, 16]} />

      <Particles count={particleCount} />
      <FloatingLaptop position={[-1.6, -0.4, 0]} scale={0.95} />
      {!isTouch && <FloatingMonitor position={[1.9, 0.5, -0.6]} scale={0.85} />}
      <FloatingTokens />
    </>
  );

  return (
    <div className="absolute inset-0" aria-hidden="true">
      <Canvas
        dpr={[1, isTouch ? 1.3 : 2]}
        camera={{ position: [0, 0, 6], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <PerformanceMonitor>
          <AdaptiveDpr pixelated={false} />
          <AdaptiveEvents />
          <Suspense fallback={<SceneFallback />}>
            {reducedMotion ? (
              content
            ) : (
              <ParallaxRig strength={isTouch ? 0 : 0.3}>{content}</ParallaxRig>
            )}
          </Suspense>
        </PerformanceMonitor>
      </Canvas>
    </div>
  );
}
