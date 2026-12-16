import React, { useEffect } from 'react';
import { CloseIcon, ExternalLinkIcon, GitHubIcon } from './Icons';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      onClick={onClose}
    >
      <div className="modal-panel" onClick={(event) => event.stopPropagation()}>
        <div className="modal-header">
          <div>
            <span className="project-category">{project.category}</span>
            <h3 id="modal-project-title" className="project-title" style={{ marginTop: 10 }}>
              {project.title}
            </h3>
            <p className="project-subtitle">{project.subtitle}</p>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close modal">
            <CloseIcon />
          </button>
        </div>

        <div className="modal-arch">{project.architecture}</div>

        <ul className="project-bullets">
          {project.highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <ul className="tag-list">
          {project.tech.map((tech) => (
            <li key={tech} className="skill-tag">
              {tech}
            </li>
          ))}
        </ul>

        <div className="project-actions">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm"
            >
              <span>Open Project Link</span>
              <ExternalLinkIcon size={14} />
            </a>
          )}
          {project.repoUrl && project.repoUrl !== project.liveUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary btn-sm"
            >
              <GitHubIcon size={15} />
              <span>Repository</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
