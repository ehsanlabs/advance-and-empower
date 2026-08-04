import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type Lang = "en" | "ur";

type Dict = Record<string, { en: string; ur: string }>;

const dict: Dict = {
  "nav.home": { en: "Home", ur: "ہوم" },
  "nav.about": { en: "About", ur: "تعارف" },
  "nav.courses": { en: "Courses", ur: "کورسز" },
  "nav.freelancing": { en: "Freelancing", ur: "فری لانسنگ" },
  "nav.instructors": { en: "Instructors", ur: "اساتذہ" },
  "nav.success": { en: "Success Stories", ur: "کامیابی کی کہانیاں" },
  "nav.resources": { en: "Resources", ur: "وسائل" },
  "nav.blog": { en: "News & Blog", ur: "خبریں و بلاگ" },
  "nav.careers": { en: "Careers", ur: "روزگار" },
  "nav.gallery": { en: "Gallery", ur: "گیلری" },
  "nav.verify": { en: "Verify Certificate", ur: "سرٹیفکیٹ تصدیق" },
  "nav.contact": { en: "Contact", ur: "رابطہ" },
  "nav.more": { en: "More", ur: "مزید" },
  "cta.apply": { en: "Apply Now", ur: "ابھی اپلائی کریں" },
  "cta.signin": { en: "Sign In", ur: "سائن ان" },
  "cta.dashboard": { en: "Dashboard", ur: "ڈیش بورڈ" },
  "cta.explore": { en: "Explore Courses", ur: "کورسز دیکھیں" },
  "hero.badge": {
    en: "A Government of Punjab skills initiative",
    ur: "حکومتِ پنجاب کا ہنر مندی پروگرام",
  },
  "hero.title1": { en: "Learn skills that", ur: "ایسے ہنر سیکھیں جو" },
  "hero.title2": { en: "pay for a lifetime", ur: "زندگی بھر کام آئیں" },
  "hero.sub": {
    en: "Tamkeen is a fully funded advanced bootcamp and freelance training programme. Learn from working professionals, build a real portfolio and earn a verifiable certificate — at no cost.",
    ur: "تمکین ایک مکمل مالی معاونت یافتہ ایڈوانس بوٹ کیمپ اور فری لانس تربیتی پروگرام ہے۔ ماہرین سے سیکھیں، پورٹ فولیو بنائیں اور مفت مصدقہ سرٹیفکیٹ حاصل کریں۔",
  },
  "stat.learners": { en: "Learners trained", ur: "تربیت یافتہ طلبہ" },
  "stat.courses": { en: "Training tracks", ur: "تربیتی کورسز" },
  "stat.placement": { en: "Placement rate", ur: "روزگار کی شرح" },
  "stat.earned": { en: "Earned by graduates", ur: "فارغ التحصیل کی آمدن" },
  "section.featured": { en: "Featured programmes", ur: "نمایاں پروگرامز" },
  "section.featuredSub": {
    en: "Industry-designed tracks with live mentorship and a portfolio outcome.",
    ur: "صنعت کے مطابق کورسز، براہِ راست رہنمائی اور پورٹ فولیو کے ساتھ۔",
  },
  "footer.rights": { en: "All rights reserved.", ur: "جملہ حقوق محفوظ ہیں۔" },
  "footer.newsletter": { en: "Get cohort announcements", ur: "نئے کورسز کی اطلاع پائیں" },
  "footer.subscribe": { en: "Subscribe", ur: "سبسکرائب" },
  "common.email": { en: "Email address", ur: "ای میل" },
  "common.free": { en: "Free", ur: "مفت" },
  "common.weeks": { en: "weeks", ur: "ہفتے" },
  "lang.toggle": { en: "اردو", ur: "English" },
};

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: (k: string) => string; dir: "ltr" | "rtl" };

const I18nContext = createContext<Ctx | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    const stored = window.localStorage.getItem("tamkeen-lang");
    if (stored === "ur" || stored === "en") setLangState(stored);
  }, []);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    window.localStorage.setItem("tamkeen-lang", l);
  }, []);

  const dir: "ltr" | "rtl" = lang === "ur" ? "rtl" : "ltr";

  useEffect(() => {
    document.documentElement.setAttribute("dir", dir);
    document.documentElement.setAttribute("lang", lang);
  }, [dir, lang]);

  const t = useCallback((k: string) => dict[k]?.[lang] ?? dict[k]?.en ?? k, [lang]);

  const value = useMemo<Ctx>(() => ({ lang, setLang, t, dir }), [lang, setLang, t, dir]);
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside I18nProvider");
  return ctx;
}