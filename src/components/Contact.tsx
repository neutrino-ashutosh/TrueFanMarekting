import { site } from "@/content/site";

export function Contact() {
  const c = site.contact;
  return (
    <section className="contact" id="contact">
      <div className="wrap">
        <h2>Contact Us</h2>
        <p className="sub-lead">Prefer to talk? Call, email or message {c.person} directly.</p>
        <div className="reach">
          <a href={c.phoneHref}><small>Call</small><b>{c.phoneDisplay}</b></a>
          <a href={c.whatsappHref} target="_blank" rel="noopener noreferrer"><b>WhatsApp</b></a>
          <a href={`mailto:${c.email}`}><small>Email</small><b>{c.email}</b></a>
        </div>
      </div>
    </section>
  );
}
