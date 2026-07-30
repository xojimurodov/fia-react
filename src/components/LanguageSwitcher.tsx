import React, { useEffect, useRef, useState } from "react";
import { Lang, LANGS } from "../i18n/translations";
import { useLanguage } from "../i18n/LanguageContext";

const LANG_META: Record<Lang, { flag: string; label: string }> = {
  ru: { flag: "🇷🇺", label: "Русский" },
  uz: { flag: "🇺🇿", label: "O‘zbekcha" },
  en: { flag: "🇬🇧", label: "English" },
};

export const LanguageSwitcher: React.FC = () => {
  const { lang, setLang } = useLanguage();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <div className="lang-dropdown" ref={ref}>
      <button className="lang-current" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
        <span className="lang-flag">{LANG_META[lang].flag}</span>
        <span className="lang-code">{lang.toUpperCase()}</span>
        <svg className={`lang-chevron ${open ? "up" : ""}`} width="10" height="6" viewBox="0 0 10 6" fill="none">
          <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      <div className={`lang-menu ${open ? "open" : ""}`}>
        {LANGS.map((l) => (
          <button
            key={l}
            className={`lang-option ${l === lang ? "active" : ""}`}
            onClick={() => { setLang(l); setOpen(false); }}
          >
            <span className="lang-flag">{LANG_META[l].flag}</span>
            <span>{LANG_META[l].label}</span>
            {l === lang && <span className="lang-check">✓</span>}
          </button>
        ))}
      </div>
    </div>
  );
};
