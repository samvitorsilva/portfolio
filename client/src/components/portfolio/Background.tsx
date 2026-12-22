import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { useEffect } from "react";

/** Layered grid, soft blue depth, and a restrained pointer glow inspired by Kokonut UI patterns. */
export function GridBackground() {
  const reduce = useReducedMotion();
  const x = useMotionValue(50);
  const y = useMotionValue(34);
  const springX = useSpring(x, { stiffness: 45, damping: 24, mass: 0.7 });
  const springY = useSpring(y, { stiffness: 45, damping: 24, mass: 0.7 });
  const glowX = useTransform(springX, (value) => `${value}%`);
  const glowY = useTransform(springY, (value) => `${value}%`);

  useEffect(() => {
    if (reduce) return;
    const onPointerMove = (event: PointerEvent) => {
      x.set((event.clientX / window.innerWidth) * 100);
      y.set((event.clientY / window.innerHeight) * 100);
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, [reduce, x, y]);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-ink">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(16,53,112,0.34),transparent_58%)]" />
      <div
        className="absolute inset-0 opacity-70"
        style={{
          backgroundImage:
            "linear-gradient(rgba(92,200,255,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(92,200,255,0.07) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage: "linear-gradient(180deg, #000 0%, #000 48%, transparent 100%)",
        }}
      />
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(rgba(92,200,255,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(92,200,255,0.045) 1px, transparent 1px)",
          backgroundSize: "16px 16px",
          maskImage: "linear-gradient(180deg, #000 0%, transparent 68%)",
        }}
      />
      <motion.div
        className="absolute h-[46rem] w-[46rem] rounded-full bg-blue-700/15 blur-3xl"
        style={{ left: "-18rem", top: "-20rem" }}
        animate={reduce ? undefined : { x: [0, 34, 0], y: [0, 24, 0], scale: [1, 1.06, 1] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute right-[-18rem] top-[24rem] h-[38rem] w-[38rem] rounded-full bg-signal/10 blur-3xl"
        animate={reduce ? undefined : { x: [0, -24, 0], y: [0, -32, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />
      {!reduce && (
        <motion.div
          className="absolute h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-60 blur-3xl"
          style={{
            left: glowX,
            top: glowY,
            background: "radial-gradient(circle, rgba(92,200,255,0.11), transparent 66%)",
          }}
        />
      )}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_0%,rgba(4,6,11,0.12)_50%,#04060b_100%)]" />
    </div>
  );
}
