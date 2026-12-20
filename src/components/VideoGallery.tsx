"use client";

import { useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import { videos } from "@/content/site";

/** "9 / 16" -> 0.5625. Falls back to widescreen when missing or invalid. */
function ratioOf(r?: string): number {
  if (!r) return 16 / 9;
  const [a, b] = r.split("/").map((s) => parseFloat(s.trim()));
  return a > 0 && b > 0 ? a / b : 16 / 9;
}

export function VideoGallery() {
  const n = videos.length;
  const [active, setActive] = useState(0);
  const startX = useRef<number | null>(null);
  const ratios = videos.map((v) => ratioOf(v.ratio));

  const go = (i: number) => setActive(((i % n) + n) % n);
  const prev = () => go(active - 1);
  const next = () => go(active + 1);

  // Signed distance from the active slide, wrapped so the row loops.
  const offset = (i: number) => {
    let d = (i - active) % n;
    if (d > n / 2) d -= n;
    if (d < -n / 2) d += n;
    return d;
  };

  // Horizontal distance (in card-heights) from the centre to the card at offset d,
  // so cards of different shapes sit side by side without gaps or overlap.
  const xOf = (d: number) => {
    if (d === 0) return 0;
    const side = Math.sign(d);
    const steps = Math.abs(d);
    const scale = (k: number) => 1 - 0.16 * k;
    const ratioAt = (k: number) => ratios[(((active + side * k) % n) + n) % n];
    let x = ratios[active] / 2;
    for (let k = 1; k < steps; k++) x += ratioAt(k) * scale(k);
    x += (ratioAt(steps) * scale(steps)) / 2;
    return side * x * 0.74;
  };

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") prev();
    if (e.key === "ArrowRight") next();
  };
  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    startX.current = e.clientX;
  };
  const onUp = (e: PointerEvent<HTMLDivElement>) => {
    if (startX.current === null) return;
    const dx = e.clientX - startX.current;
    startX.current = null;
    if (Math.abs(dx) > 50) (dx < 0 ? next : prev)();
  };

  const current = videos[active];

  return (
    <section id="videos" className="stage">
      <div className="wrap">
        <h2>See the ads, then imagine yours</h2>
        <p className="sub-lead">Real campaigns for real brands. Pick one and press play.</p>
      </div>

      <div className="flow-wrap">
        {n > 1 && (
          <button className="nav prev" onClick={prev} aria-label="Previous ad">‹</button>
        )}

        <div
          className="flow"
          style={{ "--ar": ratios[active] } as CSSProperties}
          role="group"
          aria-roledescription="carousel"
          aria-label="Ad videos"
          tabIndex={0}
          onKeyDown={onKey}
          onPointerDown={onDown}
          onPointerUp={onUp}
        >
          {videos.map((v, i) => {
            const d = offset(i);
            const a = Math.abs(d);
            const style = {
              "--d": d,
              "--a": a,
              "--x": xOf(d),
              "--r": ratios[i],
              zIndex: 10 - a,
              ...(v.poster ? { backgroundImage: `url(${v.poster})` } : {}),
            } as CSSProperties;

            if (d === 0) {
              return (
                <div className="card active" style={style} key={v.id} aria-label={`${i + 1} of ${n}: ${v.brand}`}>
                  <iframe
                    src={`https://play.gumlet.io/embed/${v.id}?embed_platform=gumlet`}
                    title={`${v.brand} ad featuring ${v.celebrity}`}
                    referrerPolicy="strict-origin-when-cross-origin"
                    allow="autoplay; fullscreen; picture-in-picture; encrypted-media; accelerometer; gyroscope"
                    allowFullScreen
                  />
                </div>
              );
            }

            return (
              <button
                type="button"
                className={`card side${a > 2 ? " gone" : ""}`}
                style={style}
                key={v.id}
                onClick={() => go(i)}
                aria-label={`Show the ${v.brand} ad`}
                tabIndex={a > 2 ? -1 : 0}
              >
                <span className="pc-play" aria-hidden="true" />
                <span className="pc-brand">{v.brand}</span>
                <span className="pc-name">{v.celebrity}</span>
              </button>
            );
          })}
        </div>

        {n > 1 && (
          <button className="nav next" onClick={next} aria-label="Next ad">›</button>
        )}
      </div>

      <div className="dots">
        {videos.map((v, i) => (
          <button
            type="button"
            key={v.id}
            onClick={() => go(i)}
            aria-label={`Go to ${v.brand} ad`}
            aria-current={i === active}
          />
        ))}
      </div>

      <p className="now">
        <b>{current.brand}</b> <span>with {current.celebrity}</span>
      </p>
      <a className="alt-link" href={`https://gumlet.tv/watch/${current.id}/`} target="_blank" rel="noopener noreferrer">
        Video not loading? Watch it here
      </a>
      <p className="ai-note">These ads were entirely created without actually shooting them.</p>
    </section>
  );
}