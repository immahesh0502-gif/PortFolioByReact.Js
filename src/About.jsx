import React from 'react'
import "./About.css"
const About = () => {
  return (
    
    <section id="about" className="section-bg about-section">
      <div className="container">
        <div className="row align-items-center">

          {/* LEFT SIDE – CONTENT */}
          <div className="col-md-7">
            <h2 className="about-title">Get to Know Me</h2>

            <p className="about-text">
            I am a fresher currently seeking an opportunity to work on real-world projects and gain practical industry experience. I have a strong interest and good hands-on knowledge in <strong>Java development, frontend development, and React</strong>, which I consider the core strengths of my skill set. I enjoy building user-friendly and responsive interfaces and focus on writing clean, structured, and maintainable code.
            </p>

            <p className="about-text">
            I have worked on developing <strong>web applications and mobile applications</strong> as part of my learning and project experience, where I applied my knowledge of Java, React, HTML, CSS, and modern UI practices. I am highly motivated to learn new technologies, understand real-world application workflows, and continuously improve my development skills. I am looking forward to contributing to meaningful projects while growing as a developer in a professional environment.
            </p>


            
          </div>

          {/* RIGHT SIDE – IMAGE */}
          <div className="col-md-5 text-center">
            <img
              src="/Mahesh_Pic.jpg"
              alt="Mahesh"
              className="about-image"
            />
          </div>

          {/* INFO CARDS */}
<div className="row mt-4">

  <div className="col-md-6">
    <div className="about-card">
      <h6>📍 Location</h6>
      <p>Chennai, Tamil Nadu</p>
    </div>
  </div>

  <div className="col-md-6">
    <div className="about-card">
      <h6>🎓 Education</h6>
      <p>B.E – Electronics & Communication Engineering</p>
    </div>
  </div>

</div>


        </div>
      </div>
    </section>
  )
}

export default About
