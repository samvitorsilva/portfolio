/** One static grid, fading out below the hero. No motion, no blobs. */
export function GridBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-ink">
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(92,200,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(92,200,255,0.05) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage: "linear-gradient(180deg, #000 0%, #000 55%, transparent 100%)",
        }}
      />
      <div className="absolute -top-[40vh] left-1/2 h-[90vh] w-[110vw] -translate-x-1/2 bg-[radial-gradient(closest-side,rgba(37,99,235,0.18),transparent)]" />
    </div>
  );
}
