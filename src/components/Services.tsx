import { services } from "@/content/site";

export function Services() {
  return (
    <section>
      <div className="wrap">
        <h2>We take care of it all</h2>
        <div className="care">
          {services.map((s) => (
            <div key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
