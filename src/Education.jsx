import React from 'react'
import "./Education.css"
const Education = () => {
  return (
    <section id="education" className="section-bg education-section">
      <div className="container">

        {/* TITLE */}
        <h2 className="education-title text-center">Academic Background</h2>
        <p className="education-desc text-center">
          My academic background and core engineering foundation
        </p>

        <div className="row justify-content-center mt-5">
          <div className="col-md-8">

            <div className="education-card">

              <h4 className="degree-title">
                Bachelor of Engineering (B.E)
              </h4>

              <p className="branch">
                Electronics and Communication Engineering
              </p>

              <p className="institute">
                Sathyabama Institute of Science and Technology, Chennai
              </p>

              <span className="duration">
                2021 – 2025
              </span>

              <div className="edu-section">
                <h6>Undergraduate Journey</h6>
                <p>
                    I completed my undergraduate studies in Electronics and Communication
                    Engineering at Sathyabama Institute of Science and Technology, Chennai,
                    from 2021 to 2025. My four-year academic journey helped me build a strong
                    foundation in engineering principles while exploring my interests beyond
                    academics. During my time at university, I actively engaged in learning,
                    projects, and hands-on activities that enhanced my problem-solving skills
                    and technical curiosity. This experience played an important role in
                    shaping my interest in technology and continuous learning.
                </p>
              </div>

              <div className="edu-section">
                <h6>Final Year Project</h6>
                <p>
                    Built a <strong>prototype of a self-charging electric vehicle using
                    wind energy</strong>, focusing on renewable energy utilization and
                    sustainable design. The project demonstrated how wind energy can be
                    harnessed to support battery charging during vehicle motion through
                    a practical engineering model.
                </p>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  )
}

export default Education
