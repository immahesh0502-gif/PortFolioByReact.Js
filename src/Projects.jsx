import React from 'react'
import "./Project.css"
const Projects = () => {
  return (
        <section id="projects" className="section-bg projects-section">
      <div className="container">

        <h2 className="projects-title text-center">Featured Work</h2>
        <p className="projects-desc text-center">
          A selection of projects that showcase my skills and learning journey
        </p>

        <div className="row mt-5 g-4">

          {/* PROJECT 1 */}
          <div className="col-md-4">
            <div className="project-card">
              <h5 className="project-title">CRUD Application</h5>

              <p className="project-desc">
                A React-based CRUD application that allows users to create,
                view, update, and delete data dynamically, demonstrating
                component-based architecture and state management.
              </p>

              <div className="tech-stack">
                <span className="tech-pill">React.js</span>
                <span className="tech-pill">JavaScript</span>
                <span className="tech-pill">Bootstrap</span>
                <span className="tech-pill">CSS</span>
              </div>

              <a
                href="https://github.com/immahesh0502-gif/CRUD-APPLICATION-USING-REACT.JS"
                target="_blank"
                rel="noreferrer"
                className="github-link"
              >
                View on GitHub →
              </a>
            </div>
          </div>

          {/* PROJECT 2 */}
          <div className="col-md-4">
            <div className="project-card">
              <h5 className="project-title">Hotel Management System</h5>

              <p className="project-desc">
                A Java-based application integrated with MySQL using JDBC to
                manage hotel operations such as customer details, room booking,
                check-in/check-out, and billing.
              </p>

              <div className="tech-stack">
                <span className="tech-pill">Java</span>
                <span className="tech-pill">JDBC</span>
                <span className="tech-pill">MySQL</span>
              </div>

              <a
                href="https://github.com/immahesh0502-gif/HOTEL-MANAGEMENT-SYSTEM-"
                target="_blank"
                rel="noreferrer"
                className="github-link"
              >
                View on GitHub →
              </a>
            </div>
          </div>

          {/* PROJECT 3 */}
          <div className="col-md-4">
            <div className="project-card">
              <h5 className="project-title">E-Commerce Website</h5>

              <p className="project-desc">
                An e-commerce website designed to simulate an online shopping experience,
      allowing users to browse products, view details, and manage items in a
      shopping cart with a responsive and user-friendly interface.
              </p>

              <div className="tech-stack">
                <span className="tech-pill">JavaScript</span>
                <span className="tech-pill">HTML</span>
                <span className="tech-pill">CSS</span>
              </div>

              <a
                href="https://github.com/immahesh0502-gif/E-commerce-website"
                target="_blank"
                rel="noreferrer"
                className="github-link"
              >
                View on GitHub →
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Projects
