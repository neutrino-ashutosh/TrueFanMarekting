import type { CSSProperties } from "react";

type Props = {
  src: string;
  alt: string;
  /** Image height. Width follows the image's own proportions. */
  height: string;
  /** Seconds for one full loop. Higher is slower. */
  seconds?: number;
  reverse?: boolean;
};

/**
 * Endless horizontal loop. The image is repeated in two identical groups and the
 * track slides by exactly one group, then restarts, so the join is invisible.
 * Pure CSS: no JavaScript, pauses on hover, and stands still for people who
 * have "reduce motion" switched on.
 */
export function Marquee({ src, alt, height, seconds = 45, reverse = false }: Props) {
  const style = { "--h": height, "--dur": `${seconds}s` } as CSSProperties;
  const group = (hidden: boolean) => (
    <div className="rail-group" aria-hidden={hidden || undefined}>
      <img src={src} alt={hidden ? "" : alt} loading="lazy" decoding="async" />
      <img src={src} alt="" loading="lazy" decoding="async" aria-hidden="true" />
    </div>
  );

  return (
    <div className={`rail${reverse ? " reverse" : ""}`} style={style}>
      <div className="rail-track">
        {group(false)}
        {group(true)}
      </div>
    </div>
  );
}
