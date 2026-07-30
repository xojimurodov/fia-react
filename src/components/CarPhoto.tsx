import React, { useState } from "react";

interface CarPhotoProps {
  teamId: string;
  teamName: string;
  primary: string;
}

export const CarPhoto: React.FC<CarPhotoProps> = ({
  teamId,
  teamName,
  primary,
}) => {
  const [failed, setFailed] = useState(false);

  const src = `/photos/cars/${teamId}.jpg`;

  if (failed) {
    return (
      <div
        className="photo-fallback car-fallback"
        style={{ "--p1": primary } as React.CSSProperties}
      >
        <span className="pf-car-icon">🏎️</span>
        <span className="pf-team">{teamName}</span>
        <span className="pf-hint">{src}</span>
      </div>
    );
  }

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
      }}
    >
      <img
        src={src}
        alt={`${teamName} car`}
        loading="lazy"
        draggable={false}
        onError={() => setFailed(true)}
        style={{
          maxWidth: "85%",   // уменьши до 80%, если нужно еще меньше
          maxHeight: "85%",
          width: "auto",
          height: "auto",
          objectFit: "contain",
          display: "block",
        }}
      />
    </div>
  );
}