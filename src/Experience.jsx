import React from 'react'
import "./Experience.css"
const Experience = () => {
  return (
    <section id="experience" className="section-bg experience-section">
      <div className="container">

        {/* TITLE */}
        <h2 className="experience-title text-center">
          Experience & Training
        </h2>
        <p className="experience-desc text-center">
          My learning journey through internships and professional training
        </p>

        <div className="row mt-5 g-4">

          {/* CARD 1 – MACHINE LEARNING INTERNSHIP */}
          <div className="col-md-6">
            <div className="experience-card">
              <h5 className="role-title">Machine Learning Intern</h5>
              <p className="org-name">Shiash Info Solutions Private Limited,TamilNadu Chennai </p>

              <span className="duration">
                June 2023 – August 2023 (3 Months)
              </span>

              <p className="role-desc">
                Completed a three-month internship focused on understanding the
                fundamentals of Machine Learning. Gained exposure to basic ML
                concepts, data handling, and model workflows. This experience
                helped me understand how machine learning solutions are applied
                in real-world scenarios.
              </p>

              <a
                href="/intern-shiash.pdf"
                target="_blank"
                rel="noreferrer"
                className="certificate-btn"
              >
                View Certificate →
              </a>
            </div>
          </div>

          {/* CARD 2 – FULL STACK TRAINING */}
          <div className="col-md-6">
            <div className="experience-card">
              <h5 className="role-title">
                Full Stack Java Developer – Trainee
              </h5>
              <p className="org-name">QSpiders, Velachery</p>

              <span className="duration">
                June 2025 – Present
              </span>

              <p className="role-desc">
                Currently undergoing professional training in Full Stack Java
                Development. Learning core Java, frontend technologies, React,
                database concepts, and application development workflows with a
                focus on building real-world applications.
              </p>

              <span className="ongoing-badge">
                Currently Ongoing
              </span>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Experience
