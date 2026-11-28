import Icon from '../common/Icon';
import data from '../../data/site.json';

const Footer = () => {
  const f = data.footer;
  const currentYear = new Date().getFullYear();

  const socialLinks = data.social;
  const quickLinks = f.quickLinks;

  const scrollToTop = () => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleLinkClick = (href) => (e) => {
    e.preventDefault();
    if (typeof document !== 'undefined') {
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <div className="footer-brand">
              <h3>{f.brandTitle}</h3>
              <p>
                {f.brandLines.map((line, i) => (
                  <span key={i}>{i > 0 && <br />}{line}</span>
                ))}
              </p>
            </div>
          </div>

          <div className="footer-section">
            <h4>{f.quickLinksTitle}</h4>
            <ul className="footer-links">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.href} onClick={handleLinkClick(link.href)}>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-section">
            <h4>{f.interestsTitle}</h4>
            <ul className="footer-links">
              {f.interests.map((i) => (
                <li key={i.name}><a href={i.href}>{i.name}</a></li>
              ))}
            </ul>
          </div>

          <div className="footer-section">
            <h4>{f.contactTitle}</h4>
            <div className="footer-contact">
              <div className="footer-social">
                {socialLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-link"
                    aria-label={link.name}
                  >
                    <Icon name={link.icon} />
                  </a>
                ))}
              </div>
            </div>

            <div className="availability-badge">
              <div className="status-dot"></div>
              <span>{f.availability}</span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-copyright">
            <p>&copy; {currentYear} {f.copyrightName}. All rights reserved.</p>
            <p>{f.tagline}</p>
          </div>

          <button onClick={scrollToTop} className="back-to-top">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <line x1="12" y1="19" x2="12" y2="5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <polyline points="5,12 12,5 19,12" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {f.backToTop}
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;