"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const links = [
  { href: "/work",          label: "Work" },
  { href: "/about",         label: "About" },
  { href: "/playground",    label: "Playground" },
  { href: "/design-system", label: "Design system" },
];

export function Nav() {
  const path = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 inset-x-0 z-50 flex justify-center pt-5 px-4"
    >
      <nav
        className="flex items-center gap-1 px-4 py-2.5 rounded-full transition-all duration-300"
        style={{
          background: scrolled ? "rgba(245,240,235,0.85)" : "rgba(245,240,235,0.6)",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          border: "0.5px solid rgba(26,26,26,0.12)",
          boxShadow: scrolled ? "0 4px 24px rgba(26,26,26,0.07)" : "none",
        }}
      >
        <Link
          href="/"
          className="text-[13px] font-medium mr-4 text-[var(--fg)] hover:text-[var(--clay)] transition-colors duration-200"
        >
          Sanjana Nukala
        </Link>
        {links.map(({ href, label }) => {
          const active = path === href || path.startsWith(href + "/");
          return (
            <Link
              key={href}
              href={href}
              className="relative px-3 py-1 text-[13px] transition-colors duration-200 rounded-full"
              style={{ color: active ? "var(--fg)" : "var(--fg-muted)" }}
            >
              {active && (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 rounded-full bg-[var(--cream-dark)]"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                />
              )}
              <span className="relative z-10">{label}</span>
            </Link>
          );
        })}
        <a
          href="mailto:hello@sanjananukal.com"
          className="ml-2 px-4 py-1.5 rounded-full text-[13px] font-medium bg-[var(--ink)] text-[var(--cream)] hover:bg-[var(--clay)] transition-colors duration-200"
        >
          Contact
        </a>
      </nav>
    </motion.header>
  );
}
