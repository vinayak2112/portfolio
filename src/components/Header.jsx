import React, { useState, useEffect } from "react";
import Navbar from "./Navbar";
import { personalInfo, stats } from "../data/information";
import pdf from "../images/resume.pdf";

function useRotatingWord(words, interval = 2200) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((p) => (p + 1) % words.length), interval);
    return () => clearInterval(t);
  }, [words, interval]);
  return words[i];
}

function Header() {
  const role = useRotatingWord(personalInfo.roles);
  return (
    <header id="main" className="hero">
      <Navbar />
      <div className="hero__inner">
        <span className="hero__eyebrow">
          <span className="live" /> Open to AI + software / automation roles
        </span>
        <h1 className="hero__name">{personalInfo.name}</h1>
        <div className="hero__roleline">
          I&apos;m a <span className="hero__roleword" key={role}>{role}</span>
        </div>
        <p className="hero__tagline">{personalInfo.tagline}</p>
        <div className="hero__cta">
          <a className="btn btn--primary" href={pdf} download="Vinayak_Nandikole.pdf">
            Download Resume
          </a>
          <a className="btn btn--ghost" href={personalInfo.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a className="btn btn--ghost" href={personalInfo.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        </div>
        <div className="hero__stats">
          {stats.map((s, i) => (
            <div className="hstat" key={i}>
              <div className="hstat__value"><b>{s.value}</b></div>
              <div className="hstat__label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
      <div className="hero__scroll">
        <span>scroll</span>
        <span className="bar" />
      </div>
    </header>
  );
}

export default Header;
