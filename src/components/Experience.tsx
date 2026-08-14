import { experience, education } from "../data/portfolio";
import "./Experience.css";

export default function Experience() {
  return (
    <section id="experiencia" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Trayectoria</span>
          <h2 className="section-title">Experiencia profesional</h2>
          <p className="section-subtitle">
            Desde el desarrollo full stack hasta el liderazgo de equipos en
            entornos de alta exigencia.
          </p>
        </div>

        <div className="experience-timeline">
          {experience.map((job) => (
            <article
              key={job.id}
              className={`timeline-item ${job.type === "leadership" ? "leadership" : ""}`}
            >
              <div className="timeline-dot" />

              <div className="timeline-header">
                <h3 className="timeline-role">{job.role}</h3>
                <span className="timeline-company">{job.company}</span>
                <span className="timeline-period">{job.period}</span>
              </div>

              <span
                className={`tag ${job.type === "leadership" ? "tag-leadership" : "tag-tech"}`}
              >
                {job.type === "leadership" ? "Liderazgo" : "Tecnología"}
              </span>

              <ul className="timeline-description">
                {job.description.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              {"technologies" in job && job.technologies && (
                <div className="timeline-tech">
                  {job.technologies.map((tech) => (
                    <span key={tech} className="skill-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              )}

              {"skills" in job && job.skills && (
                <div className="timeline-skills">
                  {job.skills.map((skill) => (
                    <span key={skill} className="skill-chip">
                      {skill}
                    </span>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>

        <div className="education-section">
          <div className="section-header">
            <span className="section-label">Formación</span>
            <h2 className="section-title">Educación</h2>
          </div>

          {education.map((edu) => (
            <div key={edu.title} className="education-card">
              <h3 className="education-title">{edu.title}</h3>
              <p className="education-institution">{edu.institution}</p>
              <p className="education-period">{edu.period}</p>
              <p className="education-description">{edu.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
