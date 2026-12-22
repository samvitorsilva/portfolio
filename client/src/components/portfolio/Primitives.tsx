import { cn } from "@/lib/utils";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  type HTMLMotionProps,
} from "motion/react";
import { useRef, type PointerEvent, type ReactNode } from "react";

/**
 * Kokonut-UI style GlowCard: a conic gradient border travels around the card
 * on hover, while an inner radial spotlight tracks the pointer.
 */
export function GlowCard({
  children,
  className,
  innerClassName,
  radius = 22,
  tilt = true,
}: {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  radius?: number;
  tilt?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useMotionValue(0), { stiffness: 150, damping: 18 });
  const ry = useSpring(useMotionValue(0), { stiffness: 150, damping: 18 });
  const spotlight = useMotionTemplate`radial-gradient(420px circle at ${mx}px ${my}px, rgba(92,200,255,0.12), transparent 60%)`;
  const reduce = useReducedMotion();

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = e.clientX - r.left;
    const py = e.clientY - r.top;
    mx.set(px);
    my.set(py);
    if (tilt && !reduce) {
      ry.set(((px / r.width) - 0.5) * 6);
      rx.set(-((py / r.height) - 0.5) * 6);
    }
  };
  const onLeave = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 1200, borderRadius: radius }}
      className={cn("group relative p-px transition-shadow duration-500", className)}
    >
      {/* travelling border */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          borderRadius: radius,
          background:
            "conic-gradient(from var(--angle), transparent 0deg, rgba(92,200,255,0.9) 40deg, rgba(37,99,235,0.6) 80deg, transparent 140deg, transparent 360deg)",
          animation: "spin-border 3.2s linear infinite",
        }}
      />
      <div
        className={cn(
          "glass-sheen relative h-full overflow-hidden bg-[linear-gradient(180deg,rgba(13,21,38,0.92),rgba(7,11,22,0.96))]",
          innerClassName
        )}
        style={{ borderRadius: radius - 1 }}
      >
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background: spotlight }}
        />
        {children}
      </div>
    </motion.div>
  );
}

type RevealProps = HTMLMotionProps<"div"> & {
  delay?: number;
  y?: number;
  once?: boolean;
};

/** Fade + rise on scroll into view. */
export function Reveal({ children, delay = 0, y = 26, once = true, ...rest }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once, margin: "-80px" }}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/** Section frame: mono index label, title and tick ruler on a left rail. */
export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  id,
}: {
  index: string;
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  id?: string;
}) {
  return (
    <div id={id} className="mb-14 scroll-mt-28 grid gap-8 md:grid-cols-[180px_1fr]">
      <Reveal className="flex items-start gap-4">
        <span className="label-mono text-signal">{index}</span>
        <div className="w-full">
          <span className="label-mono">{eyebrow}</span>
          <div className="tick-ruler mt-3 w-full" />
        </div>
      </Reveal>
      <div>
        <Reveal delay={0.08}>
          <h2 className="font-display text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl">
            {title}
          </h2>
        </Reveal>
        {description && (
          <Reveal delay={0.16}>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {description}
            </p>
          </Reveal>
        )}
      </div>
    </div>
  );
}

/** Small glowing pill used for tech tags. */
export function TechPill({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-signal/20 bg-signal/[0.06] px-3 py-1 font-mono text-[11px] text-signal-soft transition-colors hover:border-signal/50 hover:bg-signal/[0.12]">
      <span className="h-1 w-1 rounded-full bg-signal shadow-[0_0_8px_#5cc8ff]" />
      {children}
    </span>
  );
}

/** Signature logo: hexagonal chip with waveform glyph. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden>
      <defs>
        <linearGradient id="lg-stroke" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#9fdcff" />
          <stop offset="1" stopColor="#2563eb" />
        </linearGradient>
        <filter id="lg-glow">
          <feGaussianBlur stdDeviation="1.6" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <path
        d="M20 2.5 35.2 11.2v17.6L20 37.5 4.8 28.8V11.2Z"
        fill="rgba(92,200,255,0.06)"
        stroke="url(#lg-stroke)"
        strokeWidth="1.4"
      />
      <g stroke="#5cc8ff" strokeWidth="1.6" strokeLinecap="round" filter="url(#lg-glow)">
        <line x1="11" y1="18" x2="11" y2="22" />
        <line x1="14.5" y1="15" x2="14.5" y2="25" />
        <line x1="18" y1="12.5" x2="18" y2="27.5" />
        <line x1="21.5" y1="16" x2="21.5" y2="24" />
        <line x1="25" y1="13.5" x2="25" y2="26.5" />
        <line x1="28.5" y1="18" x2="28.5" y2="22" />
      </g>
    </svg>
  );
}
