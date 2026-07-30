import React, { useState } from "react";

interface DriverPhotoProps {
  driverId: string;
  name: string;
  primary: string;
  secondary: string;
  number: string;
}

export const DriverPhoto: React.FC<DriverPhotoProps> = ({
  driverId,
  name,
  primary,
  secondary,
  number,
}) => {
  const [failed, setFailed] = useState(false);

  const src = `/photos/drivers/${driverId}.jpg`;
  const initials = name
    .split(" ")
    .map((p) => p[0])
    .join("");

  if (failed) {
    return (
      <div
        className="photo-fallback"
        style={
          {
            "--p1": primary,
            "--p2": secondary,
          } as React.CSSProperties
        }
      >
        <span className="pf-number">{number}</span>
        <span className="pf-initials">{initials}</span>
        <span className="pf-hint">{src}</span>
      </div>
    );
  }

  return (
    <img
  className="driver-photo"
  src={src}
  alt={name}
  loading="lazy"
  draggable={false}
  onError={() => setFailed(true)}
  style={{
    width: "100%",
    height: "100%",
    display: "block",
    objectFit: "cover",
    objectPosition: "center top", // Показывает верхнюю часть, обрезает ноги
  }}
/>
  );
};