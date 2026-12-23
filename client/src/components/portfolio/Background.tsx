import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { useEffect, useRef } from "react";

const MATRIX_GLYPHS = "01<>[]{}/*+−=ABCDEFGHIJKLMNOPQRSTUVWXYZ";

/** Sparse blue data trails that gather around the pointer without competing with content. */
function MatrixTrail() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    const pointer = { x: -1000, y: -1000 };
    const current = { x: -1000, y: -1000 };
    const streamCount = window.innerWidth < 640 ? 18 : 36;
    const streams = Array.from({ length: streamCount }, (_, index) => ({
      anchor: (index + 0.5) / streamCount,
      phase: Math.random() * 700,
      speed: 0.06 + Math.random() * 0.07,
      length: 7 + (index % 7),
    }));
    let width = 0;
    let height = 0;
    let frame = 0;

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      context.font = "12px JetBrains Mono, monospace";
      context.textAlign = "center";
    };

    const onMove = (event: PointerEvent) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
    };

    const draw = (time: number) => {
      const pointerActive = pointer.x > -500;
      if (pointerActive) {
        current.x += (pointer.x - current.x) * 0.08;
        current.y += (pointer.y - current.y) * 0.08;
      }
      context.clearRect(0, 0, width, height);

      streams.forEach((stream) => {
        const baseX = stream.anchor * width;
        const distance = pointerActive ? Math.abs(baseX - current.x) : width;
        const cursorInfluence = pointerActive ? Math.max(0, 1 - distance / 250) : 0;
        const influence = 0.28 + cursorInfluence * 0.72;
        const x = baseX + (pointerActive ? (current.x - baseX) * cursorInfluence * 0.16 : 0);
        const travel = (time * stream.speed + stream.phase) % (height + 760);
        const headY = travel - 380 + (pointerActive ? (current.y - height / 2) * cursorInfluence * 0.08 : 0);

        for (let row = 0; row < stream.length; row += 1) {
          const y = headY - row * 17;
          if (y < -24 || y > height + 24) continue;
          const fade = (1 - row / stream.length) * influence;
          const glyph = MATRIX_GLYPHS[Math.floor((time / 90 + row + stream.phase) % MATRIX_GLYPHS.length)];
          const alpha = row === 0 ? 0.14 * influence + cursorInfluence * 0.22 : 0.025 + fade * 0.2;
          context.fillStyle = `rgba(92, 200, 255, ${alpha})`;
          context.fillText(glyph, x, y);
        }
      });

      frame = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    frame = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, [reduce]);

  if (reduce) return null;
  return <canvas ref={canvasRef} aria-hidden className="absolute inset-0 z-[1] opacity-100" />;
}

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
      <MatrixTrail />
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
