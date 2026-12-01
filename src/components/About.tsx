import { aboutParagraphs, transferableSkills, languages } from "../data/portfolio";
import "./About.css";

export default function About() {
  return (
    <section id="sobre-mi" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Sobre mí</span>
          <h2 className="section-title">Código y operación, no solo el CV</h2>
        </div>

        <div className="about-grid">
          <div className="about-text">
            {aboutParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <aside className="about-sidebar">
            <div className="about-card">
              <h3>Cómo trabajo</h3>
              <div className="skills-list">
                {transferableSkills.map((skill) => (
                  <span key={skill} className="skill-chip">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="about-card">
              <h3>Idiomas</h3>
              {languages.map((lang) => (
                <div key={lang.name} className="lang-item">
                  <div className="lang-header">
                    <span className="lang-name">{lang.name}</span>
                    <span className="lang-level">{lang.level}</span>
                  </div>
                  <div className="lang-bar">
                    <div className="lang-fill" style={{ width: `${lang.percentage}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
