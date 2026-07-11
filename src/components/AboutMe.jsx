import React from "react";
import { aboutData } from "../data/information";
import pdf from "../images/resume.pdf";
import portrait from "../images/pp.JPG";

function AboutMe() {
  return (
    <section id="features" className="section">
      <div className="container">
        <div className="about__grid">
          <div className="about__portrait reveal">
            <img src={portrait} alt="Vinayak Nandikole" />
            <span className="about__tag">{"// full-stack + AI"}</span>
          </div>
          <div className="about__body reveal">
            <span className="kicker">{aboutData.kicker}</span>
            <h2 className="sec-title" style={{ marginBottom: 20 }}>{aboutData.desktopHeading}</h2>
            {aboutData.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            <div className="about__chips">
              {aboutData.competencies.map((c, i) => (
                <span className="chip" key={i}>{c}</span>
              ))}
            </div>
            <a className="btn btn--primary" href={pdf} download={aboutData.cvFileName}>
              Download Resume
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutMe;
