import { useState } from 'react';
import { asset } from '../../utils/content';
import data from '../../data/skills.json';

const Skills = () => {
  const [activeTab, setActiveTab] = useState('technical');

  const technicalSkills = data.technical;
  const certifications = data.certifications;
  const academicSkills = data.academic;

  return (
    <section id="skills" className="skills section-padding">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">{data.title}</h2>
          <p className="section-subtitle">{data.subtitle}</p>
        </div>

        <div className="skills-tabs">
          <button
            className={`tab-btn ${activeTab === 'technical' ? 'active' : ''}`}
            onClick={() => setActiveTab('technical')}
          >
            {data.tabs.technical}
          </button>
          <button
            className={`tab-btn ${activeTab === 'certifications' ? 'active' : ''}`}
            onClick={() => setActiveTab('certifications')}
          >
            {data.tabs.certifications}
          </button>
          <button
            className={`tab-btn ${activeTab === 'academic' ? 'active' : ''}`}
            onClick={() => setActiveTab('academic')}
          >
            {data.tabs.academic}
          </button>
        </div>

        <div className="skills-content">
          {activeTab === 'technical' && (
            <div className="technical-skills">
              {technicalSkills.map((category, index) => (
                <div key={index} className="skill-category">
                  <h3 className="category-title">{category.category}</h3>
                  <div className="skills-grid">
                    {category.skills.map((skill, skillIndex) => (
                      <div key={skillIndex} className="skill-card">
                        <img src={asset(skill.logo)} alt={skill.name} className="skill-logo" />
                        <h4 className="skill-name">{skill.name}</h4>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'certifications' && (
            <div className="certifications-grid">
              {certifications.map((cert, index) => (
                <div
                  key={index}
                  className="certification-card"
                  onClick={() => cert.link && window.open(cert.link, '_blank', 'noopener,noreferrer')}
                  style={cert.link ? { cursor: 'pointer' } : {}}
                >
                  <div className="cert-header">
                    <div className="cert-logo-wrap">
                      <img
                        src={asset(cert.logo)}
                        alt={cert.issuer}
                        className="cert-logo"
                        onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex'; }}
                      />
                      <div className="cert-logo-fallback" style={{ background: cert.logoColor, display: 'none' }}>
                        {cert.logoFallback}
                      </div>
                    </div>
                    <div className="cert-level">{cert.level}</div>
                  </div>
                  <div className="cert-content">
                    <h4 className="cert-name">{cert.name}</h4>
                    <p className="cert-issuer">{cert.issuer}</p>
                    <div className="cert-footer">
                      <span className="cert-year">{cert.year}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'academic' && (
            <div className="academic-skills">
              <div className="academic-grid">
                {academicSkills.map((skill, index) => (
                  <div key={index} className="academic-card">
                    <div className="academic-header">
                      <img src={asset(skill.logo)} alt={skill.name} className="academic-logo" />
                      <h4 className="academic-name">{skill.name}</h4>
                    </div>
                    <p className="academic-description">{skill.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section >
  );
};

export default Skills;