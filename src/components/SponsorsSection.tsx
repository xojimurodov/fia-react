import React from "react";
import { useLanguage } from "../i18n/LanguageContext";
import { SPONSORS } from "../data/sponsors";
import { Reveal } from "./Reveal";

export const SponsorsSection: React.FC = () => {
  const { t } = useLanguage();
  const loop = [...SPONSORS, ...SPONSORS];

  return (
    <section className="section" id="sponsors-section">
      <Reveal>
        <span className="eyebrow">{t.sponsors.eyebrow}</span>
        <h2 className="title">{t.sponsors.title}</h2>
        <p className="lede">{t.sponsors.lede}</p>
      </Reveal>

      <div className="marquee">
        <div className="marquee-track">
          {loop.map((s, i) => (
            <div className="sponsor-badge" key={i}>
              <span className="sponsor-name">{s.name}</span>
              <span className="sponsor-cat">{s.category}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
