import React from "react";
import { Link } from "react-router-dom";

export default function About({ sharedBasicInfo, resumeBasicInfo }) {
  const paragraphs = (resumeBasicInfo?.description || "").split("\n\n").filter(Boolean);
  return (
    <section id="about" aria-labelledby="about-heading" style={{padding: "clamp(1.5rem, 5vw, 4rem) 1rem"}}>
      <div className="portfolio-shell" style={{maxWidth: 1100, margin: "0 auto"}}>
        <div className="section-intro">
          <span className="eyebrow">DEVELOPER / INSTRUCTOR / LIFELONG LEARNER</span>
          <h2 id="about-heading">{resumeBasicInfo?.section_name?.about || "About me"}</h2>
        </div>
        <div className="row align-items-start">
          <div className="col-md-4 mb-4">
            {sharedBasicInfo?.image && <img src={"images/" + sharedBasicInfo.image} alt="Jason Timm" style={{width: "100%", maxWidth: 320, borderRadius: 20, objectFit: "cover"}} />}
            <h3 style={{marginTop: "1.25rem"}}>Jason Timm</h3>
            <p>JavaScript Developer &amp; Software Development Instructor</p>
            <div className="project-tech">
              {["JavaScript", "React", "React Native", "Node.js", "Express", "PostgreSQL"].map(tech => <span key={tech}>{tech}</span>)}
            </div>
          </div>
          <div className="col-md-8">
            <h3 style={{fontSize: "clamp(1.5rem, 3vw, 2.2rem)", lineHeight: 1.3, marginBottom: "1.25rem"}}>{resumeBasicInfo?.description_header}</h3>
            <div style={{fontSize: "1.125rem", lineHeight: 1.8, textAlign: "left"}}>
              {paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
            </div>
            <Link className="project-link" to="/">Explore my projects <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </div>
    </section>
  );
}
