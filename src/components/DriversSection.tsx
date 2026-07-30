import React, { useMemo, useState } from "react";
import { useLanguage } from "../i18n/LanguageContext";
import { DRIVERS, FLAGS } from "../data/drivers";
import { TEAMS, getTeam } from "../data/teams";
import { DriverPhoto } from "./DriverPhoto";
import { Reveal } from "./Reveal";

export const DriversSection: React.FC<{ onOpenDriver: (id: string) => void }> = ({ onOpenDriver }) => {
  const { t } = useLanguage();
  const [filter, setFilter] = useState<string>("all");

  const list = useMemo(
    () => (filter === "all" ? DRIVERS : DRIVERS.filter((d) => d.teamId === filter)),
    [filter]
  );

  return (
    <section className="section" id="drivers-section">
      <Reveal>
        <span className="eyebrow">{t.drivers.eyebrow}</span>
        <h2 className="title">{t.drivers.title}</h2>
        <p className="lede">{t.drivers.lede}</p>
      </Reveal>

      <Reveal delay={80}>
        <div className="team-tabs">
          <button className={`team-tab ${filter === "all" ? "active" : ""}`} onClick={() => setFilter("all")}>
            {t.drivers.filterAll}
          </button>
          {TEAMS.map((team) => (
            <button
              key={team.id}
              className={`team-tab ${filter === team.id ? "active" : ""}`}
              style={{ "--tc": team.primary } as React.CSSProperties}
              onClick={() => setFilter(team.id)}
            >
              <span className="dot" />
              {team.name}
            </button>
          ))}
        </div>
      </Reveal>

      <div className="drivers-grid" key={filter}>
        {list.map((d, i) => {
          const team = getTeam(d.teamId);
          return (
            <div
              key={d.id}
              className="driver-tile"
              style={{ "--tc": team.primary, animationDelay: `${i * 45}ms` } as React.CSSProperties}
              onClick={() => onOpenDriver(d.id)}
            >
              <DriverPhoto driverId={d.id} name={d.name} primary={team.primary} secondary={team.secondary} number={d.number} />
              <div className="driver-tile-info">
                <div className="dt-flag">{FLAGS[d.nationality]}</div>
                <div className="dt-name">{d.name}</div>
                <div className="dt-team">{team.name}</div>
                {d.titles > 0 && <div className="dt-badge">🏆 × {d.titles}</div>}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
