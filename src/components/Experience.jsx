const experienceData = [
  {
    company: "Sarabhai IT (Information Technology)",
    position: "Full Stack Developer",
    dates: "May 2026 – Present",
    status: "Current Position",
    description:
      "Currently contributing to multiple web application development projects across frontend and backend systems. I implement application logic, develop REST APIs, integrate databases, and build complete application workflows.",
    responsibilities: [
      "Developing responsive and interactive frontend interfaces.",
      "Building backend services and server-side application functionality.",
      "Developing and integrating REST APIs.",
      "Implementing business logic and application workflows.",
      "Managing database operations using Microsoft SQL Server.",
      "Connecting frontend components with backend APIs and database services.",
      "Debugging and improving application functionality.",
    ],
    skills: {
      Frontend: ["React.js", "JavaScript", "HTML5", "CSS3"],
      Backend: ["Node.js", "Express.js", "REST APIs"],
      Database: ["Microsoft SQL Server", "SQL"],
    },
  },
];

const projectContributions = [
  {
    title: "YouTube Clone",
    description:
      "A frontend project recreating the structure and visual experience of a video browsing interface.",
    technologies: ["HTML", "CSS", "JavaScript"],
  },
];

export default function Experience() {
  return (
    <section className="section section-alt portfolio-section" id="experience" aria-labelledby="experience-title">
      <div className="container reveal section-content">
        <p className="section-kicker">{"CAREER JOURNEY"}</p>
        <h2 className="section-title" id="experience-title">{"Professional Experience"}</h2>
        <div className="experience-timeline">
          {experienceData.map((experience) => (
            <article className="experience-entry" key={`${experience.company}-${experience.position}`}>
              <span className="experience-marker" aria-hidden="true" />
              <div className="experience-card">
                <div className="experience-card-header">
                  <div>
                    <p className="experience-company">{experience.company}</p>
                    <h3>{experience.position}</h3>
                  </div>
                  <div className="experience-meta">
                    <time>{experience.dates}</time>
                    <span className="experience-status"><span aria-hidden="true" />{experience.status}</span>
                  </div>
                </div>
                <p className="experience-description">{experience.description}</p>
                <div className="experience-details">
                  <div>
                    <h4>Key Responsibilities</h4>
                    <ul className="experience-responsibilities">
                      {experience.responsibilities.map((responsibility) => <li key={responsibility}>{responsibility}</li>)}
                    </ul>
                  </div>
                  <div className="experience-skills">
                    <h4>Technical Skills</h4>
                    {Object.entries(experience.skills).map(([group, skills]) => (
                      <div className="experience-skill-group" key={group}>
                        <span>{group}</span>
                        <ul className="experience-badges" aria-label={`${group} technologies`}>
                          {skills.map((skill) => <li key={skill}>{skill}</li>)}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="experience-projects">
          <div className="experience-subheading">
            <p className="section-kicker">{"WORK HIGHLIGHTS"}</p>
            <h3>Projects &amp; Contributions</h3>
          </div>
          <div className="experience-project-list">
            {projectContributions.map((project) => (
              <a className="experience-project" href="#projects" key={project.title}>
                <span className="experience-project-icon" aria-hidden="true">↗</span>
                <span>
                  <strong>{project.title}</strong>
                  <small>{project.description}</small>
                  <span className="experience-project-tags">
                    {project.technologies.map((technology) => <em key={technology}>{technology}</em>)}
                  </span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
