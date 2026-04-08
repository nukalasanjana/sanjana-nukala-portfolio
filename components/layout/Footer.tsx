import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-[var(--border)] px-6 py-10">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <p className="text-[14px] font-medium text-[var(--fg)]">Sanjana Nukala</p>
          <p className="text-[12px] text-[var(--fg-muted)] mt-1">UX Engineer & Product Designer</p>
        </div>
        <nav className="flex flex-wrap gap-x-6 gap-y-2">
          {[
            { href: "/work",          label: "Work" },
            { href: "/about",         label: "About" },
            { href: "/playground",    label: "Playground" },
            { href: "/design-system", label: "Design system" },
          ].map(({ href, label }) => (
            <Link key={href} href={href} className="text-[13px] text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors duration-200">
              {label}
            </Link>
          ))}
        </nav>
        <p className="text-[11px] font-mono text-[var(--fg-subtle)]">
          © {new Date().getFullYear()} · Built with Next.js
        </p>
      </div>
    </footer>
  );
}
