import { useLanguageContext } from "./LanguageContext";

export function useT() {
  const { t } = useLanguageContext();
  return t;
}

export { useLanguageContext } from "./LanguageContext";
export type { Language } from "./LanguageContext";
