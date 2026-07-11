import React from "react";
import { achievementsData } from "../data/information";
import { AchievementIcons } from "../data/icons";

function Achievements() {
  return (
    <section id="achievements" className="section">
      <div className="container">
        <div className="sec-head reveal">
          <span className="kicker">{achievementsData.kicker}</span>
          <h2 className="sec-title">{achievementsData.heading}</h2>
          <p className="sec-sub">{achievementsData.subheading}</p>
        </div>

        <div className="work__group">{achievementsData.achievementsCategory}</div>
        <div className="awards__grid">
          {achievementsData.achievements.map((a, i) => (
            <a className="award reveal" key={i} href={a.link} target="_blank" rel="noreferrer">
              <div className="award__icon">{AchievementIcons[a.iconKey]}</div>
              <div className="award__title">{a.title}</div>
              <div className="award__sub">{a.subtitle}</div>
              <div className="award__desc">{a.description}</div>
            </a>
          ))}
        </div>

        <div className="work__group">{achievementsData.certificationsCategory}</div>
        <div className="certs">
          {achievementsData.certifications.map((c, i) => (
            <a className="cert reveal" key={i} href={c.link} target="_blank" rel="noreferrer">
              <span className="cert__icon">{AchievementIcons[c.iconKey]}</span>
              <span>
                <span className="cert__name">{c.name}</span>
                <br />
                <span className="cert__issuer">{c.issuer}</span>
              </span>
              <span className="cert__go">verify &rarr;</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Achievements;
