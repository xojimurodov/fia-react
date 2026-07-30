import React, { useState } from "react";
import { useLanguage } from "../i18n/LanguageContext";
import { DRIVERS, FLAGS } from "../data/drivers";
import { getTeam } from "../data/teams";
import { LEGENDS } from "../data/legends";
import { CHAMPIONS_BY_YEAR, decadeOf } from "../data/champions";
import { useCountUp, useOnScreen } from "./hooks";
import { Reveal } from "./Reveal";
import TrophyPhoto from "./TrophyPhoto";

interface Combined {
  id: string;
  name: string;
  flag: string;
  color: string;
  titles: number;
  titleYears: number[];
  active: boolean;
  driverId?: string;
  subtitle: string;
  bio: string;
}

const ChampRow: React.FC<{ item: Combined; lang: "ru" | "uz" | "en"; onOpen: () => void; t: any }> = ({ item, onOpen, t }) => {
  const [ref, visible] = useOnScreen<HTMLDivElement>(0.4);
  const count = useCountUp(item.titles, visible, 1000);
  const [expanded, setExpanded] = useState(false);
  const max = 7;

  return (
    <div
      ref={ref}
      className={`champ-row ${expanded ? "expanded" : ""}`}
      style={{ "--cc": item.color } as React.CSSProperties}
      onClick={() => (item.driverId ? onOpen() : setExpanded((e) => !e))}
    >
      <div className="champ-main">
        <div className="champ-flag">{item.flag}</div>
        <div className="champ-name">
          {item.name}
          <span className="champ-team">{item.subtitle} · {item.active ? t.trophies.active : t.trophies.retired}</span>
        </div>
        <div className="champ-bar-wrap">
          <div className="champ-bar" style={{ width: visible ? `${(item.titles / max) * 100}%` : "0%" }} />
        </div>
        <div className="champ-count">
          <span className="num">{count}</span>
          <span className="label">{t.trophies.titleWord}</span>
        </div>
      </div>
      {expanded && <div className="champ-bio">{item.bio}</div>}
    </div>
  );
};

export const TrophiesSection: React.FC<{ onOpenDriver: (id: string) => void }> = ({ onOpenDriver }) => {
  const { t, lang } = useLanguage();
  const [showAllYears, setShowAllYears] = useState(false);

  const activeChampions: Combined[] = DRIVERS.filter((d) => d.titles > 0).map((d) => {
    const team = getTeam(d.teamId);
    return {
      id: d.id, name: d.name, flag: FLAGS[d.nationality], color: team.primary,
      titles: d.titles, titleYears: d.titleYears, active: true, driverId: d.id,
      subtitle: team.name, bio: d.bio[lang],
    };
  });

  const legendChampions: Combined[] = LEGENDS.map((l) => ({
    id: l.id, name: l.name, flag: l.flag, color: l.color,
    titles: l.titles, titleYears: l.titleYears, active: false,
    subtitle: l.lastTeam, bio: l.bio[lang],
  }));

  const combined = [...activeChampions, ...legendChampions].sort((a, b) => b.titles - a.titles);

  const decades = Array.from(new Set(CHAMPIONS_BY_YEAR.map((c) => decadeOf(c.year)))).sort((a, b) => b - a);
  const visibleDecades = showAllYears ? decades : decades.slice(0, 3);

  return (
    <section className="section" id="trophies-section">
      <Reveal>
        <span className="eyebrow">{t.trophies.eyebrow}</span>
        <h2 className="title">{t.trophies.title}</h2>
        <p className="lede">{t.trophies.lede}</p>
      </Reveal>

      <Reveal delay={60}>
        <div className="trophy-photo-wrap">
          <TrophyPhoto />
        </div>
      </Reveal>

      <div className="champ-list">
        {combined.map((c) => (
          <ChampRow key={c.id} item={c} lang={lang} onOpen={() => c.driverId && onOpenDriver(c.driverId)} t={t} />
        ))}
      </div>

      <Reveal delay={100} className="by-year-block">
        <span className="eyebrow">{t.trophies.byYearTitle}</span>
        <p className="lede">{t.trophies.byYearLede}</p>

        {visibleDecades.map((dec) => (
          <div className="decade-block" key={dec}>
            <div className="decade-label">{dec}s</div>
            <div className="year-grid">
              {CHAMPIONS_BY_YEAR.filter((c) => decadeOf(c.year) === dec).map((c) => (
                <div className="year-card" key={c.year}>
                  <div className="year-num">{c.year}</div>
                  <div className="year-driver">{c.driver}</div>
                  <div className="year-team">{c.team}</div>
                </div>
              ))}
            </div>
          </div>
        ))}

        {!showAllYears && (
          <button className="btn-outline" onClick={() => setShowAllYears(true)}>
            {lang === "ru" ? "Показать все годы" : lang === "uz" ? "Barcha yillarni ko‘rsatish" : "Show all years"}
          </button>
        )}
      </Reveal>
    </section>
  );
};
