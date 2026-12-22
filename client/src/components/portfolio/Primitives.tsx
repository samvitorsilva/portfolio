import { cn } from "@/lib/utils";
import { motion, type HTMLMotionProps } from "motion/react";
import type { ReactNode } from "react";

/** Quiet bordered surface. Hover brightening is reserved for interactive panels. */
export function Panel({
  children,
  className,
  interactive = false,
}: {
  children: ReactNode;
  className?: string;
  interactive?: boolean;
}) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-white/[0.07] bg-navy/60 transition-colors duration-200",
        interactive && "hover:border-signal/35 hover:bg-navy",
        className
      )}
    >
      {children}
    </div>
  );
}

/** Single scroll entry: small rise, expo ease-out. Used sparingly. */
export function Rise({ children, delay = 0, ...rest }: HTMLMotionProps<"div"> & { delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/** Section title block. The heading carries its own weight. */
export function SectionTitle({
  id,
  title,
  children,
}: {
  id?: string;
  title: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div id={id} className="mb-12 scroll-mt-28 max-w-2xl">
      <h2 className="font-display text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">
        {title}
      </h2>
      {children && <div className="mt-4 text-base leading-relaxed text-muted-foreground">{children}</div>}
    </div>
  );
}

export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-md border border-white/10 px-2 py-0.5 text-[13px] text-white/70">
      {children}
    </span>
  );
}
