import { techSkills } from "../data/portfolio";
import "./Skills.css";

const categories = [
  {
    key: "backend" as const,
    title: "Backend",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
      </svg>
    ),
  },
  {
    key: "frontend" as const,
    title: "Frontend",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
  },
  {
    key: "database" as const,
    title: "Bases de datos",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
        <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
      </svg>
    ),
  },
  {
    key: "tools" as const,
    title: "Herramientas",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      </svg>
    ),
  },
  {
    key: "ai" as const,
    title: "IA asistida",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 2a4 4 0 0 1 4 4c0 1.95-1.4 3.57-3.25 3.92L12 22" />
        <path d="M12 2a4 4 0 0 0-4 4c0 1.95 1.4 3.57 3.25 3.92" />
        <circle cx="12" cy="6" r="1" fill="currentColor" />
      </svg>
    ),
  },
];

export default function Skills() {
  return (
    <section id="habilidades" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Stack tecnológico</span>
          <h2 className="section-title">Habilidades técnicas</h2>
          <p className="section-subtitle">
            Tecnologías y herramientas que utilizo para construir aplicaciones
            web modernas y escalables.
          </p>
        </div>

        <div className="skills-grid">
          {categories.map(({ key, title, icon }) => (
            <div key={key} className="skill-category">
              <div className="category-header">
                <div className="category-icon">{icon}</div>
                <h3 className="category-title">{title}</h3>
              </div>
              <div className="skill-tags">
                {techSkills[key].map((skill) => (
                  <span key={skill} className="skill-tag">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
