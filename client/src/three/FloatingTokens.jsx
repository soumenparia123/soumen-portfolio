import { Float, Text, Torus, Icosahedron, Octahedron } from "@react-three/drei";

/**
 * Small floating tokens scattered around the hero: code symbols,
 * tech-stack labels and abstract geometric shapes. Each is wrapped
 * in <Float> so it drifts and rotates independently and subtly.
 */
export default function FloatingTokens() {
  return (
    <>
      <Float speed={1.6} rotationIntensity={1} floatIntensity={1.6}>
        <Text position={[-2.6, 1.4, -0.5]} fontSize={0.45} color="#5B8CFF">
          {"{ }"}
        </Text>
      </Float>

      <Float speed={1.3} rotationIntensity={0.8} floatIntensity={1.4}>
        <Text position={[2.7, -0.9, -1]} fontSize={0.38} color="#B98CFF">
          {"</>"}
        </Text>
      </Float>

      <Float speed={1.9} rotationIntensity={1.2} floatIntensity={1.8}>
        <Text position={[-2.3, -1.5, -1.4]} fontSize={0.22} color="#4CE0D2">
          {"React"}
        </Text>
      </Float>

      <Float speed={1.5} rotationIntensity={0.9} floatIntensity={1.2}>
        <Text position={[2.5, 1.7, -1.6]} fontSize={0.2} color="#5B8CFF">
          {"Node.js"}
        </Text>
      </Float>

      <Float speed={1.2} rotationIntensity={0.7} floatIntensity={1.3}>
        <group position={[3.1, 0.2, -2]}>
          <cylinderGeometry args={[0.22, 0.22, 0.5, 24]} />
          <mesh>
            <cylinderGeometry args={[0.22, 0.22, 0.5, 24]} />
            <meshStandardMaterial
              color="#0B1220"
              emissive="#4CE0D2"
              emissiveIntensity={0.4}
              metalness={0.4}
              roughness={0.4}
            />
          </mesh>
          <Text position={[0, 0, 0.24]} fontSize={0.12} color="#4CE0D2">
            {"SQL"}
          </Text>
        </group>
      </Float>

      <Float speed={1.1} rotationIntensity={1.5} floatIntensity={1}>
        <Torus args={[0.35, 0.045, 16, 60]} position={[-3.2, 0.3, -1.8]}>
          <meshStandardMaterial
            color="#141826"
            emissive="#5B8CFF"
            emissiveIntensity={0.35}
            metalness={0.5}
            roughness={0.3}
          />
        </Torus>
      </Float>

      <Float speed={0.9} rotationIntensity={1.1} floatIntensity={1}>
        <Icosahedron args={[0.28, 0]} position={[0.2, 2.1, -2.4]}>
          <meshStandardMaterial
            color="#141826"
            emissive="#B98CFF"
            emissiveIntensity={0.3}
            metalness={0.4}
            roughness={0.4}
            wireframe
          />
        </Icosahedron>
      </Float>

      <Float speed={1.4} rotationIntensity={0.9} floatIntensity={1.5}>
        <Octahedron args={[0.22, 0]} position={[-0.6, -2.2, -1.2]}>
          <meshStandardMaterial
            color="#141826"
            emissive="#4CE0D2"
            emissiveIntensity={0.35}
            metalness={0.5}
            roughness={0.3}
          />
        </Octahedron>
      </Float>
    </>
  );
}
