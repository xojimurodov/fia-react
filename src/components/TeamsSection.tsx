import React, { useMemo, useState } from "react";
import { useLanguage } from "../i18n/LanguageContext";
import { TEAMS } from "../data/teams";
import { getDriversByTeam } from "../data/drivers";
import { Reveal } from "./Reveal";
import { CarPhoto } from "./CarPhoto";

export const TeamsSection: React.FC<{ onOpenDriver: (id: string) => void }> = ({ onOpenDriver }) => {
  const { t, lang } = useLanguage();
  const [activeId, setActiveId] = useState(TEAMS[0].id);
  const active = useMemo(() => TEAMS.find((tm) => tm.id === activeId)!, [activeId]);
  const drivers = getDriversByTeam(active.id);

  return (
    <section className="section" id="teams-section">
      <Reveal>
        <span className="eyebrow">{t.teams.eyebrow}</span>
        <h2 className="title">{t.teams.title}</h2>
        <p className="lede">{t.teams.lede}</p>
      </Reveal>

      <Reveal delay={100}>
        <div className="team-tabs">
          {TEAMS.map((team) => (
            <button
              key={team.id}
              className={`team-tab ${team.id === activeId ? "active" : ""}`}
              style={{ "--tc": team.primary } as React.CSSProperties}
              onClick={() => setActiveId(team.id)}
            >
              <span className="dot" />
              {team.name}
            </button>
          ))}
        </div>
      </Reveal>

      <Reveal delay={160}>
        <div className="team-panel" style={{ "--tc": active.primary } as React.CSSProperties} key={active.id}>
          <div className="team-stage">
            <div className="team-stage-photo tilt-card">
              <CarPhoto teamId={active.id} teamName={active.name} primary={active.primary} />
            </div>
          </div>
          <div className="team-drivers">
            <div className="team-stage-name">{active.name}</div>
            <div className="team-stage-meta">
              {t.teams.base}: {active.base[lang]} · {t.teams.power}: {active.power} · {t.teams.founded}: {active.founded}
            </div>
            <div className="cap" style={{ marginTop: "1.4rem" }}>{t.teams.driversLabel}</div>
            {drivers.map((d) => (
              <div key={d.id} className="driver-card" style={{ "--tc": active.primary } as React.CSSProperties} onClick={() => onOpenDriver(d.id)}>
                <span className="dc-num">{d.number}</span>
                <div className="dc-body">
                  <div className="dc-name">{d.name}</div>
                  <div className="dc-meta">{d.titles > 0 ? `${d.titles} × ${t.trophies.titleWord}` : t.drivers.noTitles}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
};
