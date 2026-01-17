import React from 'react'
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { Link } from "react-router-dom"
import "./Home.css"
const Home = () => {
  return (
    
     
    <div id="home" className=" home-section d-flex align-items-start pt-5">
      <div className="container text-center">

        <div className="status-badge">
          <span className="status-dot"></span>
          <span>Open to Work</span>
        </div>


        <h1 className="hero-title mt-5">
          Hi I'm <span>Mahesh</span>
        </h1>

        <h4 className="hero-subtitle mt-3">
          Frontend / React Developer /Java Developer
        </h4>

        <p className="hero-desc mt-3">
          Building scalable web applications and modern user interfaces.
          Passionate about learning and real-world projects.
        </p>

        <div className="mt-4 d-flex justify-content-center gap-3">
          
            <button
            className="btn btn-primary"
            onClick={() => {
                const section = document.getElementById("projects");
                section?.scrollIntoView({ behavior: "smooth" });
            }}
            >
            View Projects ↓
            </button>
                    

         <a
            href="./Mahesh_G_Resume.pdf" download className="btn btn-outline-light px-4 py-2"> Download Resume </a>
        </div>


        {/* SOCIAL ICONS */}

            
            <div className="social-icons mt-4">
            <a
                href="https://github.com/immahesh0502-gif"
                target="_blank"
                rel="noreferrer"
            >
                <FaGithub />
            </a>

            <a
                href="https://linkedin.com/in/mahesh0502"
                target="_blank"
                rel="noreferrer"
            >
                <FaLinkedin />
            </a>

            <a href="mailto:immahesh0502@gmail.com">
                <FaEnvelope />
            </a>
            </div>
      </div>
            
            
    </div>
    
  )
}

export default Home
