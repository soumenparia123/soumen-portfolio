import { Float, Text } from "@react-three/drei";

export default function FloatingMonitor({ position = [0, 0, 0], scale = 1 }) {
  return (
    <Float speed={1.1} rotationIntensity={0.4} floatIntensity={1.5}>
      <group position={position} scale={scale}>
        {/* Stand */}
        <mesh position={[0, -0.62, 0]}>
          <cylinderGeometry args={[0.05, 0.16, 0.14, 16]} />
          <meshStandardMaterial color="#1A1F2E" metalness={0.5} roughness={0.4} />
        </mesh>
        <mesh position={[0, -0.42, 0]}>
          <boxGeometry args={[0.05, 0.35, 0.05]} />
          <meshStandardMaterial color="#1A1F2E" metalness={0.5} roughness={0.4} />
        </mesh>

        {/* Frame */}
        <mesh castShadow>
          <boxGeometry args={[1.35, 0.85, 0.06]} />
          <meshStandardMaterial color="#141826" metalness={0.6} roughness={0.35} />
        </mesh>

        {/* Screen */}
        <mesh position={[0, 0, 0.035]}>
          <planeGeometry args={[1.2, 0.68]} />
          <meshStandardMaterial
            color="#0B1220"
            emissive="#4CE0D2"
            emissiveIntensity={0.55}
          />
        </mesh>

        <Text
          position={[-0.42, 0.18, 0.045]}
          fontSize={0.075}
          color="#4CE0D2"
          anchorX="left"
          anchorY="middle"
          font={undefined}
        >
          {"const dev = {"}
        </Text>
        <Text
          position={[-0.42, 0.02, 0.045]}
          fontSize={0.075}
          color="#5B8CFF"
          anchorX="left"
          anchorY="middle"
        >
          {"  name: 'Soumen',"}
        </Text>
        <Text
          position={[-0.42, -0.14, 0.045]}
          fontSize={0.075}
          color="#B98CFF"
          anchorX="left"
          anchorY="middle"
        >
          {"  stack: 'MERN'"}
        </Text>
        <Text
          position={[-0.42, -0.3, 0.045]}
          fontSize={0.075}
          color="#4CE0D2"
          anchorX="left"
          anchorY="middle"
        >
          {"}"}
        </Text>
      </group>
    </Float>
  );
}
