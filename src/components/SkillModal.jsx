import { useEffect, useRef, useState } from "react";

export default function SkillModal({ skill, onClose }) {
  const dialogRef = useRef(null);
  const [closing, setClosing] = useState(false);

  function requestClose() {
    if (closing) return;
    setClosing(true);
    window.setTimeout(onClose, 180);
  }

  useEffect(() => {
    const previousFocus = document.activeElement;
    const firstFocusable = dialogRef.current?.querySelector("button, a");
    firstFocusable?.focus();
    document.body.classList.add("skill-modal-open");

    function handleKeyDown(event) {
      if (event.key === "Escape") requestClose();
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.classList.remove("skill-modal-open");
      previousFocus?.focus();
    };
  }, []);

  return (
    <div className={`skill-modal-backdrop${closing ? " is-closing" : ""}`} onMouseDown={(event) => {
      if (event.target === event.currentTarget) requestClose();
    }}>
      <section
        className="skill-modal"
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="skill-modal-title"
      >
        <button className="skill-modal-close" type="button" onClick={requestClose} aria-label="Close skill details">
          ×
        </button>
        <div className="skill-modal-heading">
          <span className="skill-modal-logo" aria-hidden="true">{skill.logo}</span>
          <div>
            <p>{skill.category}</p>
            <h3 id="skill-modal-title">{skill.name}</h3>
          </div>
        </div>
        <p className="skill-modal-intro">{skill.intro}</p>

        <div className="skill-modal-columns">
          <div>
            <h4>Important concepts</h4>
            <ul className="skill-modal-list">
              {skill.concepts.map((concept) => <li key={concept}>{concept}</li>)}
            </ul>
          </div>
          <div>
            <h4>How I use it</h4>
            <ul className="skill-modal-list">
              {skill.applications.map((application) => <li key={application}>{application}</li>)}
            </ul>
          </div>
        </div>

        <div className="skill-modal-code">
          <div className="skill-modal-code-bar">
            <span><i /><i /><i /></span>
            <small>{skill.code.language}</small>
          </div>
          <pre><code>{skill.code.lines.map((line, lineIndex) => (
            <span className="skill-code-line" key={lineIndex}>
              <b>{String(lineIndex + 1).padStart(2, "0")}</b>
              {line.map((part, partIndex) => <span className={`skill-code-${part.type || "plain"}`} key={partIndex}>{part.text}</span>)}
              {"\n"}
            </span>
          ))}</code></pre>
        </div>

        <div className="skill-modal-projects">
          <h4>Related projects</h4>
          {skill.projects.length ? skill.projects.map((project) => (
            <a className="skill-project-link" href={project.href} key={project.name}>
              <span><strong>{project.name}</strong><small>{project.description}</small></span>
              <em>{project.label} ↗</em>
            </a>
          )) : (
            <p className="skill-modal-empty">No specific repository link has been added for this technology yet.</p>
          )}
        </div>
      </section>
    </div>
  );
}
