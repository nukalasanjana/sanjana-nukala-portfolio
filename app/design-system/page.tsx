import { FadeUp } from "@/components/ui/FadeUp";
import { Tag } from "@/components/ui/Tag";

const palette = [
  { name: "Ink",    hex: "#1A1A1A", var: "--ink" },
  { name: "Cream",  hex: "#F5F0EB", var: "--cream",  dark: true },
  { name: "Clay",   hex: "#C85B2E", var: "--clay" },
  { name: "Sage",   hex: "#4A6741", var: "--sage" },
  { name: "Blush",  hex: "#D4A5A0", var: "--blush",  dark: true },
  { name: "Sand",   hex: "#E8D5C8", var: "--sand",   dark: true },
  { name: "Slate",  hex: "#2C3E50", var: "--slate" },
];

export default function DesignSystemPage() {
  return (
    <div className="px-6 pt-36 pb-20 max-w-4xl mx-auto">
      <FadeUp>
        <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--fg-subtle)] mb-4">
          Design system
        </p>
        <h1 className="text-[clamp(36px,6vw,64px)] font-medium tracking-tight text-[var(--fg)]">
          System tokens
        </h1>
        <p className="text-[16px] text-[var(--fg-muted)] mt-4 mb-16 max-w-lg leading-relaxed">
          The visual foundation of this site — color, typography, and component patterns.
        </p>
      </FadeUp>

      {/* Colors */}
      <FadeUp delay={0.1}>
        <h2 className="text-[20px] font-medium text-[var(--fg)] mb-6 mt-2">Color</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-16">
          {palette.map((c) => (
            <div key={c.name}>
              <div
                className="h-16 rounded-[12px] border border-[var(--border)] mb-2"
                style={{ backgroundColor: c.hex }}
              />
              <p className="text-[13px] font-medium text-[var(--fg)]">{c.name}</p>
              <p className="font-mono text-[11px] text-[var(--fg-subtle)]">{c.hex}</p>
              <p className="font-mono text-[10px] text-[var(--fg-subtle)] opacity-60">{c.var}</p>
            </div>
          ))}
        </div>
      </FadeUp>

      {/* Typography */}
      <FadeUp delay={0.15}>
        <h2 className="text-[20px] font-medium text-[var(--fg)] mb-6">Typography</h2>
        <div className="space-y-6 mb-16 p-6 rounded-[16px] bg-[var(--cream-dark)]">
          <div>
            <p className="font-mono text-[10px] text-[var(--fg-subtle)] mb-1">Display · Instrument Serif</p>
            <p className="font-display text-[52px] leading-none text-[var(--fg)]">Sanjana</p>
          </div>
          <div>
            <p className="font-mono text-[10px] text-[var(--fg-subtle)] mb-1">H1 · DM Sans 500 · 36px</p>
            <p className="text-[36px] font-medium tracking-tight text-[var(--fg)]">Selected work</p>
          </div>
          <div>
            <p className="font-mono text-[10px] text-[var(--fg-subtle)] mb-1">Body · DM Sans 400 · 15px</p>
            <p className="text-[15px] text-[var(--fg-muted)] leading-relaxed max-w-sm">
              I design and build intuitive, polished digital products.
            </p>
          </div>
          <div>
            <p className="font-mono text-[10px] text-[var(--fg-subtle)] mb-1">Mono · JetBrains Mono · 12px</p>
            <p className="font-mono text-[12px] text-[var(--fg-subtle)] uppercase tracking-[0.1em]">
              UX ENGINEER · 2024
            </p>
          </div>
        </div>
      </FadeUp>

      {/* Tags */}
      <FadeUp delay={0.2}>
        <h2 className="text-[20px] font-medium text-[var(--fg)] mb-6">Tags</h2>
        <div className="flex flex-wrap gap-3 mb-16">
          {["UI & UX", "Product Design", "Data Visualization", "Art Direction", "Framer Dev", "UX Research"].map((t) => (
            <Tag key={t} label={t} />
          ))}
        </div>
      </FadeUp>
    </div>
  );
}
