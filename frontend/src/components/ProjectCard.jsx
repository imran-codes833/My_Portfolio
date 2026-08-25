import React from 'react';
import { motion } from 'framer-motion';
import './ProjectCard.css';

const ProjectCard = ({ project, variant = 'default' }) => {
  const techList = (project.technology_used || '')
    .split(',')
    .map((tech) => tech.trim())
    .filter(Boolean);
  const projectLinks = [
    project.github_link ? { href: project.github_link, label: 'GitHub', variant: 'secondary' } : null,
  ].filter(Boolean);
  const backgroundStyle = project.image ? { backgroundImage: `url(${project.image})` } : undefined;

  return (
    <motion.div
      className={`project-card project-card-${variant}`}
      style={backgroundStyle}
      whileHover={{ y: -10, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300 }}
    >
      <h3 className="project-card__title">{project.title}</h3>

      <div className="project-card__container">
        <div className="project-card__text-block">
          <p className="project-card__description">{project.description}</p>
          <div className="project-card__tech">
            {techList.slice(0, 5).map((tech, index) => (
              <span key={index} className="tech-tag">
                {tech}
              </span>
            ))}
          </div>
          <div className="project-links">
            {projectLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className={`btn ${link.variant}`}
              >
                {link.label}
              </a>
            ))}
            {!projectLinks.length && (
              <span className="project-status">Project links can be added here</span>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
