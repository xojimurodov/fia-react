import React, { useState } from "react";
import { useLanguage } from "../i18n/LanguageContext";
import { Reveal } from "./Reveal";

export const EvolutionSection: React.FC = () => {
  const { t } = useLanguage();
  const [side, setSide] = useState<"before" | "after">("after");

  return (
    <section className="section dark" id="evolution-section">
      <Reveal>
        <span className="eyebrow">{t.evolution.eyebrow}</span>
        <h2 className="title">{t.evolution.title}</h2>
        <p className="lede">{t.evolution.lede}</p>
      </Reveal>

      <Reveal delay={100}>
        <div className="evo-toggle">
          <button className={side === "before" ? "active" : ""} onClick={() => setSide("before")}>{t.evolution.before}</button>
          <div className="evo-toggle-track"><div className={`evo-toggle-thumb ${side}`} /></div>
          <button className={side === "after" ? "active" : ""} onClick={() => setSide("after")}>{t.evolution.after}</button>
        </div>

        <div className="evo-table">
          {t.evolution.rows.map((row: { label: string; before: string; after: string }, i: number) => (
            <div className="evo-row" key={i} style={{ animationDelay: `${i * 70}ms` }}>
              <span className="evo-label">{row.label}</span>
              <span className={`evo-value ${side === "before" ? "highlight" : ""}`}>{row.before}</span>
              <span className={`evo-value ${side === "after" ? "highlight" : ""}`}>{row.after}</span>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
};
