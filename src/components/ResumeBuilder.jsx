
import { useState, useEffect } from "react";
import "./ResumeBuilder.css";

const sections = [
  "Personal Details",
  "Education",
  "Experience",
  "Projects",
  "Skills",
  "Templates"
];

function getSavedData(key, defaultValue) {
  try {
    const savedData = localStorage.getItem(key);

    return savedData
      ? JSON.parse(savedData)
      : defaultValue;
  } catch {
    return defaultValue;
  }
}

function ResumeBuilder({ onBack }) {

  const [activeSection, setActiveSection] = useState(0);

 
const [personalDetails, setPersonalDetails] = useState(() =>
  getSavedData("resucraft-personal", {
    fullName: "",
    jobTitle: "",
    email: "",
    phone: "",
    location: "",
    summary: ""
  })
);

const [education, setEducation] = useState(() =>
  getSavedData("resucraft-education", [
    {
      id: 1,
      degree: "",
      institution: "",
      year: ""
    }
  ])
);

const [experience, setExperience] = useState(() =>
  getSavedData("resucraft-experience", [
    {
      id: 1,
      role: "",
      company: "",
      duration: "",
      description: ""
    }
  ])
);

const [projects, setProjects] = useState(() =>
  getSavedData("resucraft-projects", [
    {
      id: 1,
      title: "",
      technologies: "",
      link: "",
      description: ""
    }
  ])
);

const [skills, setSkills] = useState(() =>
  getSavedData("resucraft-skills", [])
);

const [skillInput, setSkillInput] = useState("");

const [template, setTemplate] = useState(() =>
  getSavedData("resucraft-template", "classic")
);

useEffect(() => {
  localStorage.setItem(
    "resucraft-personal",
    JSON.stringify(personalDetails)
  );

  localStorage.setItem(
    "resucraft-education",
    JSON.stringify(education)
  );

  localStorage.setItem(
    "resucraft-experience",
    JSON.stringify(experience)
  );

  localStorage.setItem(
    "resucraft-projects",
    JSON.stringify(projects)
  );

  localStorage.setItem(
    "resucraft-skills",
    JSON.stringify(skills)
  );

  localStorage.setItem(
  "resucraft-template",
  JSON.stringify(template)
);

}, [personalDetails, education, experience, projects, skills, template]);



function handlePersonalChange(event) {
  const { name, value } = event.target;

  setPersonalDetails((previousDetails) => ({
    ...previousDetails,
    [name]: value
  }));
}

function addEducation() {
  setEducation((prev) => [
    ...prev,
    {
      id: Date.now(),
      degree: "",
      institution: "",
      year: ""
    }
  ]);
}

function updateEducation(id, field, value) {
  setEducation((prev) =>
    prev.map((item) =>
      item.id === id
        ? { ...item, [field]: value }
        : item
    )
  );
}

function removeEducation(id) {
  setEducation((prev) =>
    prev.filter((item) => item.id !== id)
  );
}

function addExperience() {
  setExperience((prev) => [
    ...prev,
    {
      id: Date.now(),
      role: "",
      company: "",
      duration: "",
      description: ""
    }
  ]);
}

function updateExperience(id, field, value) {
  setExperience((prev) =>
    prev.map((item) =>
      item.id === id
        ? { ...item, [field]: value }
        : item
    )
  );
}

function removeExperience(id) {
  setExperience((prev) =>
    prev.filter((item) => item.id !== id)
  );
}

function addProject() {
  setProjects((prev) => [
    ...prev,
    {
      id: Date.now(),
      title: "",
      technologies: "",
      link: "",
      description: ""
    }
  ]);
}

function updateProject(id, field, value) {
  setProjects((prev) =>
    prev.map((item) =>
      item.id === id
        ? { ...item, [field]: value }
        : item
    )
  );
}

function removeProject(id) {
  setProjects((prev) =>
    prev.filter((item) => item.id !== id)
  );
}

function addSkill() {
  const newSkill = skillInput.trim();

  if (newSkill === "") return;

  if (skills.includes(newSkill)) return;

  setSkills((prev) => [...prev, newSkill]);
  setSkillInput("");
}

function removeSkill(skill) {
  setSkills((prev) =>
    prev.filter((item) => item !== skill)
  );
}

function exportPDF() {
  if (!personalDetails.fullName.trim()) {
    alert("Please enter your full name before exporting.");
    return;
  }

  window.print();
}

  return (
    <div className="builder">

      {/* Top Navigation */}
      <header className="builder-header">

        <button className="back-btn" onClick={onBack}>
          ← Back to home
        </button>

        <div className="logo">
          ResuCraft<span>.</span>
        </div>

        <button
  className="primary-btn"
  onClick={exportPDF}
>
  Export PDF ↓
</button>

      </header>

      <div className="builder-layout">

        {/* Sidebar */}
        <aside className="builder-sidebar">

          <p className="sidebar-label">
            YOUR WORKSPACE
          </p>

          <h2>Build your resume</h2>

          <nav className="section-nav">

            {sections.map((section, index) => (
              <button
                key={section}
                className={
                  activeSection === index
                    ? "section-btn active"
                    : "section-btn"
                }
                onClick={() => setActiveSection(index)}
              >
                <span>0{index + 1}</span>
                {section}
              </button>
            ))}

          </nav>

          <div className="sidebar-note">
            Your next chapter starts here.
          </div>

        </aside>

        {/* Form Area */}
        <main className="editor-panel">

          <p className="eyebrow">
            SECTION 0{activeSection + 1}
          </p>

          <h1>{sections[activeSection]}</h1>

          {activeSection === 0 ? (
            
<div className="resume-form">

  <p className="editor-description">
    Let's start with the basics.
  </p>

  <div className="form-group">
    <label htmlFor="fullName">Full name</label>
    <input
      id="fullName"
      name="fullName"
      type="text"
      placeholder="Alex Morgan"
      value={personalDetails.fullName}
      onChange={handlePersonalChange}
    />
  </div>

  <div className="form-group">
    <label htmlFor="jobTitle">Job title</label>
    <input
      id="jobTitle"
      name="jobTitle"
      type="text"
      placeholder="Frontend Developer"
      value={personalDetails.jobTitle}
      onChange={handlePersonalChange}
    />
  </div>

  <div className="form-group">
    <label htmlFor="email">Email address</label>
    <input
      id="email"
      name="email"
      type="email"
      placeholder="alex@example.com"
      value={personalDetails.email}
      onChange={handlePersonalChange}
    />
  </div>

  <div className="form-group">
    <label htmlFor="phone">Phone number</label>
    <input
      id="phone"
      name="phone"
      type="tel"
      placeholder="+91 98765 43210"
      value={personalDetails.phone}
      onChange={handlePersonalChange}
    />
  </div>

  <div className="form-group">
    <label htmlFor="location">Location</label>
    <input
      id="location"
      name="location"
      type="text"
      placeholder="City, Country"
      value={personalDetails.location}
      onChange={handlePersonalChange}
    />
  </div>

  <div className="form-group">
    <label htmlFor="summary">Professional summary</label>
    <textarea
      id="summary"
      name="summary"
      rows="5"
      placeholder="Write a short introduction..."
      value={personalDetails.summary}
      onChange={handlePersonalChange}
    />
  </div>

</div>

         
) : activeSection === 1 ? (

  <div className="resume-form">

    <p className="editor-description">
      Add your educational qualifications.
    </p>

    {education.map((item, index) => (

      <div className="entry-card" key={item.id}>

        <div className="entry-header">
          <h3>Education {index + 1}</h3>

          <button
            className="remove-btn"
            onClick={() => removeEducation(item.id)}
          >
            Remove
          </button>
        </div>

        <div className="form-group">
          <label>Degree</label>
          <input
            type="text"
            placeholder="B.Tech in Artificial Intelligence"
            value={item.degree}
            onChange={(e) =>
              updateEducation(item.id, "degree", e.target.value)
            }
          />
        </div>

        <div className="form-group">
          <label>Institution</label>
          <input
            type="text"
            placeholder="College or university name"
            value={item.institution}
            onChange={(e) =>
              updateEducation(item.id, "institution", e.target.value)
            }
          />
        </div>

        <div className="form-group">
          <label>Year</label>
          <input
            type="text"
            placeholder="2023 - 2027"
            value={item.year}
            onChange={(e) =>
              updateEducation(item.id, "year", e.target.value)
            }
          />
        </div>

      </div>
    ))}

    <button
      className="add-entry-btn"
      onClick={addEducation}
    >
      + Add Education
    </button>

  </div>


) : activeSection === 2 ? (

  <div className="resume-form">

    <p className="editor-description">
      Add your professional experience.
    </p>

    {experience.map((item, index) => (

      <div className="entry-card" key={item.id}>

        <div className="entry-header">
          <h3>Experience {index + 1}</h3>

          <button
            className="remove-btn"
            onClick={() => removeExperience(item.id)}
          >
            Remove
          </button>
        </div>

        <div className="form-group">
          <label>Job role</label>
          <input
            type="text"
            placeholder="Frontend Developer Intern"
            value={item.role}
            onChange={(e) =>
              updateExperience(item.id, "role", e.target.value)
            }
          />
        </div>

        <div className="form-group">
          <label>Company</label>
          <input
            type="text"
            placeholder="Company name"
            value={item.company}
            onChange={(e) =>
              updateExperience(item.id, "company", e.target.value)
            }
          />
        </div>

        <div className="form-group">
          <label>Duration</label>
          <input
            type="text"
            placeholder="June 2026 - August 2026"
            value={item.duration}
            onChange={(e) =>
              updateExperience(item.id, "duration", e.target.value)
            }
          />
        </div>

        <div className="form-group">
          <label>Description</label>
          <textarea
            rows="4"
            placeholder="Describe your responsibilities..."
            value={item.description}
            onChange={(e) =>
              updateExperience(item.id, "description", e.target.value)
            }
          />
        </div>

      </div>
    ))}

    <button
      className="add-entry-btn"
      onClick={addExperience}
    >
      + Add Experience
    </button>

  </div>


) : activeSection === 3 ? (

  <div className="resume-form">

    <p className="editor-description">
      Showcase your best projects.
    </p>

    {projects.map((item, index) => (

      <div className="entry-card" key={item.id}>

        <div className="entry-header">
          <h3>Project {index + 1}</h3>

          <button
            className="remove-btn"
            onClick={() => removeProject(item.id)}
          >
            Remove
          </button>
        </div>

        <div className="form-group">
          <label>Project title</label>
          <input
            type="text"
            placeholder="ResuCraft - Resume Builder"
            value={item.title}
            onChange={(e) =>
              updateProject(item.id, "title", e.target.value)
            }
          />
        </div>

        <div className="form-group">
          <label>Technologies used</label>
          <input
            type="text"
            placeholder="React, JavaScript, CSS"
            value={item.technologies}
            onChange={(e) =>
              updateProject(item.id, "technologies", e.target.value)
            }
          />
        </div>

        <div className="form-group">
          <label>Project link (optional)</label>
          <input
            type="url"
            placeholder="https://github.com/username/project"
            value={item.link}
            onChange={(e) =>
              updateProject(item.id, "link", e.target.value)
            }
          />
        </div>

        <div className="form-group">
          <label>Description</label>
          <textarea
            rows="4"
            placeholder="Describe your project and its features..."
            value={item.description}
            onChange={(e) =>
              updateProject(item.id, "description", e.target.value)
            }
          />
        </div>

      </div>
    ))}

    <button
      className="add-entry-btn"
      onClick={addProject}
    >
      + Add Project
    </button>

  </div>


) : activeSection === 4 ? (

  <div className="resume-form">

    <p className="editor-description">
      Highlight your technical and professional skills.
    </p>

    <div className="form-group">
      <label htmlFor="skill">Add a skill</label>

      <div className="skill-input-row">

        <input
          id="skill"
          type="text"
          placeholder="e.g. JavaScript"
          value={skillInput}
          onChange={(e) => setSkillInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") addSkill();
          }}
        />

        <button
          className="primary-btn"
          onClick={addSkill}
        >
          Add
        </button>

      </div>
    </div>

    <div className="skills-list">

      {skills.map((skill) => (

        <div className="skill-tag" key={skill}>

          <span>{skill}</span>

          <button
            onClick={() => removeSkill(skill)}
            aria-label={`Remove ${skill}`}
          >
            ×
          </button>

        </div>

      ))}

    </div>

  </div>


) : (

  <div className="resume-form">

    <p className="editor-description">
      Choose a design that reflects your personality.
    </p>

    <div className="template-options">

      {["classic", "modern", "editorial"].map((item) => (

        <button
          key={item}
          className={`template-option ${
            template === item ? "selected" : ""
          }`}
          onClick={() => setTemplate(item)}
        >

          <div className={`template-thumbnail ${item}`}>
            <div className="thumbnail-heading"></div>
            <div className="thumbnail-line"></div>
            <div className="thumbnail-line"></div>
            <div className="thumbnail-line short"></div>
            <div className="thumbnail-heading"></div>
            <div className="thumbnail-line"></div>
            <div className="thumbnail-line short"></div>
          </div>

          <h3>{item}</h3>

          <span>
            {template === item ? "Selected ✓" : "Select template"}
          </span>

        </button>

      ))}

    </div>

  </div>

)}




          {/* Step Navigation */}
          <div className="editor-actions">

            <button
              className="secondary-btn"
              disabled={activeSection === 0}
              onClick={() =>
                setActiveSection(activeSection - 1)
              }
            >
              ← Previous
            </button>

            <button
              className="primary-btn"
              disabled={activeSection === sections.length - 1}
              onClick={() =>
                setActiveSection(activeSection + 1)
              }
            >
              Next →
            </button>

          </div>

        </main>

        {/* Resume Preview */}
        <aside className="preview-panel">

          <div className="preview-toolbar">
            <span>LIVE PREVIEW</span>
            <span>A4 Document</span>
          </div>



<article className={`builder-paper template-${template}`}>

  <h2>{personalDetails.fullName || "Your Name"}</h2>

  <p className="paper-role">
    {personalDetails.jobTitle}
  </p>

  <p className="paper-contact">
    {[
      personalDetails.email,
      personalDetails.phone,
      personalDetails.location
    ].filter(Boolean).join(" · ")}
  </p>

  <hr />

  {personalDetails.summary.trim() && (
    <section>
      <h3>Professional Summary</h3>
      <p>{personalDetails.summary}</p>
    </section>
  )}

  {education.some(item => item.degree || item.institution || item.year) && (
    <section>
      <h3>Education</h3>

      {education.filter(item => item.degree || item.institution || item.year).map(item => (
        <div className="preview-entry" key={item.id}>
          <strong>{item.degree}</strong>
          <p>{item.institution}</p>
          <p>{item.year}</p>
        </div>
      ))}
    </section>
  )}

  {experience.some(item => item.role || item.company || item.duration || item.description) && (
    <section>
      <h3>Experience</h3>

      {experience.filter(item => item.role || item.company || item.duration || item.description).map(item => (
        <div className="preview-entry" key={item.id}>
          <strong>{item.role}</strong>
          <p>{item.company}</p>
          <p>{item.duration}</p>
          <p>{item.description}</p>
        </div>
      ))}
    </section>
  )}

  {projects.some(item => item.title || item.technologies || item.link || item.description) && (
    <section>
      <h3>Projects</h3>

      {projects.filter(item => item.title || item.technologies || item.link || item.description).map(item => (
        <div className="preview-entry" key={item.id}>
          <strong>{item.title}</strong>
          <p>{item.technologies}</p>
          <p>{item.link}</p>
          <p>{item.description}</p>
        </div>
      ))}
    </section>
  )}

  {skills.length > 0 && (
    <section>
      <h3>Skills</h3>
      <p>{skills.join(" · ")}</p>
    </section>
  )}

</article>


        </aside>

      </div>
    </div>
  );
}

export default ResumeBuilder;
