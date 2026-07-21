import { useLanguageContext } from "@/i18n";

export function LanguageToggle() {
  const { language, setLanguage } = useLanguageContext();

  return (
    <button
      onClick={() => setLanguage(language === "zh" ? "en" : "zh")}
      className="text-xs font-medium tracking-wider uppercase text-muted-foreground hover:text-foreground transition-colors px-2 py-1"
      aria-label={`Switch to ${language === "zh" ? "English" : "Chinese"}`}
    >
      {language === "zh" ? "EN" : "中"}
    </button>
  );
}
