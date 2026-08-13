import { useEffect, useRef, useState } from "react";
import useIsTouchDevice from "../hooks/useIsTouchDevice";

/**
 * Desktop-only custom cursor with a polished, minimal motion trail
 * and subtle hover expansion for interactive elements.
 */
export default function CustomCursor() {
  const isTouch = useIsTouchDevice();
  const ringRef = useRef(null);
  const dotRef = useRef(null);
  const glowRef = useRef(null);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    if (isTouch) return;

    document.body.classList.add("custom-cursor-active");

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;

    const interactiveSelector =
      "a, button, input, textarea, select, [data-cursor-hover], img, video, [role='button']";

    const updateHoverState = (x, y) => {
      const target = document.elementFromPoint(x, y);
      const interactive = target?.closest(interactiveSelector);
      setIsHovering(Boolean(interactive));
    };

    const handleMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      updateHoverState(mouseX, mouseY);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }
    };

    const handleLeave = () => {
      setIsHovering(false);
    };

    let rafId;
    const animateRing = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }

      rafId = requestAnimationFrame(animateRing);
    };

    rafId = requestAnimationFrame(animateRing);
    updateHoverState(mouseX, mouseY);

    window.addEventListener("mousemove", handleMove);
    window.addEventListener("mouseleave", handleLeave);

    return () => {
      document.body.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseleave", handleLeave);
      cancelAnimationFrame(rafId);
    };
  }, [isTouch]);

  if (isTouch) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9998]"
    >
      <div
        ref={glowRef}
        className={`pointer-events-none fixed left-0 top-0 z-[9997] h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl transition-all duration-300 ease-out ${
          isHovering ? "scale-100 opacity-50" : "scale-90 opacity-20"
        }`}
        style={{
          background:
            "radial-gradient(circle, rgba(91, 140, 255, 0.45) 0%, rgba(185, 140, 255, 0.16) 35%, transparent 70%)",
        }}
      />
      <div
        ref={ringRef}
        className={`pointer-events-none fixed left-0 top-0 z-[9999] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/30 bg-white/5 backdrop-blur-[2px] transition-all duration-200 ease-out ${
          isHovering
            ? "h-11 w-11 border-accent-violet/80 bg-accent-violet/10"
            : "h-8 w-8 border-accent-blue/70"
        }`}
      />
      <div
        ref={dotRef}
        className={`pointer-events-none fixed left-0 top-0 z-[9999] -translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-200 ease-out ${
          isHovering ? "h-1.5 w-1.5 bg-white" : "h-2.5 w-2.5 bg-accent-blue"
        }`}
      />
    </div>
  );
}
