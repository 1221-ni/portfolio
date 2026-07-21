interface SkillBarProps {
  name: string;
  proficiency: number;
}

export function SkillBar({ name, proficiency }: SkillBarProps) {
  return (
    <div className="mb-3">
      <div className="flex justify-between mb-1.5">
        <span className="text-sm">{name}</span>
        <span className="text-xs text-muted-foreground font-mono">{proficiency}%</span>
      </div>
      <div className="h-1.5 bg-muted">
        <div
          className="h-full bg-primary transition-all duration-1000 ease-out"
          style={{ width: `${proficiency}%` }}
        />
      </div>
    </div>
  );
}
