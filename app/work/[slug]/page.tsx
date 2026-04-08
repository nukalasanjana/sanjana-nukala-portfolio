import { notFound } from "next/navigation";
import Link from "next/link";
import { getProjectBySlug, projects } from "@/data/projects";
import { Tag } from "@/components/ui/Tag";
import { FadeUp } from "@/components/ui/FadeUp";

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  return {
    title: project.title + " — Sanjana Nukala",
    description: project.tagline,
  };
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const currentIndex = projects.findIndex((p) => p.slug === slug);
  const next = projects[(currentIndex + 1) % projects.length];

  return (
    <article className="pt-28 pb-24">
      {/* Hero */}
      <div className="px-6 max-w-4xl mx-auto">
        <FadeUp>
          <Link
            href="/work"
            className="inline-flex items-center gap-2 font-mono text-[12px] text-[var(--fg-subtle)] uppercase tracking-[0.1em] hover:text-[var(--clay)] transition-colors duration-200 mb-10"
          >
            ← All work
          </Link>
        </FadeUp>

        <FadeUp delay={0.05}>
          <div className="flex flex-wrap gap-2 mb-4">
            {project.disciplines.map((d) => <Tag key={d} label={d} />)}
          </div>
        </FadeUp>

        <FadeUp delay={0.1}>
          <h1 className="text-[clamp(40px,7vw,80px)] font-medium tracking-tight leading-[0.95] text-[var(--fg)] mb-4">
            {project.title}
          </h1>
          <p className="text-[clamp(17px,2.5vw,22px)] text-[var(--fg-muted)] max-w-2xl leading-relaxed">
            {project.tagline}
          </p>
        </FadeUp>

        {/* Meta row */}
        <FadeUp delay={0.18}>
          <div className="flex flex-wrap gap-8 mt-10 pt-8 border-t border-[var(--border)]">
            {[
              { label: "Role",     value: project.role },
              { label: "Duration", value: project.duration },
              { label: "Year",     value: project.year },
              { label: "Tools",    value: project.tools.join(", ") },
            ].map(({ label, value }) => (
              <div key={label}>
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--fg-subtle)] mb-1">{label}</p>
                <p className="text-[14px] text-[var(--fg)]">{value}</p>
              </div>
            ))}
          </div>
        </FadeUp>
      </div>

      {/* Cover */}
      <FadeUp delay={0.22}>
        <div className="mt-12 mx-6 rounded-[20px] overflow-hidden aspect-[16/8] flex items-center justify-center max-w-5xl md:mx-auto"
          style={{ backgroundColor: project.coverColor }}
        >
        <span className="font-mono text-[13px] text-[rgba(26,26,26,0.35)]">
          Cover image — {project.title}
        </span>
        </div>
      </FadeUp>

      {/* Case study body */}
      <div className="px-6 max-w-3xl mx-auto mt-20 space-y-20">

        {/* Overview */}
        <FadeUp>
          <Section label="01 — Overview" title="The problem">
            <p className="text-[16px] text-[var(--fg-muted)] leading-relaxed">
              {project.description}
            </p>
            <p className="text-[16px] text-[var(--fg-muted)] leading-relaxed mt-4">
              Add your full project overview here. Describe the problem space, who the users are, and why this project mattered.
            </p>
          </Section>
        </FadeUp>

        {/* Research */}
        <FadeUp>
          <Section label="02 — Research" title="Understanding the space">
            <PlaceholderBlock label="Research methods, user interviews, and key insights go here." />
          </Section>
        </FadeUp>

        {/* Design */}
        <FadeUp>
          <Section label="03 — Design" title="From insights to interface">
            <PlaceholderBlock label="Wireframes, design decisions, and iteration notes go here." />
          </Section>
        </FadeUp>

        {/* Build */}
        <FadeUp>
          <Section label="04 — Build" title="Bringing it to life">
            <PlaceholderBlock label="Technical implementation details, component decisions, and code snippets go here." />
          </Section>
        </FadeUp>

        {/* Outcome */}
        <FadeUp>
          <Section label="05 — Outcome" title="Results & reflection">
            <PlaceholderBlock label="Metrics, key learnings, and what you would do differently go here." />
          </Section>
        </FadeUp>
      </div>

      {/* Next project */}
      <div className="mt-24 mx-6 max-w-5xl md:mx-auto">
        <div className="border-t border-[var(--border)] pt-10">
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--fg-subtle)] mb-6">
            Next project
          </p>
          <Link
            href={"/work/" + next.slug}
            className="group flex items-center justify-between"
          >
            <h2 className="text-[clamp(28px,5vw,56px)] font-medium tracking-tight text-[var(--fg)] group-hover:text-[var(--clay)] transition-colors duration-300">
              {next.title}
            </h2>
            <span className="text-[32px] text-[var(--fg-subtle)] group-hover:text-[var(--clay)] group-hover:translate-x-2 transition-all duration-200">
              →
            </span>
          </Link>
        </div>
      </div>
    </article>
  );
}

function Section({ label, title, children }: { label: string; title: string; children: React.ReactNode }) {
  return (
    <section>
      <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--fg-subtle)] mb-2">{label}</p>
      <h2 className="text-[28px] font-medium tracking-tight text-[var(--fg)] mb-6">{title}</h2>
      {children}
    </section>
  );
}

function PlaceholderBlock({ label }: { label: string }) {
  return (
    <div className="rounded-[14px] border border-dashed border-[var(--border-strong)] p-8 flex items-center justify-center min-h-[180px]">
      <p className="text-[14px] text-[var(--fg-subtle)] text-center max-w-xs">{label}</p>
    </div>
  );
}
