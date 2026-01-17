import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./Navbar";

import Home from "./Home";
import About from "./About";
import Skills from "./Skills";
import Projects from "./Projects";
import Experience from "./Experience";
import Education from "./Education";
import Contact from "./Contact";

import "./App.css";

const App = () => {
  return (
    <BrowserRouter>
      <Navbar />

      {/* Page content starts AFTER navbar */}
      <main className="page-content">
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Home />
                <About />
                <Skills />
                <Projects />
                <Experience />
                <Education />
                <Contact />
              </>
            }
          />
        </Routes>
      </main>
    </BrowserRouter>
  );
};

export default App;
