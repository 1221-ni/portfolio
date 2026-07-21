
interface TimelineItem {
  title: string;
  subtitle: string;
  period: string;
  highlights: string[];
}

interface TimelineProps {
  items: TimelineItem[];
  icon?: "work" | "education";
}

export function Timeline({ items }: TimelineProps) {

  return (
    <div className="relative">
      {/* Vertical line */}
      <div className="absolute left-[19px] top-2 bottom-2 w-px bg-border hidden sm:block" />

      <div className="space-y-8">
        {items.map((item, idx) => (
          <div key={idx} className="relative pl-12 sm:pl-14">
            {/* Dot with icon above on mobile, dot on desktop */}
            <div className="absolute left-[11px] top-1.5 h-4 w-4 rounded-full border-2 border-primary bg-background" />

            <div>
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-3">
                <div>
                  <h3 className="font-semibold text-base">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.subtitle}</p>
                </div>
                <span className="text-xs text-muted-foreground font-mono whitespace-nowrap">
                  {item.period}
                </span>
              </div>
              <ul className="space-y-2">
                {item.highlights.map((h, i) => (
                  <li key={i} className="text-sm text-muted-foreground leading-relaxed flex gap-2">
                    <span className="text-primary/60 mt-1 shrink-0 select-none">—</span>
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
