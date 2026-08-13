import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import useIsTouchDevice from "../hooks/useIsTouchDevice";

/**
 * A glass card with a real 3D perspective tilt that follows the
 * pointer, plus a soft glow that tracks the cursor position.
 * Falls back to a static card on touch devices.
 */
export default function TiltCard({
  children,
  className = "",
  maxTilt = 10,
  glow = true,
  ...props
}) {
  const ref = useRef(null);
  const isTouch = useIsTouchDevice();

  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(y, [0, 1], [maxTilt, -maxTilt]), {
    stiffness: 200,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(x, [0, 1], [-maxTilt, maxTilt]), {
    stiffness: 200,
    damping: 20,
  });
  const glowX = useTransform(x, [0, 1], ["0%", "100%"]);
  const glowY = useTransform(y, [0, 1], ["0%", "100%"]);

  const handleMove = (e) => {
    if (isTouch || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width);
    y.set((e.clientY - rect.top) / rect.height);
  };

  const handleLeave = () => {
    x.set(0.5);
    y.set(0.5);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        rotateX: isTouch ? 0 : rotateX,
        rotateY: isTouch ? 0 : rotateY,
        transformPerspective: 900,
      }}
      className={`glass glass-border-glow relative overflow-hidden rounded-2xl ${className}`}
      {...props}
    >
      {glow && !isTouch && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute h-56 w-56 rounded-full opacity-25 blur-3xl"
          style={{
            left: glowX,
            top: glowY,
            translateX: "-50%",
            translateY: "-50%",
            background:
              "radial-gradient(circle, rgba(91,140,255,0.9), transparent 70%)",
          }}
        />
      )}
      <div className="relative">{children}</div>
    </motion.div>
  );
}
