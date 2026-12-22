const MILESTONES = [
  { date: "May 2026", text: "First commit on GitHub" },
  { date: "Jul 2026", text: "Novae-OS, a desktop environment in the browser" },
  { date: "Sep 2026", text: "Vervfy goes live at vervfy.com" },
  { date: "Now", text: "Vervfy and Novae-OS, in progress" },
];

export function About() {
  return (
    <section id="about" className="container relative z-10 scroll-mt-28 py-24 md:py-32">
      <div className="grid gap-12 md:grid-cols-[1fr_320px] md:gap-20">
        <div className="max-w-xl">
          <h2 className="font-display text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">
            I pick projects that are too big for a weekend, then finish them.
          </h2>
          <p className="mt-6 text-base leading-relaxed text-white/75">
            A music player needs accounts, password hashing, audio streaming, lyrics lookup and a
            player that doesn't stutter. A desktop needs a boot sequence, a login and a window
            manager that drags, resizes and minimizes. Those are the parts I enjoy: the backend and
            the interface, the boring edge cases and the small details.
          </p>
          <p className="mt-4 text-base leading-relaxed text-white/75">
            I'm also learning languages, human ones included. Programming and speaking have more in
            common than people expect: you only really know either when you use it without
            translating.
          </p>
        </div>

        <ol className="space-y-0 border-l border-white/[0.08]">
          {MILESTONES.map((m) => (
            <li key={m.date} className="relative py-3 pl-6">
              <span className="absolute -left-[3px] top-[22px] h-1.5 w-1.5 rounded-full bg-signal" />
              <p className="text-sm text-muted-foreground">{m.date}</p>
              <p className="mt-0.5 text-[15px] text-white/85">{m.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
