import { Float, Text } from "@react-three/drei";

/**
 * A stylised laptop built from primitives — keeps the hero scene
 * lightweight (no external .glb download) while still reading
 * clearly as "developer at work".
 */
export default function FloatingLaptop({ position = [0, 0, 0], scale = 1 }) {
  return (
    <Float speed={1.4} rotationIntensity={0.6} floatIntensity={1.2}>
      <group position={position} scale={scale} rotation={[0.15, -0.5, 0]}>
        {/* Base */}
        <mesh position={[0, -0.05, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.6, 0.08, 1.05]} />
          <meshStandardMaterial color="#141826" metalness={0.6} roughness={0.3} />
        </mesh>

        {/* Screen hinge group */}
        <group position={[0, 0.02, -0.5]} rotation={[-1.15, 0, 0]}>
          <mesh position={[0, 0.5, 0]} castShadow>
            <boxGeometry args={[1.6, 1.0, 0.06]} />
            <meshStandardMaterial color="#141826" metalness={0.6} roughness={0.3} />
          </mesh>
          {/* Screen glow */}
          <mesh position={[0, 0.5, 0.035]}>
            <planeGeometry args={[1.42, 0.85]} />
            <meshStandardMaterial
              color="#0B1220"
              emissive="#5B8CFF"
              emissiveIntensity={0.6}
            />
          </mesh>
          <Text
            position={[0, 0.5, 0.04]}
            fontSize={0.14}
            color="#B98CFF"
            anchorX="center"
            anchorY="middle"
          >
            {"</>"}
          </Text>
        </group>
      </group>
    </Float>
  );
}
