import React, { useState } from 'react';
import { ExternalLinkIcon, GitHubIcon } from './Icons';
import ProjectModal from './ProjectModal';

const CATEGORIES = ['All', 'Full-Stack', 'Frontend & API', 'Java Backend', 'IoT & ML'];

export default function Projects({ projects, githubRepos, githubStatus, githubUrl }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeProject, setActiveProject] = useState(null);

  const filteredProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Projects</span>
          <h2 className="section-title">Featured Engineering Work</h2>
          <p className="section-subtitle">
            Full-stack e-commerce systems, REST-driven job portals, modular Core Java
            applications, and cloud-connected IoT machine learning work.
          </p>
        </div>

        <div className="filter-bar" role="tablist" aria-label="Filter projects by category">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              className={`filter-pill ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project) => {
            const hasLink = Boolean(project.liveUrl || project.repoUrl);
            const primaryUrl = project.liveUrl || project.repoUrl;

            return (
              <article key={project.id} className="project-card">
                <div className="project-top">
                  <div className="project-meta-row">
                    <span className="project-category">{project.category}</span>
                    {hasLink && (
                      <a
                        href={primaryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="meta-chip"
                        title={project.linkLabel}
                      >
                        <ExternalLinkIcon size={14} />
                        <span>Project Link</span>
                      </a>
                    )}
                  </div>

                  <div>
                    <h3 className="project-title">{project.title}</h3>
                    <p className="project-subtitle">{project.subtitle}</p>
                  </div>

                  <ul className="project-bullets">
                    {project.highlights.slice(0, 3).map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>

                <div className="project-footer">
                  <ul className="tag-list">
                    {project.tech.map((item) => (
                      <li key={`${project.id}-${item}`} className="skill-tag">
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="project-actions">
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => setActiveProject(project)}
                    >
                      View Details
                    </button>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-primary btn-sm"
                      >
                        <span>{project.linkLabel || 'Live Demo'}</span>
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
                        <GitHubIcon size={14} />
                        <span>GitHub</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Live GitHub REST API integration via Fetch API & Async/Await */}
        <div className="github-strip">
          <div className="github-strip-head">
            <div>
              <h3 className="skill-card-title">Live GitHub Repositories (@LIKITH-AFK)</h3>
              <p className="skill-card-desc">
                Fetched dynamically via REST API using JavaScript Fetch API &amp; Async/Await.
              </p>
            </div>
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary btn-sm"
            >
              <GitHubIcon size={16} />
              <span>View Full Profile</span>
            </a>
          </div>

          {githubStatus === 'loading' && (
            <p className="skill-card-desc">Loading repositories from GitHub REST API...</p>
          )}

          {githubStatus === 'error' && (
            <p className="skill-card-desc">
              Could not reach GitHub REST API right now. Visit{' '}
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: 'var(--accent-primary)', textDecoration: 'underline' }}
              >
                github.com/LIKITH-AFK
              </a>{' '}
              directly to browse all repositories.
            </p>
          )}

          {githubStatus === 'success' && githubRepos.length === 0 && (
            <p className="skill-card-desc">
              No public non-fork repositories returned yet. Visit{' '}
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: 'var(--accent-primary)', textDecoration: 'underline' }}
              >
                github.com/LIKITH-AFK
              </a>
              .
            </p>
          )}

          {githubStatus === 'success' && githubRepos.length > 0 && (
            <div className="github-repos-grid">
              {githubRepos.slice(0, 6).map((repo) => (
                <a
                  key={repo.id}
                  href={repo.htmlUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="repo-mini-card"
                >
                  <div className="repo-mini-name">
                    <span>{repo.name}</span>
                    <ExternalLinkIcon size={14} />
                  </div>
                  <p className="repo-mini-desc">{repo.description}</p>
                  <div className="repo-mini-meta">
                    <span>{repo.language}</span>
                    <span>★ {repo.stars}</span>
                  </div>
                </a>
              ))}
            </div>
          )}
        </div>
      </div>

      {activeProject && (
        <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
      )}
    </section>
  );
}
