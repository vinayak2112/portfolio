import React from "react";
import { experienceData } from "../data/information";

function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="sec-head reveal">
          <span className="kicker">{experienceData.kicker}</span>
          <h2 className="sec-title">{experienceData.heading}</h2>
          <p className="sec-sub">{experienceData.subheading}</p>
        </div>
        <div className="timeline">
          {experienceData.experiences.map((e, i) => (
            <div className="tl reveal" key={i}>
              <span className="tl__dot" />
              <div className="tl__card">
                <div className="tl__top">
                  <div className="tl__role">
                    {e.role} <span className="tl__co">· {e.company}</span>
                  </div>
                  <div className="tl__period">{e.period}</div>
                </div>
                <ul className="tl__list">
                  {e.highlights.map((h, j) => (
                    <li key={j}>{h}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
