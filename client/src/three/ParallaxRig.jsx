import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

/**
 * Wraps children in a group that smoothly rotates/offsets toward
 * the pointer position, giving the scene subtle mouse-based parallax
 * without moving the actual camera (keeps controls simple + performant).
 */
export default function ParallaxRig({ children, strength = 0.25 }) {
  const group = useRef(null);
  const { pointer } = useThree();
  const target = new THREE.Vector2();

  useFrame(() => {
    if (!group.current) return;
    target.set(pointer.x, pointer.y);
    group.current.rotation.y += (target.x * strength - group.current.rotation.y) * 0.04;
    group.current.rotation.x += (-target.y * strength * 0.5 - group.current.rotation.x) * 0.04;
    group.current.position.x += (target.x * 0.3 - group.current.position.x) * 0.03;
  });

  return <group ref={group}>{children}</group>;
}
