import { cn } from "@/lib/utils";

type TagVariant = "clay" | "sage" | "blush" | "slate" | "sand";

const variants: Record<TagVariant, string> = {
  clay:  "bg-[#F0D0C0] text-[#7A3010]",
  sage:  "bg-[#D6E8D0] text-[#2E6024]",
  blush: "bg-[#F5D6E0] text-[#8C2843]",
  slate: "bg-[#D8DDE5] text-[#2C3E50]",
  sand:  "bg-[#E8D5C8] text-[#6B4C35]",
};

const disciplineToVariant: Record<string, TagVariant> = {
  "UI & UX": "sage",
  "Product Design": "clay",
  "Data Visualization": "sand",
  "Art Direction": "blush",
  "Brand Marketing": "blush",
  "Branding": "blush",
  "Framer Dev": "sage",
  "UX Research": "slate",
};

export function Tag({ label, variant }: { label: string; variant?: TagVariant }) {
  const v = variant ?? disciplineToVariant[label] ?? "sand";
  return (
    <span className={cn("inline-block px-3 py-1 rounded-full text-[11px] font-medium tracking-wide", variants[v])}>
      {label}
    </span>
  );
}
