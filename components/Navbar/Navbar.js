import { useState, useEffect } from 'react';
import site from '../../data/site.json';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [active, setActive] = useState('#home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const ids = site.navbar.items.map((i) => i.href.slice(1));
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      let cur = 'home';
      ids.forEach((id) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) cur = id;
      });
      setActive('#' + cur);
    };
    handleScroll();

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = site.navbar.items;

  const scrollToSection = (href) => {
    if (typeof window !== 'undefined') {
      const element = document.querySelector(href);
      if (element) {
        const navbarHeight = 80; // Account for fixed navbar
        const elementPosition = element.offsetTop - navbarHeight;
        
        window.scrollTo({
          top: elementPosition,
          behavior: 'smooth'
        });
      }
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <div className="navbar-content">
          <div className="navbar-brand">
            <span className="brand-text">{site.name}</span>
          </div>

          <div id="site-menu" data-mobile-menu data-open={isMobileMenuOpen ? 'true' : 'false'} className={`navbar-menu ${isMobileMenuOpen ? 'active' : ''}`}>
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => { e.preventDefault(); scrollToSection(item.href); }}
                className={`navbar-link ${active === item.href ? 'active' : ''}`}
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="navbar-actions">
            
            <a 
              href="#contact" 
              className="btn btn-primary"
              onClick={(e) => {
                e.preventDefault();
                if (typeof window !== 'undefined') {
                  const contactSection = document.querySelector('#contact');
                  if (contactSection) {
                    const navbarHeight = 80; // Account for fixed navbar
                    const elementPosition = contactSection.offsetTop - navbarHeight;
                    
                    window.scrollTo({
                      top: elementPosition,
                      behavior: 'smooth'
                    });
                  }
                }
              }}
            >
              {site.navbar.ctaLabel}
            </a>
          </div>
          <button
            aria-label="Menu"
            aria-expanded={isMobileMenuOpen}
            aria-controls="site-menu"
            className={`mobile-menu-toggle ${isMobileMenuOpen ? 'active' : ''}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;