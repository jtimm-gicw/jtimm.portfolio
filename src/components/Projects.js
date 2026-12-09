import React, { useState } from "react";

const categories = ["All", "Full-stack web", "React web app", "Mobile application", "Backend & architecture", "Business web app", "Other"];

export default function Projects({ resumeProjects = [], resumeBasicInfo }) {
  const [filter, setFilter] = useState("All");
  const projects = resumeProjects || [];
  const visible = projects.filter((project) => filter === "All" || (project.category || "Other") === filter);
  return (
    <section id="portfolio" aria-labelledby="projects-heading">
      <div className="portfolio-shell">
        <div className="section-intro">
          <span className="eyebrow">SELECTED WORK / 2023—2026</span>
          <h2 id="projects-heading">{resumeBasicInfo?.section_name?.projects || "Featured projects"}</h2>
          <p>From full-stack React experiences to mobile apps and event-driven systems, these projects show how I approach real problems with thoughtful design and maintainable code.</p>
        </div>
        <div className="project-filters" role="group" aria-label="Filter projects">
          {categories.map((category) => (
            <button key={category} type="button" className={`filter-chip ${filter === category ? "active" : ""}`} aria-pressed={filter === category} onClick={() => setFilter(category)}>{category}</button>
          ))}
        </div>
        <div className="project-grid">
          {visible.map((project, i) => (
            <article className="project-card" key={project.url || project.title}>
              <div className={`project-art project-art-${(projects.indexOf(project) % 5) + 1}`} aria-hidden="true">
                <span className="project-art-index">{String(projects.indexOf(project) + 1).padStart(2, "0")}</span>
                <span className="project-art-symbol">{project.category === "Mobile application" ? "◈" : project.category === "Backend & architecture" ? "{ }" : project.category === "React web app" ? "✳" : "⌘"}</span>
                <span className="project-art-type">{project.category || "Web project"}</span>
              </div>
              <div className="project-content">
                <div className="project-meta"><span>{project.category || "Other"}</span><span>{project.startDate}</span></div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                {project.highlights?.length > 0 && <ul className="project-highlights">{project.highlights.map(item => <li key={item}>{item}</li>)}</ul>}
                <div className="project-tech">{(project.technologies || []).map(tech => <span key={tech.name}>{tech.name}</span>)}</div>
                {project.backendUrl && <a className="project-link" href={project.backendUrl} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.title} backend on GitHub (opens in new tab)`}>View backend on GitHub <span aria-hidden="true">↗</span></a>}
                {project.url && <a className="project-link" href={project.url} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.title} on GitHub (opens in new tab)`}>View project on GitHub <span aria-hidden="true">↗</span></a>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
