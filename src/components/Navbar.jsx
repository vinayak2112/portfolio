import React, { useState, useEffect } from "react";
import { Link } from "react-scroll";
import { navItems, personalInfo } from "../data/information";

function Navbar() {
  const [active, setActive] = useState("main");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isMobile, setIsMobile] = useState(
    typeof window !== "undefined" && window.innerWidth < 860
  );

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 860);
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      const top = window.scrollY;
      const atBottom = top + window.innerHeight >= document.documentElement.scrollHeight - 60;
      if (atBottom) { setActive("subscribe"); return; }
      const sections = navItems.map((i) => i.to);
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.getBoundingClientRect().top <= 150) { setActive(sections[i]); return; }
      }
      setActive("main");
    };
    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`nav ${scrolled ? "scrolled" : ""} ${open ? "open" : ""}`}>
      <div className="nav__inner">
        <Link to="main" smooth={isMobile ? "easeOutCubic" : false} duration={isMobile ? 450 : 0} className="nav__logo" onClick={() => setOpen(false)}>
          <span className="dot" /> {personalInfo.monogram}<b>.</b>
        </Link>
        <ul className="nav__menu">
          {navItems.map((item) => (
            <li key={item.to}>
              <Link
                to={item.to}
                className={`nav__link ${active === item.to ? "active" : ""}`}
                smooth={isMobile ? "easeOutCubic" : false}
                duration={isMobile ? 450 : 0}
                offset={-60}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <button className="nav__toggle" aria-label="Toggle menu" onClick={() => setOpen((o) => !o)}>
          <span />
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
