import { projects, statusLabels, type ProjectStatus } from "../data/portfolio";
import "./Projects.css";

function statusClass(status: ProjectStatus) {
  if (status === "produccion") return "tag-ok";
  if (status === "desarrollo") return "tag-dev";
  if (status === "propio") return "tag-own";
  return "tag-study";
}

export default function Projects() {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section id="proyectos" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Trabajo</span>
          <h2 className="section-title">Proyectos activos</h2>
          <p className="section-subtitle">
            Lo que está en GitHub y, cuando existe, el enlace en vivo. Primero las apps en uso.
          </p>
        </div>

        <div className="projects-featured">
          {featured.map((project, index) => (
            <article key={project.id} className="project-card featured">
              <div className="project-index">0{index + 1}</div>
              <div className="project-body">
                <div className="project-header">
                  <div>
                    <h3 className="project-name">{project.name}</h3>
                    <p className="project-subtitle">{project.subtitle}</p>
                  </div>
                  <span className={`tag ${statusClass(project.status)}`}>
                    {statusLabels[project.status]}
                  </span>
                </div>
                <p className="project-description">{project.description}</p>
                <ul className="project-highlights">
                  {project.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <div className="project-tech">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="skill-tag">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="project-links">
                  {project.live ? (
                    <a href={project.live} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                      Ver en vivo
                    </a>
                  ) : null}
                  {project.github ? (
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                      Código
                    </a>
                  ) : null}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="projects-grid">
          {rest.map((project) => (
            <article key={project.id} className="project-card compact">
              <div className="project-header">
                <div>
                  <h3 className="project-name">{project.name}</h3>
                  <p className="project-subtitle">{project.subtitle}</p>
                </div>
                <span className={`tag ${statusClass(project.status)}`}>
                  {statusLabels[project.status]}
                </span>
              </div>
              <p className="project-description">{project.description}</p>
              <div className="project-tech">
                {project.technologies.map((tech) => (
                  <span key={tech} className="skill-tag">
                    {tech}
                  </span>
                ))}
              </div>
              <div className="project-links">
                {project.live ? (
                  <a href={project.live} target="_blank" rel="noopener noreferrer" className="text-link">
                    Demo
                  </a>
                ) : null}
                {project.github ? (
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-link">
                    GitHub
                  </a>
                ) : (
                  <span className="text-muted">Aún sin repositorio público</span>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
