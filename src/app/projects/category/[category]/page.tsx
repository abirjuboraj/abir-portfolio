import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProjectsArchive from "@/components/ProjectsArchive";
import { ProjectCategory } from "@/data/projects";

interface PageProps {
  params: Promise<{ category: string }>;
}

const CATEGORY_COPY: Record<
  ProjectCategory,
  { title: string; description: string }
> = {
  fullstack: {
    title: "Full Stack Projects",
    description:
      "End-to-end platforms with authenticated APIs, databases and production deployments by Md. Abir Hossen.",
  },
  frontend: {
    title: "Frontend Projects",
    description:
      "Responsive interface-focused builds with API data and polished interactions by Md. Abir Hossen.",
  },
};

const isProjectCategory = (value: string): value is ProjectCategory =>
  value === "fullstack" || value === "frontend";

export function generateStaticParams() {
  return Object.keys(CATEGORY_COPY).map((category) => ({ category }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { category } = await params;

  if (!isProjectCategory(category)) {
    return { title: "Project Category Not Found" };
  }

  const { title, description } = CATEGORY_COPY[category];

  return {
    title,
    description,
    alternates: { canonical: `/projects/category/${category}` },
    openGraph: {
      title: `${title} | Md. Abir Hossen`,
      description,
      type: "website",
      url: `/projects/category/${category}`,
    },
  };
}

export default async function ProjectCategoryPage({ params }: PageProps) {
  const { category } = await params;

  if (!isProjectCategory(category)) {
    notFound();
  }

  return <ProjectsArchive activeCategory={category} />;
}
