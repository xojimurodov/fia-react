import React, { useEffect, useState } from "react";

export const Loader: React.FC<{ onDone: () => void }> = ({ onDone }) => {
  const [stage, setStage] = useState(0);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const timers: number[] = [];
    for (let i = 1; i <= 5; i++) {
      timers.push(window.setTimeout(() => setStage(i), 260 + i * 260));
    }
    timers.push(
      window.setTimeout(() => {
        setStage(6);
      }, 260 + 5 * 260 + 420)
    );
    timers.push(
      window.setTimeout(() => {
        setHidden(true);
        onDone();
      }, 260 + 5 * 260 + 420 + 650)
    );
    return () => timers.forEach(clearTimeout);
  }, [onDone]);

  return (
    <div className={`loader ${hidden ? "loader-hide" : ""}`} aria-hidden={hidden}>
      <div className="loader-gantry">
        {[1, 2, 3, 4, 5].map((i) => (
          <span key={i} className={`loader-bulb ${stage >= i && stage < 6 ? "lit" : ""}`} />
        ))}
      </div>
      <div className="loader-word">GRID<span>/26</span></div>
    </div>
  );
};
