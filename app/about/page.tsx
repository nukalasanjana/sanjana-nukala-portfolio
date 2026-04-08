import { FadeUp } from "@/components/ui/FadeUp";

const tools = [
  "Figma", "FigJam", "Framer", "Next.js", "React",
  "TypeScript", "Tailwind CSS", "D3.js", "Framer Motion",
  "Maze", "Photoshop", "Illustrator",
];

export default function AboutPage() {
  return (
    <div className="px-6 pt-36 pb-20 max-w-4xl mx-auto">
      <FadeUp>
        <h1 className="text-[clamp(36px,6vw,72px)] font-medium tracking-tight mb-6 text-[var(--fg)]">
          About
        </h1>
      </FadeUp>

      <div className="grid grid-cols-1 md:grid-cols-[1fr_1.4fr] gap-16 mt-8">
        {/* Photo placeholder */}
        <FadeUp delay={0.1}>
          <div
            className="aspect-[3/4] rounded-[20px] flex items-center justify-center"
            style={{ background: "var(--sand)" }}
          >
            <span className="text-[13px] font-mono text-[var(--fg-subtle)]">Photo here</span>
          </div>
        </FadeUp>

        {/* Bio */}
        <FadeUp delay={0.2} className="flex flex-col gap-6">
          <h2 className="text-[28px] font-medium leading-snug text-[var(--fg)]">
            Hi, I{"'"}m Sanjana
          </h2>
          <p className="text-[16px] text-[var(--fg-muted)] leading-relaxed">
            I{"'"}m a UX Engineer and Product Designer passionate about blending storytelling and strategy to transform complex systems into intuitive, meaningful experiences.
          </p>
          <p className="text-[16px] text-[var(--fg-muted)] leading-relaxed">
            Currently studying at UNC Hussman School of Journalism and Media, I specialize in the intersection of design and engineering — I can take a concept from research all the way through to a deployed, interactive product.
          </p>
          <p className="text-[16px] text-[var(--fg-muted)] leading-relaxed">
            I believe the best experiences feel invisible — they just work. That{"'"}s the standard I hold my work to.
          </p>

          {/* Tools */}
          <div className="mt-4">
            <p className="font-mono text-[11px] text-[var(--fg-subtle)] uppercase tracking-[0.1em] mb-4">Tools & skills</p>
            <div className="flex flex-wrap gap-2">
              {tools.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1.5 rounded-full text-[12px] border border-[var(--border)] text-[var(--fg-muted)]"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Resume CTA */}
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 mt-2 rounded-full bg-[var(--ink)] text-[var(--cream)] text-[14px] font-medium w-fit hover:bg-[var(--clay)] transition-colors duration-200"
          >
            Download résumé ↓
          </a>
        </FadeUp>
      </div>
    </div>
  );
}
