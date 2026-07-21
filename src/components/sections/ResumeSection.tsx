import { useState } from "react";
import { useT } from "@/i18n";
import { AnimatedSection } from "../common/AnimatedSection";
import { Timeline } from "../common/Timeline";
import { SkillBar } from "../common/SkillBar";
import { Download } from "lucide-react";

export function ResumeSection() {
  const t = useT();
  const [activeTab, setActiveTab] = useState<string>("work");

  const tabs = [
    { id: "work", label: t.resume.tabs.work },
    { id: "education", label: t.resume.tabs.education },
    { id: "skills", label: t.resume.tabs.skills },
    { id: "awards", label: t.resume.tabs.awards },
  ];

  const workItems = t.resume.jobs.map((j) => ({
    title: j.role,
    subtitle: j.company,
    period: j.period,
    highlights: j.highlights,
  }));

  const educationItems = [
    {
      title: `${t.resume.education.major} · ${t.resume.education.degree}`,
      subtitle: `${t.resume.education.school} — ${t.resume.education.faculty}`,
      period: t.resume.education.period,
      highlights: [t.resume.education.courses],
    },
  ];

  const skillCategories: Record<string, { label: string; keys: string[] }> = {
    language: { label: "编程语言 / Languages", keys: ["Python", "C / C++", "SQL"] },
    ai: { label: "AI / 大模型", keys: ["API 集成与调用", "Prompt Engineering", "多模态 AI 应用"] },
    tool: { label: "工具与平台 / Tools", keys: ["AI 辅助开发", "移动端开发 (Android)"] },
    security: { label: "网络安全 / Security", keys: ["渗透测试", "CTF / AWD 攻防"] },
  };

  return (
    <section id="resume" className="py-24 border-t border-border">
      <div className="max-w-3xl mx-auto px-6">
        <AnimatedSection>
          <p className="text-sm text-muted-foreground mb-3 font-mono">/resume</p>
          <div className="flex items-end justify-between mb-10">
            <h2 className="text-3xl font-bold">{t.resume.title}</h2>
            <a
              href="/portfolio/resume.pdf"
              download
              className="flex items-center gap-1.5 text-sm text-primary hover:underline"
            >
              <Download className="h-4 w-4" />
              PDF
            </a>
          </div>
        </AnimatedSection>

        {/* Tabs — underline style, not pill buttons */}
        <AnimatedSection className="mb-10">
          <div className="flex gap-0 border-b border-border overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-5 py-3 text-sm font-medium whitespace-nowrap transition-all border-b-2 -mb-px ${
                  activeTab === tab.id
                    ? "border-primary text-foreground"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </AnimatedSection>

        {/* Content */}
        <AnimatedSection key={activeTab}>
          {activeTab === "work" && <Timeline items={workItems} icon="work" />}
          {activeTab === "education" && <Timeline items={educationItems} icon="education" />}
          {activeTab === "skills" && (
            <div className="space-y-8">
              {Object.entries(skillCategories).map(([cat, { label, keys }]) => (
                <div key={cat}>
                  <p className="text-xs text-muted-foreground mb-4 font-mono">
                    {label}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-1">
                    {keys.map((name) => {
                      const skill = t.resume.skills.find((s) => s.name === name);
                      return (
                        <SkillBar
                          key={name}
                          name={name}
                          proficiency={skill?.proficiency ?? 50}
                        />
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
          {activeTab === "awards" && (
            <div className="space-y-3">
              {t.resume.awards.map((award, i) => (
                <div
                  key={i}
                  className="flex items-start gap-4 p-4 border-l-2 border-primary/30 hover:border-primary transition-colors"
                >
                  <span className="shrink-0 text-xs text-muted-foreground font-mono mt-1">
                    {(i + 1).toString().padStart(2, "0")}
                  </span>
                  <p className="text-sm leading-relaxed">{award}</p>
                </div>
              ))}
            </div>
          )}
        </AnimatedSection>
      </div>
    </section>
  );
}
