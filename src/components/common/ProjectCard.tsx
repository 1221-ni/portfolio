interface ProjectCardProps {
  title: string;
  description: string;
  techStack: string[];
  image: string;
}

export function ProjectCard({ title, description, techStack, image }: ProjectCardProps) {
  return (
    <div className="group border border-border bg-card hover:border-primary/30 transition-all duration-300">
      {/* Image */}
      <div className="aspect-[16/10] overflow-hidden bg-muted border-b border-border">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
          loading="lazy"
        />
      </div>
      {/* Content */}
      <div className="p-6">
        <h3 className="font-semibold text-lg mb-3">{title}</h3>
        <p className="text-sm text-muted-foreground leading-relaxed mb-5">
          {description}
        </p>
        <div className="flex flex-wrap gap-1.5">
          {techStack.map((tech) => (
            <span
              key={tech}
              className="inline-block text-xs px-2.5 py-1 bg-muted text-muted-foreground border border-border"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
