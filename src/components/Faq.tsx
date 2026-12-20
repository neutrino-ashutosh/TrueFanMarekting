import { faqs } from "@/content/site";

export function Faq() {
  return (
    <section>
      <div className="wrap">
        <h2>Frequently asked questions</h2>
        <p className="sub-lead">Everything brands ask before their first AI celebrity video.</p>
        <div className="faq">
          {faqs.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
