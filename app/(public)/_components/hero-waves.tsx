import { useId } from "react";

// Each ridge defines both the silhouette and the contour lines beneath it.
const layers = [
  {
    curve:
      "M0 85 C120 85 210 205 380 205 S680 335 870 253 S1190 390 1395 143 Q1510 38 1600 79",
    color: "#f39a55",
    tint: 0.15,
    spacing: 3.5,
  },
  {
    curve:
      "M0 220 C90 201 159 104 245 104 C373 104 432 315 670 306 S1010 245 1160 223 S1320 74 1600 179",
    color: "#f58b42",
    tint: 0.27,
    spacing: 2.5,
  },
  {
    curve:
      "M0 220 C285 220 444 317 750 320 S1090 285 1197 166 C1350 49 1401 308 1600 300",
    color: "#f58436",
    tint: 0.44,
    spacing: 2.7,
  },
  {
    curve:
      "M0 380 C160 380 238 204 377 204 S596 441 805 420 S1350 380 1600 202",
    color: "#ff812c",
    tint: 0.62,
    spacing: 3.9,
  },
  {
    curve:
      "M0 296 C135 307 211 398 447 398 S920 530 1100 391 S1340 211 1515 352 Q1560 390 1600 395",
    color: "#ef5011",
    tint: 0.81,
    spacing: 2.9,
  },
  {
    curve:
      "M0 368 C220 421 324 530 702 530 S1120 560 1300 499 S1510 355 1600 318",
    color: "#ce4008",
    tint: 0.7,
    spacing: 2.6,
  },
];

export function HeroWaves() {
  const id = useId();
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1600 560"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-x-0 -top-[85px] -z-10 h-[calc(100%+85px)] w-full mask-[linear-gradient(transparent,black_12%_85%,transparent)] min-[551px]:-top-[135px] min-[551px]:h-[calc(100%+135px)] dark:opacity-65"
    >
      <defs>
        <linearGradient id={id + "-fade"}>
          <stop stopColor="white" />
          <stop offset=".18" stopColor="white" stopOpacity=".88" />
          <stop offset=".44" stopColor="white" stopOpacity="0" />
          <stop offset=".56" stopColor="white" stopOpacity="0" />
          <stop offset=".82" stopColor="white" stopOpacity=".88" />
          <stop offset="1" stopColor="white" />
        </linearGradient>
        <mask id={id + "-edges"}>
          <rect width="1600" height="560" fill={`url(#${id}-fade)`} />
        </mask>
      </defs>
      <g mask={`url(#${id}-edges)`}>
        {layers.map(({ curve, color, tint, spacing }, index) => {
          const key = `${id}-wave-${index}`;
          return (
            <g key={key}>
              <defs>
                <linearGradient id={key} x2="0" y2="1">
                  <stop stopColor={color} stopOpacity={tint} />
                  <stop offset=".9" stopColor={color} stopOpacity="0" />
                </linearGradient>
                <path
                  id={key + "-ridge"}
                  d={curve}
                  fill="none"
                  stroke={index >= 4 ? "#b93908" : color}
                  strokeWidth=".85"
                />
                <g id={key + "-lines"}>
                  {Array.from({ length: 10 }, (_, i) => (
                    <use key={i} href={`#${key}-ridge`} y={i * spacing} />
                  ))}
                </g>
              </defs>
              <path d={curve + " V560 H0 Z"} fill="var(--background)" />
              <path d={curve + " V560 H0 Z"} fill={`url(#${key})`} />
              {Array.from({ length: 10 }, (_, i) => (
                <use
                  key={i}
                  href={`#${key}-lines`}
                  y={i * spacing * 10}
                  opacity={0.55 * (1 - i / 10) ** 1.6}
                />
              ))}
            </g>
          );
        })}
      </g>
    </svg>
  );
}
