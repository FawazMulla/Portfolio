const Education = () => {
  const education = {
    title: "Information Technology Student",
    company: "M.H Saboo Siddik College of Engineering",
    period: "Aug 2023 - 2027",
    location: "Mumbai, Maharashtra",
    type: "Bachelor of Engineering",
    description: "Pursuing Bachelor of Engineering in Information Technology at Mumbai University with a strong focus on full-stack development, cloud, and AI integration.",
    achievements: [
      "Maintaining a CGPA of 8.19/10 across coursework in software engineering, databases, and systems",
      "Strong foundation in Data Structures, Algorithms, and Database Design through hands-on learning",
      "Designed, built, and deployed multiple full-stack web applications using modern technologies",
      "Active member of the ACM Chapter of MHSSCE"
    ],
    technologies: ["Coding", "Database", "System Design", "DSA", "Version Control", "Cloud", "Networking"]
  };

  return (
    <section id="education" className="experience education section-padding">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Where I&apos;m studying</h2>
          <p className="section-subtitle">Education.</p>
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
