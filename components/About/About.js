import React from 'react';
import Icon from '../common/Icon';
import { richText } from '../../utils/content';
import data from '../../data/about.json';

const About = () => {
  return (
    <section id="about" className="about section-padding">
      <div className="container">
        <div className="about-content">
          <div className="about-text">
            <div className="section-header">
              <h2 className="section-title">{data.title}</h2>
              <p className="section-subtitle">{data.subtitle}</p>
            </div>

            <div className="about-description">
              {data.paragraphs.map((p, i) => (
                <p key={i}>{richText(p, React)}</p>
              ))}
            </div>

            <div className="about-highlights">
              {data.highlights.map((h) => (
                <div key={h.title} className="highlight-item">
                  <div className="highlight-icon"><Icon name={h.icon} /></div>
                  <div>
                    <h4>{h.title}</h4>
                    <p>{h.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="about-metrics">
            <div className="metrics-grid">
              {data.metrics.map((achievement, index) => (
                <div key={index} className="metric-card">
                  <div className="metric-value">{achievement.metric}</div>
                  <div className="metric-label">{achievement.label}</div>
                  <div className="metric-description">{achievement.description}</div>
                </div>
              ))}
            </div>

            <div className="about-cta">
              <h3>{data.cta.title}</h3>
              <p>{data.cta.text}</p>
              <div className="cta-buttons">
                <a href="#contact" className="btn btn-primary">
                  {data.cta.primary}
                </a>
                <a href="#projects" className="btn btn-secondary">
                  {data.cta.secondary}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;