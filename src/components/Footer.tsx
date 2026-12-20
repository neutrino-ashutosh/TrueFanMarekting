import { footerLinks, site } from "@/content/site";

export function Footer() {
  const { company, contact } = site;
  return (
    <footer>
      <div className="wrap">
        <div className="cols">
          <div className="brand">
            <a className="logo" href="#top" aria-label="TrueFan AI home">
              <img src="/truefan-logo.svg" alt="TrueFan AI" width={167} height={42} />
            </a>
            <p className="tagline">{company.tagline}</p>
            <dl>
              <div><dt>Registered Office</dt><dd>{company.registeredOffice}</dd></div>
              <div><dt>Legal Name of Entity</dt><dd>{company.legalName}</dd></div>
              <div><dt>CIN</dt><dd>{company.cin}</dd></div>
            </dl>
            <div className="badges">
              <img src="/images/soc2.webp" alt="AICPA SOC" width={84} height={84} />
              <img src="/images/iso27001.webp" alt="ISO 27001 certified" width={84} height={84} />
            </div>
          </div>

          <ul>
            {footerLinks.map((l) => (
              <li key={l.label}><a href={l.href} target="_blank" rel="noopener noreferrer">{l.label}</a></li>
            ))}
          </ul>

          <div className="right">
            <h3>Contact Us</h3>
            <ul>
              <li><a href={contact.phoneHref}>{contact.phoneDisplay}</a></li>
              <li><a href={`mailto:${contact.email}`}>{contact.email}</a></li>
            </ul>
            <ul>
              <li><a href={site.termsUrl} target="_blank" rel="noopener noreferrer">Terms of Use</a></li>
              <li><a href={site.privacyUrl} target="_blank" rel="noopener noreferrer">Privacy Policy</a></li>
            </ul>
          </div>
        </div>
        <p className="copy">Copyright © 2026, TrueFanAI. All rights reserved.</p>
      </div>
    </footer>
  );
}
