import data from '../../data/education.json';

const Education = () => {
  const education = data.items[0];

  return (
    <section id="education" className="experience education section-padding">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">{data.title}</h2>
          <p className="section-subtitle">{data.subtitle}</p>
        </div>
        <div className="experience-timeline">
          <div className="timeline-item is-past">
            <div className="timeline-content">
              <div className="experience-card">
                <div className="card-header">
                  <div className="job-info">
                    <h3 className="job-title">{education.title}</h3>
                    <div className="company-info">
                      <span className="company-name">{education.company}</span>
                      <span className="job-type">{education.type}</span>
                    </div>
                  </div>
                  <div className="job-meta">
                    <div className="job-period">{education.period}</div>
                    <div className="job-location">{education.location}</div>
                  </div>
                </div>
                <p className="job-description">{education.description}</p>
                <div className="achievements">
                  <h4>Highlights</h4>
                  <ul>
                    {education.achievements.map((a, i) => <li key={i}>{a}</li>)}
                  </ul>
                </div>
                <div className="technologies">
                  <h4>Focus Areas</h4>
                  <div className="tech-tags">
                    {education.technologies.map((t, i) => <span key={i} className="tech-tag">{t}</span>)}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
