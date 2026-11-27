import React from "react";
import Link from "next/link";
import { HiOutlineArrowLeft } from "react-icons/hi2";
import SectionHeading from "./SectionHeading";
import ProjectCard from "./ProjectCard";
import { projectsData, ProjectCategory } from "@/data/projects";

type ActiveCategory = "all" | ProjectCategory;

interface ProjectsArchiveProps {
  activeCategory: ActiveCategory;
}

const TABS: { id: ActiveCategory; label: string; href: string }[] = [
  { id: "all", label: "All", href: "/projects" },
  {
    id: "fullstack",
    label: "Full Stack",
    href: "/projects/category/fullstack",
  },
  { id: "frontend", label: "Frontend", href: "/projects/category/frontend" },
];

const COPY: Record<ActiveCategory, { title: string; subtitle: string }> = {
  all: {
    title: "All Projects",
    subtitle:
      "The complete archive — full stack platforms and frontend experiments, all in one place.",
  },
  fullstack: {
    title: "Full Stack Projects",
    subtitle:
      "End-to-end products with authenticated APIs, databases and production deployments.",
  },
  frontend: {
    title: "Frontend Projects",
    subtitle:
      "Interface-focused builds with responsive layouts, API data and polished interactions.",
  },
};

export default function ProjectsArchive({ activeCategory }: ProjectsArchiveProps) {
  const filteredProjects = projectsData.filter((project) =>
    activeCategory === "all" ? true : project.category === activeCategory,
  );

  const { title, subtitle } = COPY[activeCategory];

  return (
    <section className="py-20 md:py-28 relative section-dimmer min-h-[70vh]">
      <div className="max-w-280 mx-auto px-6 relative z-10">
        {/* Back to homepage */}
        <div className="mb-8">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-sm font-semibold text-muted hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue rounded-lg py-1 px-2 -ml-2 group"
          >
            <HiOutlineArrowLeft className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-1" />
            <span>Back to home</span>
          </Link>
        </div>

        <SectionHeading eyebrow="Projects" title={title} subtitle={subtitle} />

        {/* Category navigation — each category has its own route */}
        <nav
          aria-label="Project categories"
          className="flex justify-center mb-10 sm:mb-12"
        >
          <div className="inline-flex items-center p-1.5 rounded-2xl bg-raised border border-line shadow-lg backdrop-blur-md gap-1 flex-wrap justify-center">
            {TABS.map((tab) => {
              const isActive = activeCategory === tab.id;
              const count =
                tab.id === "all"
                  ? projectsData.length
                  : projectsData.filter((p) => p.category === tab.id).length;

              return (
                <Link
                  key={tab.id}
                  href={tab.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`inline-flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue ${
                    isActive
                      ? "text-white bg-linear-to-r from-blue to-soft-blue shadow-md shadow-blue/25"
                      : "text-muted hover:text-text hover:bg-white/5"
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`text-[10px] sm:text-[11px] px-1.5 py-0.5 rounded-full font-bold transition-colors ${
                      isActive
                        ? "bg-white/20 text-white"
                        : "bg-surface border border-line text-muted"
                    }`}
                  >
                    {count}
                  </span>
                </Link>
              );
            })}
          </div>
        </nav>

        {/* Full, uncapped list of projects */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-8">
          {filteredProjects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </div>

        <p className="mt-12 text-center text-sm text-muted">
          Showing all {filteredProjects.length}{" "}
          {filteredProjects.length === 1 ? "project" : "projects"}
        </p>
      </div>
    </section>
  );
}
