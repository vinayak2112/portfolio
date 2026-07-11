import React from "react";
import { projectsData } from "../data/information";

function ProjectCard({ p }) {
  return (
    <div className={`pcard reveal ${p.featured ? "pcard--featured" : ""}`}>
      <div className="pcard__head">
        <span className="pcard__badge">{p.category}</span>
        <span className="pcard__co">{p.company}</span>
      </div>
      <h3 className="pcard__title">{p.title}</h3>
      <div className="pcard__tech">{p.tech}</div>
      <p className="pcard__desc">{p.description}</p>
      <div className="pcard__tags">
        {p.highlights.map((h, i) => (
          <span className="ptag" key={i}>{h}</span>
        ))}
      </div>
      {p.link && (
        <a className="pcard__link" href={p.link} target="_blank" rel="noreferrer">
          {/github/i.test(p.link) ? "GitHub" : "View live"} &rarr;
        </a>
      )}
    </div>
  );
}

function Projects() {
  const ai = projectsData.professionalProjects.filter((p) => p.category === "AI & Automation");
  const fs = projectsData.professionalProjects.filter((p) => p.category === "Full-Stack");
  return (
    <section id="services" className="section">
      <div className="container">
        <div className="sec-head reveal">
          <span className="kicker">{projectsData.kicker}</span>
          <h2 className="sec-title">{projectsData.heading}</h2>
          <p className="sec-sub">{projectsData.subheading}</p>
        </div>

        <div className="work__group">AI, Automation &amp; Developer Tooling</div>
        <div className="work__grid">
          {ai.map((p, i) => <ProjectCard p={p} key={i} />)}
        </div>

        <div className="work__group">Full-Stack Engineering</div>
        <div className="work__grid">
          {fs.map((p, i) => <ProjectCard p={p} key={i} />)}
        </div>

        <div className="work__group">Playground</div>
        <div className="play__grid">
          {projectsData.personalProjects.map((p, i) => (
            <a className="playcard reveal" key={i} href={p.link} target="_blank" rel="noreferrer">
              {p.image && (
                <div className="playcard__img">
                  <img src={require(`../images/${p.image}`)} alt={p.title} />
                </div>
              )}
              <div className="playcard__body">
                <h4>{p.title}</h4>
                <p>{p.description}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
