import { steps } from "@/content/site";

export function Process() {
  return (
    <section className="steps">
      <div className="wrap">
        <h2>How it works</h2>
        <ol>
          {steps.map((s) => (
            <li key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
