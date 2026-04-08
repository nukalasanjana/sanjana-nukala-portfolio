"use client";
import { useState } from "react";
import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { motion } from "framer-motion";

const ALL_DISCIPLINES = ["All", "UI & UX", "Product Design", "Data Visualization", "Art Direction"];

export default function WorkPage() {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? projects : projects.filter((p) => p.disciplines.includes(active));

  return (
    <div className="px-6 pt-36 pb-20 max-w-5xl mx-auto">
      <motion.h1
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="text-[clamp(36px,6vw,72px)] font-medium tracking-tight mb-4 text-[var(--fg)]"
      >
        Work
      </motion.h1>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.15 }}
        className="text-[16px] text-[var(--fg-muted)] mb-10 max-w-lg leading-relaxed"
      >
        A selection of projects spanning UX design, product thinking, and art direction.
      </motion.p>

      {/* Filter tabs */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.2 }}
        className="flex flex-wrap gap-2 mb-12"
      >
        {ALL_DISCIPLINES.map((d) => (
          <button
            key={d}
            onClick={() => setActive(d)}
            className="px-4 py-2 rounded-full text-[13px] font-medium transition-all duration-200"
            style={{
              background: active === d ? "var(--ink)" : "var(--cream-dark)",
              color:      active === d ? "var(--cream)" : "var(--fg-muted)",
            }}
          >
            {d}
          </button>
        ))}
      </motion.div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {filtered.map((p, i) => <ProjectCard key={p.slug} project={p} index={i} />)}
      </div>
    </div>
  );
}
