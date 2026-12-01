import { personalInfo, contactContent } from "../data/portfolio";
import "./Contact.css";

const emailHref = `mailto:${personalInfo.email}?subject=${encodeURIComponent(contactContent.emailSubject)}`;

export default function Contact() {
  return (
    <section id="contacto" className="section contact-section">
      <div className="container contact-container">
        <div className="section-header contact-header">
          <span className="section-label">{contactContent.label}</span>
          <h2 className="section-title">{contactContent.title}</h2>
          <p className="section-subtitle">{contactContent.subtitle}</p>
        </div>

        <div className="contact-layout">
          <div>
            <p className="contact-intro">{contactContent.intro}</p>
            <div className="contact-open-grid">
              {contactContent.openTo.map((item) => (
                <div key={item.title} className="contact-open-card">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              ))}
            </div>
            <p className="contact-closing">{contactContent.closing}</p>
          </div>

          <aside className="contact-card">
            <p className="contact-card-label">Directo</p>
            <h3 className="contact-card-name">{personalInfo.name}</h3>
            <p className="contact-card-role">{personalInfo.location}</p>
            <div className="contact-actions">
              <a href={emailHref} className="btn btn-primary contact-action-primary">
                Enviar email
              </a>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline contact-action"
              >
                GitHub
              </a>
              {personalInfo.linkedin ? (
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline contact-action"
                >
                  LinkedIn
                </a>
              ) : null}
            </div>
            <div className="contact-details">
              <a href={emailHref} className="contact-detail">
                <span className="contact-detail-label">Email</span>
                <span className="contact-detail-value">{personalInfo.email}</span>
              </a>
              <a href={`tel:${personalInfo.phone.replace(/\s/g, "")}`} className="contact-detail">
                <span className="contact-detail-label">Teléfono</span>
                <span className="contact-detail-value">{personalInfo.phone}</span>
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
