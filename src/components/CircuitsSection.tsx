import React, { useMemo, useState } from "react";
import { useLanguage } from "../i18n/LanguageContext";
import { CIRCUITS } from "../data/circuits";
import { Reveal } from "./Reveal";

export const CircuitsSection: React.FC = () => {
  const { t, lang } = useLanguage();
  const [activeId, setActiveId] = useState(CIRCUITS[0].id);
  const active = useMemo(() => CIRCUITS.find((c) => c.id === activeId)!, [activeId]);

  return (
    <section className="section" id="circuits-section">
      <Reveal>
        <span className="eyebrow">{t.circuits.eyebrow}</span>
        <h2 className="title">{t.circuits.title}</h2>
        <p className="lede">{t.circuits.lede}</p>
      </Reveal>

      <Reveal delay={100}>
        <div className="map-wrap">
          <div className="map-grid-bg" aria-hidden="true" />
          {CIRCUITS.map((c) => (
            <button
              key={c.id}
              className={`map-pin ${c.id === activeId ? "active" : ""}`}
              style={{ left: `${c.x}%`, top: `${c.y}%` }}
              onClick={() => setActiveId(c.id)}
              title={c.name}
            >
              <span className="pin-dot" />
              <span className="pin-label">{c.city[lang]}</span>
            </button>
          ))}
        </div>
      </Reveal>

      <Reveal delay={160}>
        <div className="circuit-card" key={active.id}>
          <div className="circuit-flat">
            <svg viewBox="0 0 110 90" className="circuit-outline">
              <path d={active.path} className="circuit-ghost" />
              <path d={active.path} className="circuit-line" />
            </svg>
          </div>
          <div className="circuit-info">
            <div className="circuit-name">{active.name}</div>
            <div className="circuit-place">{active.city[lang]}, {active.country[lang]}</div>
            <div className="circuit-stats">
              <div><span className="k">{t.circuits.length}</span><span className="v">{active.length}</span></div>
              <div><span className="k">{t.circuits.corners}</span><span className="v">{active.corners}</span></div>
              <div><span className="k">{t.circuits.firstHeld}</span><span className="v">{active.firstHeld}</span></div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
};
