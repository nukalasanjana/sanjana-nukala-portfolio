export type Project = {
  slug: string;
  title: string;
  tagline: string;
  disciplines: string[];
  year: string;
  coverColor: string;
  featured: boolean;
  description: string;
  role: string;
  duration: string;
  tools: string[];
  link?: string;
};

export const projects: Project[] = [
  {
    slug: "peermarket",
    title: "PeerMarket",
    tagline: "Reducing waste through safer student-to-student resale",
    disciplines: ["UI & UX", "Product Design"],
    year: "2024",
    coverColor: "#D6E8D0",
    featured: true,
    description:
      "A UX apprenticeship final project focused on research-driven design and intuitive user flows for a student-focused marketplace that reduces waste.",
    role: "UX Researcher & Designer",
    duration: "10 weeks",
    tools: ["Figma", "FigJam", "Maze"],
  },
  {
    slug: "depression-dashboard",
    title: "Depression Hotspots",
    tagline: "Visualizing mental health data for policymakers",
    disciplines: ["Data Visualization", "UI Design"],
    year: "2024",
    coverColor: "#E8D5C8",
    featured: true,
    description:
      "An interactive dashboard that visualizes how geographic and socioeconomic factors influence depression rates across North Carolina.",
    role: "Designer & Developer",
    duration: "6 weeks",
    tools: ["Figma", "D3.js", "React"],
  },
  {
    slug: "dceff-campaign",
    title: "DCEFF × Levi's",
    tagline: "Art direction for the world's largest environmental film festival",
    disciplines: ["Art Direction", "Branding"],
    year: "2023",
    coverColor: "#F5D6E0",
    featured: true,
    description:
      "Promotional designs for the DC Environmental Film Festival inspired by The Bluebird Man, themed Against the Current.",
    role: "Art Director",
    duration: "4 weeks",
    tools: ["Photoshop", "Illustrator", "InDesign"],
  },
  {
    slug: "skullcandy",
    title: "Skullcandy Campaign",
    tagline: "Bold visuals that express how music amplifies everyday experiences",
    disciplines: ["Art Direction", "Brand Marketing"],
    year: "2023",
    coverColor: "#F0D0C0",
    featured: false,
    description:
      "A creative advertising campaign using bold visuals and energetic typography to communicate the Skullcandy brand ethos.",
    role: "Art Director",
    duration: "3 weeks",
    tools: ["Photoshop", "Illustrator"],
  },
];

export const getFeaturedProjects = () => projects.filter((p) => p.featured);
export const getProjectBySlug = (slug: string) => projects.find((p) => p.slug === slug);
