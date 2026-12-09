import React from "react";

export default function Footer({ sharedBasicInfo }) {
  const social = sharedBasicInfo?.social || [];
  return (
    <footer id="contact">
      <div className="container text-center">
        <h2 className="footer-heading">Have a project in mind?</h2>
        <p>Explore my work and connect with me to discuss web or mobile projects.</p>
        <div className="footer-links">
          {social.map(item => <a key={item.name} href={item.url} target="_blank" rel="noopener noreferrer">{item.name === "github" ? "GitHub ↗" : "LinkedIn ↗"}</a>)}
        </div>
        <small>© {new Date().getFullYear()} {sharedBasicInfo?.name || "Jason Timm"}. Built with React.</small>
      </div>
    </footer>
  );
}
