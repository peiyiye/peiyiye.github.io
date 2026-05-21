import { profile, education, experience, projects } from "./data/profile";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Footer } from "./components/Footer";
import { IconMail } from "./components/icons";
import "./App.css";

function App() {
  return (
    <div className="app">
      <Header />
      <Hero />
      <main>
        <section id="about" className="container">
          <span className="section-label">About</span>
          <h2>Introduction</h2>
          <p className="about-text">{profile.about}</p>
        </section>

        <section id="education" className="container">
          <span className="section-label">Education</span>
          <h2>Academic background</h2>
          {education.map((item) => (
            <article key={item.school} className="card">
              <div className="card-header">
                <div>
                  <h3 className="card-title">{item.school}</h3>
                  <p className="card-subtitle">{item.degree}</p>
                </div>
                <span className="card-meta">{item.period}</span>
              </div>
            </article>
          ))}
        </section>

        <section id="experience" className="container">
          <span className="section-label">Experience</span>
          <h2>Work experience</h2>
          {experience.map((item) => (
            <article key={`${item.company}-${item.period}`} className="card">
              <div className="card-header">
                <div>
                  <h3 className="card-title">
                    {item.role} · {item.company}
                  </h3>
                  <p className="card-subtitle">{item.subtitle}</p>
                  <p className="card-location">{item.location}</p>
                </div>
                <span className="card-meta">{item.period}</span>
              </div>
              <ul className="highlight-list">
                {item.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </article>
          ))}
        </section>

        <section id="projects" className="container">
          <span className="section-label">Projects</span>
          <h2>Personal projects</h2>
          {projects.map((item) => (
            <article key={item.name} className="card">
              <div className="card-header">
                <div>
                  <h3 className="card-title">{item.name}</h3>
                  <p className="card-subtitle">{item.tech}</p>
                </div>
                <span className="card-meta">{item.period}</span>
              </div>
              <ul className="highlight-list">
                {item.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </article>
          ))}
        </section>

        <section id="contact" className="container connect">
          <h2 className="connect-heading">{profile.contactHeading}</h2>
          <p className="connect-text">{profile.contactText}</p>
          <a
            className="connect-btn"
            href={`mailto:${profile.email}`}
          >
            <IconMail className="connect-btn-icon" />
            Get in touch
          </a>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default App;
