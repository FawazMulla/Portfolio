import { useState, useEffect, useCallback } from 'react';
import data from '../../data/projects.json';

const categoryLabel = (cat) => data.categoryLabels[cat] || cat;

const Projects = () => {
  const [filter, setFilter] = useState('all');
  const [modal, setModal] = useState(null);

  const projects = data.items;
  const categories = data.filters;

  const filteredProjects = filter === 'all'
    ? projects
    : projects.filter(p => p.category === filter);

  const openModal = (project) => {
    setModal(project);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = useCallback(() => {
    setModal(null);
    document.body.style.overflow = '';
  }, []);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') closeModal();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [closeModal]);

  return (
    <section id="projects" className="projects section-padding">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">{data.title}</h2>
          <p className="section-subtitle">{data.subtitle}</p>
        </div>

        <div className="projects-filter">
          {categories.map(cat => (
            <button
              key={cat.id}
              className={`filter-btn ${filter === cat.id ? 'active' : ''}`}
              onClick={() => setFilter(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project, index) => (
            <div
              key={index}
              className={`project-card ${project.featured ? 'featured' : ''} ${project.winner ? 'winner' : ''}`}
              onClick={() => openModal(project)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && openModal(project)}
            >
              {project.winner && (
                <div className="winner-ribbon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M6 2h12v3h3v3c0 2.2-1.8 4-4 4h-.3A6 6 0 0 1 13 15.9V18h3v2H8v-2h3v-2.1A6 6 0 0 1 7.3 12H7c-2.2 0-4-1.8-4-4V5h3V2zm-1 5v1c0 1.1.9 2 2 2V7H5zm14 0h-2v3c1.1 0 2-.9 2-2V7z"/></svg>
                  {data.winnerRibbon}
                </div>
              )}
              <div className="project-card-top">
                <span className="project-category-tag">{categoryLabel(project.category)}</span>
                <div className="project-card-top-right">
                  {project.featured && <span className="featured-badge">Featured</span>}
                  <span className="project-highlight-tag">{project.highlight}</span>
                </div>
              </div>

              <div className="project-content">
                <div className="project-title-block">
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-subtitle">{project.subtitle}</p>
                </div>

                <p className="project-description">{project.description}</p>

                <div className="project-tech">
                  {project.technologies.slice(0, 4).map((tech, idx) => (
                    <span key={idx} className="tech-badge">{tech}</span>
                  ))}
                  {project.technologies.length > 4 && (
                    <span className="tech-badge tech-badge-more">+{project.technologies.length - 4}</span>
                  )}
                </div>

                <div className="project-card-footer">
                  <span className="project-period">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
                    </svg>
                    {project.period}
                  </span>
                  <span className="project-view-more">
                    Details
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {modal && (
        <div className="project-modal-overlay" onClick={closeModal}>
          <div className={`project-modal ${modal.winner ? 'winner' : ''}`} onClick={e => e.stopPropagation()} role="dialog" aria-modal="true">
            <button className="modal-close" onClick={closeModal} aria-label="Close (Esc)">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>

            <div className="modal-header">
              {modal.winner && <div className="winner-ribbon modal-ribbon">{data.winnerRibbonModal}</div>}
              <div className="modal-header-top">
                <span className="project-category-tag">{categoryLabel(modal.category)}</span>
                <span className="project-highlight-tag">{modal.highlight}</span>
              </div>
              <h2 className="modal-title">{modal.title}</h2>
              <p className="modal-subtitle">{modal.subtitle}</p>
              <span className="modal-period">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
                </svg>
                {modal.period}
              </span>
            </div>

            <div className="modal-body">
              <div className="modal-facts">
                <div><span>Category</span><strong>{categoryLabel(modal.category)}</strong></div>
                <div><span>Timeline</span><strong>{modal.period}</strong></div>
                <div><span>Built with</span><strong>{modal.technologies.length} technologies</strong></div>
              </div>
              {(() => {
                const parts = modal.longDescription.split(/(?<=\.)\s+/).filter(Boolean);
                const [lead, ...rest] = parts;
                return (
                  <>
                    <p className="modal-lead">{lead}</p>
                    {rest.length > 0 && (
                      <div className="modal-points">
                        <h4>What makes it stand out</h4>
                        <ol>
                          {rest.map((point, i) => (
                            <li key={i}><span className="point-num">{i + 1}</span><span>{point}</span></li>
                          ))}
                        </ol>
                      </div>
                    )}
                  </>
                );
              })()}

              <div className="modal-tech">
                <h4>Tech Stack</h4>
                <div className="project-tech">
                  {modal.technologies.map((tech, idx) => (
                    <span key={idx} className="tech-badge">{tech}</span>
                  ))}
                </div>
              </div>

              {(modal.links.github || modal.links.live) && (
                <div className="modal-links">
                  {modal.links.github && (
                    <a href={modal.links.github} target="_blank" rel="noopener noreferrer" className="project-link">
                      <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                      </svg>
                      View on GitHub
                    </a>
                  )}
                  {modal.links.live && (
                    <a href={modal.links.live} target="_blank" rel="noopener noreferrer" className="project-link project-link-live">
                      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                      Live Demo
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;
