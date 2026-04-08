"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { Tag } from "./Tag";
import type { Project } from "@/data/projects";

export function ProjectCard({ project, index = 0 }: { project: Project; index?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      viewport={{ once: true, margin: "-60px" }}
    >
      <Link href={"/work/" + project.slug} className="group block">
        {/* Thumbnail */}
        <div
          className="relative overflow-hidden rounded-[16px] mb-4 aspect-[4/3] flex items-center justify-center"
          style={{ backgroundColor: project.coverColor }}
        >
          <span
            className="text-sm font-medium opacity-40 select-none"
            style={{ color: "rgba(26,26,26,0.5)" }}
          >
            {project.title}
          </span>
          {/* hover overlay */}
          <div className="absolute inset-0 bg-[var(--ink)] opacity-0 group-hover:opacity-[0.06] transition-opacity duration-300 rounded-[16px]" />
        </div>
        {/* Meta */}
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-[15px] font-medium text-[var(--fg)] leading-snug group-hover:text-[var(--clay)] transition-colors duration-200">
              {project.title}
            </h3>
            <p className="text-[13px] text-[var(--fg-muted)] mt-1 leading-snug">
              {project.tagline}
            </p>
          </div>
          <span className="text-[11px] font-mono text-[var(--fg-subtle)] shrink-0 mt-0.5">
            {project.year}
          </span>
        </div>
        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-3">
          {project.disciplines.map((d) => <Tag key={d} label={d} />)}
        </div>
      </Link>
    </motion.div>
  );
}
