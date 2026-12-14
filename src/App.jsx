
import "./App.css";

import { useState } from "react";
import ResumeBuilder from "./components/ResumeBuilder";

function App() {

  const [showBuilder, setShowBuilder] = useState(false);

  if (showBuilder) {
    return (
      <ResumeBuilder
        onBack={() => setShowBuilder(false)}
      />
    );
  }

  return (

    <div className="app">

      {/* Navigation Bar */}
      <header className="navbar">
        <a href="#" className="logo">
          ResuCraft<span>.</span>
        </a>

        <nav className="nav-links">
          <a href="#features">Features</a>
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              setShowBuilder(true);
            }}
          >
            Templates
          </a>
          <a href="#features">How It Works</a>
        </nav>

        <button
          className="primary-btn"
          onClick={() => setShowBuilder(true)}
        >
          Get started ↗
        </button>

      </header>

      {/* Hero Section */}
      <main>
        <section className="hero">

          {/* Left Side */}
          <div className="hero-content">
            <p className="eyebrow">
              THE RESUME STUDIO / 01
            </p>

            <h1>
              Your story.
              <br />
              <em>Beautifully told.</em>
            </h1>

            <p className="hero-description">
              Build a resume that reflects who you are.
              Thoughtful templates, effortless editing,
              and a professional finish.
            </p>

            <div className="hero-actions">
              <button
                className="primary-btn"
                onClick={() => setShowBuilder(true)}
              >
                Create my resume →
              </button>

              <button
                className="secondary-btn"
                onClick={() => setShowBuilder(true)}
              >
                Explore templates
              </button>
            </div>

            <p className="hero-note">
              Free to use · No sign-up required
            </p>
          </div>

          {/* Right Side - Sample Resume */}
          <div className="hero-preview">

            <div className="preview-label">
              THE CLASSIC EDITION — 01
            </div>

            <article className="resume-paper">
              <h2>Alex Morgan</h2>

              <p className="resume-role">
                Frontend Developer
              </p>

              <p className="resume-contact">
                alex@example.com · India · Portfolio
              </p>

              <hr />

              <section className="resume-section">
                <h3>Profile</h3>
                <p>
                  Creative developer passionate about
                  building accessible, responsive and
                  thoughtful digital experiences.
                </p>
              </section>

              <section className="resume-section">
                <h3>Projects</h3>
                <h4>Interactive Resume Builder</h4>
                <p>
                  Developed a responsive web application
                  with live editing and customizable
                  resume templates.
                </p>
              </section>

              <section className="resume-section">
                <h3>Education</h3>
                <h4>Bachelor of Technology</h4>
                <p>Computer Science · 2023 – 2027</p>
              </section>

              <section className="resume-section">
                <h3>Skills</h3>
                <p>
                  React · JavaScript · HTML · CSS · Git
                </p>
              </section>
            </article>

            <p className="preview-caption">
              Designed to make your experience stand out.
            </p>
          </div>

        </section>

        {/* Features Section */}
        <section className="features" id="features">

          <article className="feature">
            <span>01 /</span>
            <h3>Live editing</h3>
            <p>See your resume update as you type.</p>
          </article>

          <article className="feature">
            <span>02 /</span>
            <h3>Curated templates</h3>
            <p>Choose a design that fits your personality.</p>
          </article>

          <article className="feature">
            <span>03 /</span>
            <h3>Effortless export</h3>
            <p>Download your professional resume as a PDF.</p>
          </article>

        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <p>ResuCraft — Make your next move.</p>
        <p>© 2026 ResuCraft</p>
      </footer>

    </div>
  );
}

export default App;
