import { personalInfo } from "../data/portfolio";
import "./Hero.css";

export default function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="container hero-layout">
        <div>
          <p className="hero-kicker">
            <span className="hero-dot" />
            {personalInfo.availability}
          </p>
          <h1 className="hero-name">{personalInfo.name}</h1>
          <p className="hero-title">{personalInfo.title} · {personalInfo.location}</p>
          <p className="hero-tagline">{personalInfo.tagline}</p>

          <div className="hero-actions">
            <a href="#proyectos" className="btn btn-primary">
              Ver proyectos
            </a>
            <a href={`mailto:${personalInfo.email}`} className="btn btn-outline">
              {personalInfo.email}
            </a>
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
            >
              GitHub
            </a>
          </div>
        </div>

        <ul className="hero-stats">
          <li>
            <strong>En producción</strong>
            <span>Carns Arrom, app interna que usa el equipo cada día</span>
          </li>
          <li>
            <strong>Stack</strong>
            <span>React, TypeScript, Node, Supabase, Vercel</span>
          </li>
          <li>
            <strong>Enfoque</strong>
            <span>Producto interno y apps que un equipo usa cada día</span>
          </li>
        </ul>
      </div>
    </section>
  );
}
