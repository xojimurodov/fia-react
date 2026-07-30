import React from "react";
import { useLanguage } from "../i18n/LanguageContext";
import { getDriver, FLAGS, COUNTRY_NAMES } from "../data/drivers";
import { getTeam } from "../data/teams";
import { DriverPhoto } from "./DriverPhoto";
import { CarPhoto } from "./CarPhoto";
import { useCountUp } from "./hooks";

export const DriverModal: React.FC<{ driverId: string | null; onClose: () => void }> = ({ driverId, onClose }) => {
  const { t, lang } = useLanguage();
  const driver = driverId ? getDriver(driverId) : undefined;
  const team = driver ? getTeam(driver.teamId) : undefined;
  const open = !!driver;
  const titleCount = useCountUp(driver?.titles ?? 0, open, 700);

  return (
    <div className={`drawer-shell ${open ? "open" : ""}`} aria-hidden={!open}>
      <div className="drawer-backdrop" onClick={onClose} />
      <aside className="drawer-panel" style={{ "--dc": team?.primary ?? "#E10600" } as React.CSSProperties}>
        {driver && team && (
          <>
            <button className="drawer-close" onClick={onClose}>{t.drivers.close} ✕</button>

            <div className="drawer-portrait">
              <DriverPhoto driverId={driver.id} name={driver.name} primary={team.primary} secondary={team.secondary} number={driver.number} />
            </div>

            <div className="drawer-number">{driver.number}</div>
            <h3 className="drawer-name">{driver.name}</h3>
            <div className="drawer-team">{team.name}</div>

            <p className="drawer-bio">{driver.bio[lang]}</p>

            <div className="drawer-row">
              <span className="k">{t.drivers.nationality}</span>
              <span className="v">{FLAGS[driver.nationality]} {COUNTRY_NAMES[lang][driver.nationality]}</span>
            </div>
            <div className="drawer-row">
              <span className="k">{t.drivers.born}</span>
              <span className="v">{driver.born.year} · {driver.born.place[lang]}</span>
            </div>
            <div className="drawer-row">
              <span className="k">{t.drivers.team}</span>
              <span className="v">{team.name} · {team.power}</span>
            </div>

            <div className="drawer-titles">
              <span className="big-num">{titleCount}</span>
              <span className="big-label">{t.drivers.titles}</span>
            </div>
            {driver.titles > 0 ? (
              <div className="drawer-row">
                <span className="k">{t.drivers.years}</span>
                <span className="v">{driver.titleYears.join(", ")}</span>
              </div>
            ) : (
              <div className="drawer-note">{t.drivers.noTitles}</div>
            )}

            <div className="drawer-car">
              <CarPhoto teamId={team.id} teamName={team.name} primary={team.primary} />
            </div>
          </>
        )}
      </aside>
    </div>
  );
};
