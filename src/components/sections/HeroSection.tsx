import { useT } from "@/i18n";
import { AnimatedSection } from "../common/AnimatedSection";
import { Button } from "@/components/ui/button";
import { Mail, Phone, Download, ArrowDown } from "lucide-react";

export function HeroSection() {
  const t = useT();

  return (
    <section
      id="hero"
      className="min-h-dvh flex items-center pt-16"
    >
      <div className="max-w-6xl mx-auto px-6 py-20 w-full">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          {/* Text side — keeps left-alignment, more breathing room */}
          <AnimatedSection className="flex-1">
            <p className="text-sm text-muted-foreground mb-6 italic">
              {t.hero.greeting}
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 tracking-tight text-foreground">
              {t.hero.name}
            </h1>
            <div className="h-1 w-16 bg-primary mb-6" />
            <p className="text-xl sm:text-2xl font-medium text-foreground/80 mb-4">
              {t.hero.role}
            </p>
            <p className="text-muted-foreground text-base leading-relaxed mb-10 max-w-lg">
              {t.hero.tagline}
            </p>

            <div className="flex flex-wrap gap-3">
              <a href="/portfolio/resume.pdf" download>
                <Button size="lg" className="rounded-md gap-2">
                  <Download className="h-4 w-4" />
                  {t.hero.downloadResume}
                </Button>
              </a>
              <a href="#contact">
                <Button size="lg" variant="outline" className="rounded-md">
                  {t.hero.contactMe}
                </Button>
              </a>
            </div>

            {/* Contact line — subtle, no icons in circles */}
            <div className="flex flex-wrap gap-x-8 gap-y-2 mt-10 text-sm text-muted-foreground border-t border-border pt-6">
              <a
                href="mailto:1842698693@qq.com"
                className="flex items-center gap-2 hover:text-primary transition-colors"
              >
                <Mail className="h-3.5 w-3.5" />
                1842698693@qq.com
              </a>
              <span className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5" />
                15538078258
              </span>
            </div>
          </AnimatedSection>

          {/* Avatar side — cleaner frame */}
          <AnimatedSection className="shrink-0">
            <div className="relative">
              <div className="w-60 h-60 sm:w-72 sm:h-72 overflow-hidden border-2 border-border">
                <img
                  src="/portfolio/images/avatar.jpg"
                  alt={t.hero.name}
                  className="w-full h-full object-cover grayscale-[20%]"
                  width="288"
                  height="288"
                />
              </div>
              {/* Subtle offset accent block */}
              <div className="absolute -bottom-3 -right-3 w-full h-full border-2 border-primary/30 -z-10" />
            </div>
          </AnimatedSection>
        </div>

        {/* Scroll indicator */}
        <div className="text-center mt-20">
          <a href="#resume" className="inline-flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
            <span className="text-xs tracking-widest uppercase">Scroll</span>
            <ArrowDown className="h-4 w-4 animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  );
}
