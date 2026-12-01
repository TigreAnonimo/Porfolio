import { personalInfo } from "../data/portfolio";
import "./Footer.css";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p className="footer-text">
          © {year} {personalInfo.name}
        </p>
        <nav className="footer-links">
          <a href={personalInfo.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          {personalInfo.linkedin ? (
            <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
          ) : null}
          <a href={`mailto:${personalInfo.email}`}>Email</a>
        </nav>
      </div>
    </footer>
  );
}
