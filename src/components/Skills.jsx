import React from "react";
import { skillsData } from "../data/information";
import { TechIcons } from "../data/icons";

function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="sec-head reveal">
          <span className="kicker">{skillsData.kicker}</span>
          <h2 className="sec-title">{skillsData.heading}</h2>
          <p className="sec-sub">{skillsData.subheading}</p>
        </div>
        <div className="skills__grid reveal">
          {skillsData.skills.map((s, i) => (
            <div className="skill" key={i}>
              {TechIcons[s.iconKey]}
              <span>{s.name}</span>
            </div>
          ))}
        </div>
        <div className="focus reveal">
          <div className="focus__label">{"// focus areas"}</div>
          <div className="focus__pills">
            {skillsData.focusAreas.map((f, i) => (
              <span className="pill" key={i}>{f}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Skills;
