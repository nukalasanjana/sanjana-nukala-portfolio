import { getFeaturedProjects } from "@/data/projects";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { FadeUp } from "@/components/ui/FadeUp";
import Link from "next/link";

export function FeaturedWork() {
  const featured = getFeaturedProjects();
  return (
    <section className="px-6 py-20 max-w-5xl mx-auto">
      <FadeUp className="flex items-baseline justify-between mb-12">
        <h2 className="text-[clamp(28px,4vw,42px)] font-medium tracking-tight text-[var(--fg)]">
          Selected work
        </h2>
        <Link
          href="/work"
          className="text-[13px] text-[var(--fg-muted)] hover:text-[var(--clay)] transition-colors duration-200 font-mono"
        >
          All projects →
        </Link>
      </FadeUp>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {featured.map((p, i) => <ProjectCard key={p.slug} project={p} index={i} />)}
      </div>
    </section>
  );
}
