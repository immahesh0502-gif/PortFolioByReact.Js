import React, { useEffect, useState } from "react";
import "./Navbar.css";


const sections = ["about", "skills", "projects", "experience","education", "contact"];

const Navbar = () => {
  const [active, setActive] = useState("about");
  const [open, setOpen] = useState(false);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -60% 0px" }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <nav className="navbar fixed-top">
    <div className="nav-container">
        {/* LEFT: LOGO */}
        <div id="left"  className="nav-logo" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          <img src="../React-icon.svg" alt="React Logo" />
        </div> 
    </div>
      <div className="nav-container">
      

        {/* NAV LINKS */}
        <ul className={`nav-links ${open ? "open" : ""}`}>
          {sections.map((id) => (
            <li key={id}>
              <button
                className={active === id ? "active" : ""}
                onClick={() => scrollToSection(id)}
              >
                {id.charAt(0).toUpperCase() + id.slice(1)}
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div className="nav-container">
        {/* RIGHT: RESUME + HAMBURGER */}
        <div id="right" className="nav-right">
          <a href="/Mahesh_G_Resume.pdf" className="resume-btn" download>
            Resume
          </a>

          <button
            className="navbar-toggler"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
