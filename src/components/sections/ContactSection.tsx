import { useState } from "react";
import { useT } from "@/i18n";
import { AnimatedSection } from "../common/AnimatedSection";
import { Mail, Phone, MapPin, Copy, Check } from "lucide-react";

export function ContactSection() {
  const t = useT();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    await navigator.clipboard.writeText("1842698693@qq.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="py-24 border-t border-border">
      <div className="max-w-5xl mx-auto px-6">
        <AnimatedSection>
          <p className="text-sm text-muted-foreground mb-3 font-mono">/contact</p>
          <h2 className="text-3xl font-bold mb-16">{t.contact.title}</h2>
        </AnimatedSection>

        <AnimatedSection>
          {/* Asymmetric layout: large email card + stacked phone/location */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
            {/* Email — spans 3 cols, the primary contact method */}
            <div className="lg:col-span-3 border border-border p-8 flex flex-col justify-between min-h-[200px]">
              <div>
                <Mail className="h-5 w-5 text-primary mb-6" />
                <p className="text-xs text-muted-foreground mb-3 font-mono">{t.contact.email}</p>
                <a
                  href="mailto:1842698693@qq.com"
                  className="text-xl font-medium hover:text-primary transition-colors break-all"
                >
                  1842698693@qq.com
                </a>
              </div>
              <button
                onClick={handleCopyEmail}
                className="mt-6 flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors group"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-primary" />
                    <span className="text-primary">{t.contact.emailCopied}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 group-hover:text-foreground transition-colors" />
                    {t.contact.copyEmail}
                  </>
                )}
              </button>
            </div>

            {/* Phone + Location — stacked in remaining 2 cols */}
            <div className="lg:col-span-2 flex flex-col gap-4">
              <div className="border border-border p-6 flex-1">
                <Phone className="h-5 w-5 text-primary mb-4" />
                <p className="text-xs text-muted-foreground mb-2 font-mono">{t.contact.phone}</p>
                <a href="tel:15538078258" className="text-base font-medium hover:text-primary transition-colors">
                  15538078258
                </a>
              </div>
              <div className="border border-border p-6 flex-1">
                <MapPin className="h-5 w-5 text-primary mb-4" />
                <p className="text-xs text-muted-foreground mb-2 font-mono">{t.contact.location}</p>
                <span className="text-base font-medium">{t.contact.locationValue}</span>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
