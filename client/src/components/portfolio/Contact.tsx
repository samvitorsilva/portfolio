import { ArrowUpRight, Github, Globe } from "lucide-react";

const LINKS = [
  { href: "https://github.com/samvitorsilva", icon: Github, label: "GitHub", sub: "@samvitorsilva" },
  { href: "https://vervfy.com", icon: Globe, label: "Vervfy", sub: "vervfy.com" },
  { href: "https://github.com/samvitorsilva/Novae-OS", icon: Globe, label: "Novae-OS", sub: "source on GitHub" },
];

export function Contact() {
  return (
    <footer id="contact" className="relative z-10 scroll-mt-28 border-t border-white/[0.06]">
      <div className="container py-24 md:py-32">
        <h2 className="font-display text-4xl font-semibold leading-tight tracking-[-0.03em] text-white sm:text-5xl">
          Want to talk about code?
        </h2>
        <p className="mt-4 max-w-md text-base text-white/70">
          GitHub is the fastest way to reach me. Open an issue or a discussion, or just say hello.
        </p>

        <ul className="mt-12 max-w-xl">
          {LINKS.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-4 border-t border-white/[0.06] py-4 transition-colors last:border-b"
              >
                <l.icon className="h-4 w-4 text-muted-foreground transition-colors group-hover:text-signal" />
                <span className="text-white transition-colors group-hover:text-signal">{l.label}</span>
                <span className="text-sm text-muted-foreground">{l.sub}</span>
                <ArrowUpRight className="ml-auto h-4 w-4 text-muted-foreground transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
              </a>
            </li>
          ))}
        </ul>

        <p className="mt-20 text-sm text-muted-foreground">
          © {new Date().getFullYear()} Sam Vitor Silva
        </p>
      </div>
    </footer>
  );
}
