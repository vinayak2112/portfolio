import React from "react";
import { contactData, personalInfo } from "../data/information";
import { SocialIcons } from "../data/icons";
import pdf from "../images/resume.pdf";

function Contact() {
  return (
    <section id="subscribe" className="section contact">
      <div className="container">
        <span className="kicker" style={{ justifyContent: "center" }}>{contactData.kicker}</span>
        <h2 className="contact__title">
          Let&apos;s build<br />something <span className="grad">great</span>.
        </h2>
        <p className="contact__blurb">{contactData.blurb}</p>
        <div className="contact__cta">
          <a className="btn btn--primary" href={`mailto:${personalInfo.email}`}>Email me</a>
          <a className="btn btn--ghost" href={pdf} download="Vinayak_Nandikole.pdf">Download Resume</a>
        </div>
        <div className="socials">
          {contactData.socialLinks.map((s, i) => (
            <a key={i} href={s.url} target="_blank" rel="noreferrer" aria-label={s.name}>
              {SocialIcons[s.iconKey]}
            </a>
          ))}
        </div>
      </div>
      <div className="footer">
        <div className="footer__inner">
          <span>© 2026 <b>{personalInfo.name}</b></span>
          <span>Full-Stack · AI-Assisted · Automation</span>
        </div>
      </div>
    </section>
  );
}

export default Contact;
