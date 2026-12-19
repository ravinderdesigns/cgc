import React from "react";

interface SlantedBorderProps {
  variant?: "left" | "right" | "subtle";
  stroke?: string;
  className?: string;
}

/**
 * Renders an unbroken 4-sided slanted outline via SVG
 * so clip-path never slices off the diagonal left/right borders.
 */
export function SlantedBorder({
  variant = "left",
  stroke = "#0755DB",
  className = "",
}: SlantedBorderProps) {
  const points =
    variant === "right"
      ? "0.5,0.5 91.5,0.5 99.5,99.5 8.5,99.5"
      : variant === "subtle"
      ? "4.5,0.5 99.5,0.5 95.5,99.5 0.5,99.5"
      : "8.5,0.5 99.5,0.5 91.5,99.5 0.5,99.5";

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    >
      <polygon
        points={points}
        fill="none"
        stroke={stroke}
        strokeWidth="2"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
