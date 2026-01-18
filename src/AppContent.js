import React from "react";
import "./ProjectCard.css";

const ProjectCard = ({ project }) => {
  return (
    <div className="project-card">
      <strong>{project.title}</strong>
      <p>{project.description}</p>
    </div>
  );
};

export default ProjectCard;
