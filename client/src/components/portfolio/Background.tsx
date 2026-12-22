import { motion, useMotionTemplate, useMotionValue, useSpring } from "motion/react";
import { useEffect } from "react";

/**
 * Cursor-following spotlight over the animated grid (21st.dev "Spotlight" feel).
 */
export function Spotlight() {
  const x = useMotionValue(-1000);
  const y = useMotionValue(-1000);
  const sx = useSpring(x, { stiffness: 120, damping: 25, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 120, damping: 25, mass: 0.4 });
  const background = useMotionTemplate`radial-gradient(600px circle at ${sx}px ${sy}px, rgba(92,200,255,0.09), transparent 70%)`;

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [x, y]);

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-30 hidden md:block"
      style={{ background }}
    />
  );
}

/**
 * Static grid + navy aurora blobs + noise, pinned behind content.
 */
export function GridBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-ink">
      {/* grid */}
      <div
        className="absolute inset-0 opacity-70"
        style={{
          backgroundImage:
            "linear-gradient(rgba(92,200,255,0.055) 1px, transparent 1px), linear-gradient(90deg, rgba(92,200,255,0.055) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage: "radial-gradient(ellipse 80% 60% at 50% 0%, #000 40%, transparent 100%)",
        }}
      />
      {/* fine grid */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(92,200,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(92,200,255,0.025) 1px, transparent 1px)",
          backgroundSize: "14px 14px",
          maskImage: "radial-gradient(ellipse 60% 50% at 50% 10%, #000, transparent 80%)",
        }}
      />
      <motion.div
        className="absolute -top-[30vh] left-1/2 h-[70vh] w-[120vw] -translate-x-1/2 rounded-[100%] bg-[radial-gradient(closest-side,rgba(37,99,235,0.22),transparent)]"
        animate={{ opacity: [0.6, 0.9, 0.6] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute right-[-20vw] top-[20vh] h-[60vh] w-[60vw] rounded-full bg-[radial-gradient(closest-side,rgba(92,200,255,0.10),transparent)]"
        animate={{ x: [0, -80, 0], y: [0, 40, 0] }}
        transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-[5vh] left-[-15vw] h-[55vh] w-[55vw] rounded-full bg-[radial-gradient(closest-side,rgba(30,58,138,0.30),transparent)]"
        animate={{ x: [0, 60, 0], y: [0, -30, 0] }}
        transition={{ duration: 28, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="noise-overlay absolute inset-0" />
    </div>
  );
}
