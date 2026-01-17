import React from "react";
import "./Skills.css";

const Skills = () => {
  return (
<section id="skills" className="skills-section">
  <div className="container">

    <h2 className="skills-title">Technical Skills</h2>
    <p className="skills-subtitle">
      Technologies and tools I use to build modern applications
    </p>

    <div className="row g-4 mt-4">

      <div className="col-md-6">
        <div className="skill-card">
          <h5>💻 Programming & Web</h5>
          <div className="skill-tags">
            <span className="skill-tag">Java</span>
            <span className="skill-tag">J2EE</span>
            <span className="skill-tag">HTML5</span>
            <span className="skill-tag">CSS3</span>
            <span className="skill-tag">JavaScript</span>
            <span className="skill-tag">React.js</span>
            <span className="skill-tag">SQL</span>
            <span className="skill-tag">MySQL</span>
          </div>
        </div>
      </div>

      <div className="col-md-6">
        <div className="skill-card">
          <h5>🛠 Tools & Platforms</h5>
          <div className="skill-tags">
            <span className="skill-tag">Eclipse</span>
            <span className="skill-tag">VS Code</span>
            <span className="skill-tag">MySQL Workbench</span>
            <span className="skill-tag">GitHub</span>
            <span className="skill-tag">SQL Plus</span>
          </div>
        </div>
      </div>

    </div>
  </div>
</section>
  );
};

export default Skills;
