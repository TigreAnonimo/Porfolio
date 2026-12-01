import { techSkills } from "../data/portfolio";
import "./Skills.css";

const categories = [
  { key: "frontend" as const, title: "Frontend" },
  { key: "backend" as const, title: "Backend" },
  { key: "database" as const, title: "Datos" },
  { key: "tools" as const, title: "Herramientas" },
];

export default function Skills() {
  return (
    <section id="habilidades" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Stack</span>
          <h2 className="section-title">Tecnologías que uso de verdad</h2>
          <p className="section-subtitle">
            Lo que aparece en los repos y en las apps desplegadas, no una lista inflada.
          </p>
        </div>

        <div className="skills-grid">
          {categories.map(({ key, title }) => (
            <div key={key} className="skill-category">
              <h3 className="category-title">{title}</h3>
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
