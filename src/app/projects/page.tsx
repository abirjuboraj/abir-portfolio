import type { Metadata } from "next";
import ProjectsArchive from "@/components/ProjectsArchive";

export const metadata: Metadata = {
  title: "All Projects",
  description:
    "Browse the complete project archive of Md. Abir Hossen — full stack platforms, frontend apps and experiments built with Next.js, React and TypeScript.",
  alternates: { canonical: "/projects" },
  openGraph: {
    title: "All Projects | Md. Abir Hossen",
    description:
      "Full stack platforms and frontend builds by Md. Abir Hossen, a MERN Stack Developer.",
    type: "website",
    url: "/projects",
  },
};

export default function ProjectsPage() {
  return <ProjectsArchive activeCategory="all" />;
}
