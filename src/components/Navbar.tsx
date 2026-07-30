import React, { useEffect, useState } from "react";
import { useLanguage } from "../i18n/LanguageContext";
import { LanguageSwitcher } from "./LanguageSwitcher";

const SECTIONS = ["teams", "drivers", "circuits", "trophies", "evolution", "sponsors"] as const;

export const Navbar: React.FC = () => {
  const { t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="brand" onClick={() => go("hero")}>
        GRID<span>/26</span>
      </div>

      <div className={`nav-links ${open ? "open" : ""}`}>
        {SECTIONS.map((s) => (
          <button key={s} onClick={() => go(`${s}-section`)}>
            {(t.nav as Record<string, string>)[s]}
          </button>
        ))}
      </div>

      <div className="nav-right">
        <LanguageSwitcher />
        <button className="burger" onClick={() => setOpen((o) => !o)} aria-label="menu">
          <span /><span /><span />
        </button>
      </div>
    </nav>
  );
};
