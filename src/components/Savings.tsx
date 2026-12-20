import { savings } from "@/content/site";

export function Savings() {
  return (
    <section className="goodbye">
      <div className="wrap">
        <h2>Say goodbye to costly video ad production</h2>
        <div className="stats">
          {savings.map((s) => (
            <div key={s.big}>
              <strong>{s.big}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
