"use client";
import { motion } from "framer-motion";
import Link from "next/link";

const skills = [
  "Product Design", "UX Research", "Interaction Design",
  "Framer Development", "Design Systems", "Data Visualization",
  "Art Direction", "Brand Identity", "Prototyping",
];
const doubled = [...skills, ...skills];

export function Hero() {
  return (
    <section className="min-h-[100dvh] flex flex-col justify-center px-6 pt-28 pb-16 max-w-5xl mx-auto">
      {/* Eyebrow */}
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="font-mono text-[12px] text-[var(--fg-subtle)] tracking-[0.12em] uppercase mb-6"
      >
        UX Engineer & Product Designer
      </motion.p>

      {/* Name */}
      <div className="overflow-hidden mb-4">
        <motion.h1
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.75, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-[clamp(52px,10vw,120px)] leading-[0.9] tracking-[-0.03em] text-[var(--fg)]"
        >
          Sanjana<br />
          <span className="italic text-[var(--clay)]">Nukala</span>
        </motion.h1>
      </div>

      {/* Tagline */}
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.45 }}
        className="text-[clamp(16px,2.5vw,22px)] text-[var(--fg-muted)] max-w-xl leading-relaxed mt-4"
      >
        I blend storytelling and strategy to transform complex systems into{" "}
        <em className="not-italic text-[var(--fg)]">intuitive, meaningful experiences.</em>
      </motion.p>

      {/* CTAs */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="flex flex-wrap gap-3 mt-8"
      >
        <Link
          href="/work"
          className="px-6 py-3 rounded-full bg-[var(--ink)] text-[var(--cream)] text-[14px] font-medium hover:bg-[var(--clay)] transition-colors duration-200"
        >
          See my work →
        </Link>
        <Link
          href="/about"
          className="px-6 py-3 rounded-full border border-[var(--border-strong)] text-[14px] text-[var(--fg)] hover:border-[var(--clay)] hover:text-[var(--clay)] transition-colors duration-200"
        >
          About me
        </Link>
      </motion.div>

      {/* Skill marquee */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="mt-20 -mx-6 overflow-hidden border-y border-[var(--border)] py-3"
      >
        <div className="marquee-track">
          {doubled.map((s, i) => (
            <span key={i} className="flex items-center gap-4 px-4 text-[12px] font-mono text-[var(--fg-subtle)] uppercase tracking-[0.1em] whitespace-nowrap">
              {s}
              <span className="w-1 h-1 rounded-full bg-[var(--clay)] opacity-60" />
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
