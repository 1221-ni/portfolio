import { ChevronUp } from "lucide-react";
import { useState, useEffect } from "react";

export function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed bottom-6 right-6 z-40 h-9 w-9 border border-border bg-background text-muted-foreground hover:text-foreground hover:border-foreground flex items-center justify-center transition-all"
      aria-label="Scroll to top"
    >
      <ChevronUp className="h-4 w-4" />
    </button>
  );
}
