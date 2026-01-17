import React from 'react'
import {
  FaEnvelope,
  FaLinkedin,
  FaGithub,
  FaPhoneAlt,
  FaMapMarkerAlt,
} from "react-icons/fa";
import "./Contact.css"
const Contact = () => {
  return (
    <section id="contact" className="section-bg contact-section">
      <div className="container">

        {/* TITLE */}
        <h2 className="contact-title text-center">Let’s Connect</h2>
        <p className="contact-desc text-center">
          I am currently looking for an opportunity to work as a professional
          developer and gain hands-on experience through real-world projects.
          If you would like to connect or have an opportunity to share,
          feel free to get in touch.
        </p>

        <div className="row mt-5 g-4">

          {/* EMAIL */}
          <div className="col-md-4">
            <div className="contact-card">
              <FaEnvelope className="contact-icon" />
              <h5>Email</h5>
              <a href="mailto:immahesh0502@gmail.com">
                immahesh0502@gmail.com
              </a>
            </div>
          </div>

          {/* LINKEDIN */}
          <div className="col-md-4">
            <div className="contact-card">
              <FaLinkedin className="contact-icon" />
              <h5>LinkedIn</h5>
              <a
                href="https://www.linkedin.com/in/mahesh0502"
                target="_blank"
                rel="noreferrer"
              >
                linkedin.com/in/mahesh0502
              </a>
            </div>
          </div>

          {/* GITHUB */}
          <div className="col-md-4">
            <div className="contact-card">
              <FaGithub className="contact-icon" />
              <h5>GitHub</h5>
              <a
                href="https://github.com/immahesh0502-gif"
                target="_blank"
                rel="noreferrer"
              >
                github.com/immahesh0502-gif
              </a>
            </div>
          </div>

          {/* PHONE */}
          <div className="col-md-6">
            <div className="contact-card">
              <FaPhoneAlt className="contact-icon" />
              <h5>Mobile</h5>
              <p>+91 9840975140 </p>
            </div>
          </div>

          {/* LOCATION */}
          <div className="col-md-6">
            <div className="contact-card">
              <FaMapMarkerAlt className="contact-icon" />
              <h5>Location</h5>
              <p>Chennai, Tamil Nadu</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Contact
