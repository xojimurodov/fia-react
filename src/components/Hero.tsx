import React, { useEffect, useState } from "react";
import { useLanguage } from "../i18n/LanguageContext";
import { useCountUp, useOnScreen } from "./hooks";
import { TEAMS } from "../data/teams";
import { DRIVERS } from "../data/drivers";
import { CHAMPIONS_BY_YEAR } from "../data/champions";
import { LEGENDS } from "../data/legends";
import { CarPhoto } from "./CarPhoto";

const Stat: React.FC<{ value: number; label: string }> = ({ value, label }) => {
  const [ref, visible] = useOnScreen<HTMLDivElement>(0.5);
  const count = useCountUp(value, visible, 1200);
  return (
    <div ref={ref} className="hero-stat">
      <span className="hero-stat-num">{count}</span>
      <span className="hero-stat-label">{label}</span>
    </div>
  );
};

export const Hero: React.FC = () => {
  const { t } = useLanguage();
  const [armed, setArmed] = useState(false);
  const heroTeam = TEAMS[0];

  useEffect(() => {
    const id = setTimeout(() => setArmed(true), 150);
    return () => clearTimeout(id);
  }, []);

  const scrollToTeams = () =>
    document
      .getElementById("teams-section")
      ?.scrollIntoView({ behavior: "smooth" });

  return (
    <header id="hero" className={`hero ${armed ? "armed" : ""}`}>
      <div className="hero-bg-shape" aria-hidden="true" />

      <div className="hero-grid">
        <div className="hero-copy">
          <span className="hero-eyebrow eyebrow">{t.hero.eyebrow}</span>
          <h1 className="hero-title">
            <span className="l1">{t.hero.title1}</span>
            <span className="l2">{t.hero.title2}</span>
          </h1>
          <p className="hero-sub">{t.hero.subtitle}</p>

          <div className="hero-actions">
            <button className="btn-primary" onClick={scrollToTeams}>
              {t.hero.cta}
            </button>
            <span className="scroll-cue">
              <span className="bar" />
              {t.hero.scroll}
            </span>
          </div>

          <div className="hero-stats">
            <Stat value={TEAMS.length} label={t.hero.stat1} />
            <Stat value={DRIVERS.length} label={t.hero.stat2} />
            <Stat value={CHAMPIONS_BY_YEAR.length} label={t.hero.stat3} />
            <Stat value={LEGENDS.length + 4} label={t.hero.stat4} />
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-logo">
            <img
              src="/photos/logo.png"
              alt="Formula 1"
              className="hero-logo-img"
              draggable={false}
            />
          </div>
        </div>
      </div>
    </header>
  );
};
