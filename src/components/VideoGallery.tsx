import type { CSSProperties } from "react";
import { videos } from "@/content/site";

export function VideoGallery() {
  return (
    <section id="videos">
      <div className="wrap">
        <h2>See the ads, then imagine yours</h2>
        <p className="sub-lead">Real campaigns for real brands. Press play.</p>

        <div className="vid-grid">
          {videos.map((v) => (
            <figure className="vid" key={v.id}>
              <div className="player" style={{ "--r": v.ratio ?? "16 / 9" } as CSSProperties}>
                <iframe
                  src={`https://play.gumlet.io/embed/${v.id}?embed_platform=gumlet`}
                  title={`${v.brand} ad featuring ${v.celebrity}`}
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allow="autoplay; fullscreen; picture-in-picture; encrypted-media; accelerometer; gyroscope"
                  allowFullScreen
                />
              </div>
              <figcaption>
                <b>{v.brand}</b> <span>with {v.celebrity}</span>
                <br />
                <a className="alt" href={`https://gumlet.tv/watch/${v.id}/`} target="_blank" rel="noopener noreferrer">
                  Video not loading? Watch it here
                </a>
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="ai-note">These ads were entirely created with the help of AI.</p>
      </div>
    </section>
  );
}
