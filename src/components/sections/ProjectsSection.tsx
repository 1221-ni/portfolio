import { useState } from "react";
import { useT } from "@/i18n";
import { AnimatedSection } from "../common/AnimatedSection";
import { ProjectCard } from "../common/ProjectCard";

export function ProjectsSection() {
  const t = useT();
  const [filter, setFilter] = useState("all");

  const filters = [
    { id: "all", label: t.projects.filters.all },
    { id: "ai", label: t.projects.filters.ai },
    { id: "competition", label: t.projects.filters.competition },
  ];

  const filteredProjects =
    filter === "all"
      ? t.projects.items
      : t.projects.items.filter((p) => p.category === filter);

  return (
    <section id="projects" className="py-24 border-t border-border">
      <div className="max-w-5xl mx-auto px-6">
        <AnimatedSection>
          <p className="text-sm text-muted-foreground mb-3 font-mono">/portfolio</p>
          <h2 className="text-3xl font-bold mb-10">{t.projects.title}</h2>
        </AnimatedSection>

        {/* Filter — simple text links */}
        <AnimatedSection className="mb-10">
          <div className="flex gap-6">
            {filters.map((f) => (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                className={`text-sm transition-colors ${
                  filter === f.id
                    ? "text-foreground font-medium border-b-2 border-primary pb-1"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </AnimatedSection>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <AnimatedSection key={project.title}>
              <ProjectCard
                title={project.title}
                description={project.description}
                techStack={project.techStack}
                image={project.image}
              />
            </AnimatedSection>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <p className="text-center text-muted-foreground py-20 text-sm">
            No entries in this category.
          </p>
        )}
      </div>
    </section>
  );
}
