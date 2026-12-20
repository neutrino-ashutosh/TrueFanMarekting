import { LeadForm } from "./LeadForm";

export function Hero() {
  return (
    <div className="hero">
      <div className="wrap">
        <div>
          <h1>Create premium celebrity ads with AI</h1>
          <p>
            A famous face for your brand, a custom script and a signed usage agreement. No studio, no crew, no
            crore-sized budget.
          </p>
          <p className="fine">These ads are created entirely with the help of AI.</p>
        </div>
        <LeadForm />
      </div>
    </div>
  );
}
