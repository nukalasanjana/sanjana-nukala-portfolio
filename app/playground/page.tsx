import { FadeUp } from "@/components/ui/FadeUp";

const experiments = [
  { title: "Scroll-triggered typography", type: "Motion", color: "#D6E8D0" },
  { title: "Generative cover system",     type: "Visual", color: "#F0D0C0" },
  { title: "Custom cursor variants",      type: "Interaction", color: "#F5D6E0" },
  { title: "Data viz: NC demographics",   type: "Data", color: "#E8D5C8" },
];

export default function PlaygroundPage() {
  return (
    <div className="px-6 pt-36 pb-20 max-w-5xl mx-auto">
      <FadeUp>
        <h1 className="text-[clamp(36px,6vw,72px)] font-medium tracking-tight text-[var(--fg)]">
          Playground
        </h1>
        <p className="text-[16px] text-[var(--fg-muted)] mt-4 mb-14 max-w-lg leading-relaxed">
          Experiments, micro-interactions, and visual explorations. This is where I play.
        </p>
      </FadeUp>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {experiments.map((e, i) => (
          <FadeUp key={e.title} delay={i * 0.07}>
            <div
              className="rounded-[16px] aspect-video flex flex-col justify-end p-6"
              style={{ backgroundColor: e.color }}
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[rgba(26,26,26,0.45)] mb-1">
                {e.type}
              </span>
              <h3 className="text-[15px] font-medium text-[var(--fg)]">{e.title}</h3>
            </div>
          </FadeUp>
        ))}
      </div>

      <FadeUp delay={0.4} className="mt-16 p-8 rounded-[20px] border border-dashed border-[var(--border-strong)] text-center">
        <p className="text-[14px] text-[var(--fg-muted)]">More experiments coming soon</p>
      </FadeUp>
    </div>
  );
}
