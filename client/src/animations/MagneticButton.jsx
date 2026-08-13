import { useRef } from "react";
import { motion } from "framer-motion";
import useIsTouchDevice from "../hooks/useIsTouchDevice";

/**
 * Wraps a button/link so it subtly follows the cursor when hovered
 * (a "magnetic" pull), and resets smoothly on mouse leave.
 * No-op on touch devices.
 */
export default function MagneticButton({ children, className = "", as = "button", ...props }) {
  const ref = useRef(null);
  const isTouch = useIsTouchDevice();
  const Component = motion[as] || motion.button;

  const handleMove = (e) => {
    if (isTouch || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    ref.current.style.transform = `translate(${x * 0.25}px, ${y * 0.25}px)`;
  };

  const handleLeave = () => {
    if (!ref.current) return;
    ref.current.style.transform = "translate(0px, 0px)";
  };

  return (
    <Component
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`transition-transform duration-200 ease-out ${className}`}
      data-cursor-hover
      {...props}
    >
      {children}
    </Component>
  );
}
