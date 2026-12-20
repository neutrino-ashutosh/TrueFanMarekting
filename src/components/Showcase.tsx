import { marquees } from "@/content/site";
import { Marquee } from "./Marquee";

export function Showcase() {
  return (
    <section className="showcase" aria-labelledby="showcase-title">
      <div className="wrap">
        <h2 id="showcase-title">Your brand, with a face your customers know</h2>
      </div>

      <Marquee src={marquees.celebs.src} alt={marquees.celebs.alt} height="clamp(96px, 13vw, 150px)" seconds={50} />

      <div className="wrap">
        <p className="rail-label">Brands already advertising with AI celebrities</p>
      </div>
      <Marquee src={marquees.brands.src} alt={marquees.brands.alt} height="clamp(56px, 8vw, 88px)" seconds={40} reverse />
    </section>
  );
}
