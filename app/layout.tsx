import type { Metadata } from "next";
import "./globals.css";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { CustomCursor } from "@/components/ui/CustomCursor";

export const metadata: Metadata = {
  title: "Sanjana Nukala — UX Engineer & Product Designer",
  description: "I design and build intuitive, polished digital products that blend storytelling with strategy.",
  openGraph: {
    title: "Sanjana Nukala — UX Engineer & Product Designer",
    description: "I design and build intuitive, polished digital products that blend storytelling with strategy.",
    url: "https://sanjananukal.com",
    siteName: "Sanjana Nukala",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <CustomCursor />
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
