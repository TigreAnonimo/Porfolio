import { aboutParagraphs, transferableSkills, languages } from "../data/portfolio";
import "./About.css";

export default function About() {
  return (
    <section id="sobre-mi" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Sobre mí</span>
          <h2 className="section-title">Más allá del código</h2>
          <p className="section-subtitle">
            De liderar equipos en restauración a desarrollar soluciones
            tecnológicas. Una trayectoria que me aporta una perspectiva única.
          </p>
        </div>

        <div className="about-grid">
          <div className="about-text">
            {aboutParagraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}

            <div className="highlight-quote">
              <p>
                «Un buen programador no solo debe saber escribir códigos, sino
                también comprender las necesidades de quienes utilizarán las
                soluciones que desarrolla y saber colaborar eficazmente con su
                equipo.»
              </p>
            </div>
          </div>

          <aside className="about-sidebar">
            <div className="about-card">
              <h3>Competencias transferibles</h3>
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
                    <div
                      className="lang-fill"
                      style={{ width: `${lang.percentage}%` }}
                    />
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
