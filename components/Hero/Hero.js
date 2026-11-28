import { useEffect, useState, useMemo, useRef } from 'react';
import Image from 'next/image';
import { getAssetPath } from '../../utils/paths';

const Hero = () => {
  const [displayText, setDisplayText] = useState('');
  const heroRef = useRef(null);
  const [counts, setCounts] = useState({ cgpa: 0, projects: 0, certs: 0 });

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return undefined;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf;
    const onMove = (e) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        el.style.setProperty('--mx', (x * 100).toFixed(1) + '%');
        el.style.setProperty('--my', (y * 100).toFixed(1) + '%');
        el.style.setProperty('--px', ((x - 0.5) * 2).toFixed(3));
        el.style.setProperty('--py', ((y - 0.5) * 2).toFixed(3));
      });
    };
    if (!reduce) el.addEventListener('mousemove', onMove);

    const targets = { cgpa: 8.19, projects: 25, certs: 9 };
    const start = performance.now() + 700;
    const dur = reduce ? 1 : 1600;
    let f;
    const tick = (now) => {
      const t = Math.min(Math.max((now - start) / dur, 0), 1);
      const k = 1 - Math.pow(1 - t, 3);
      setCounts({ cgpa: targets.cgpa * k, projects: Math.round(targets.projects * k), certs: Math.round(targets.certs * k) });
      if (t < 1) f = requestAnimationFrame(tick);
    };
    f = requestAnimationFrame(tick);
    return () => { el.removeEventListener('mousemove', onMove); cancelAnimationFrame(raf); cancelAnimationFrame(f); };
  }, []);

  const roles = useMemo(() => [
    'IT Student',
    'Full stack Developer',
    'Solutions Architect',
    'Tech Enthusiast',
    'Database Engineer'
  ], []);

  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (charIndex < currentRole.length) {
          setDisplayText(currentRole.substring(0, charIndex + 1));
          setCharIndex(charIndex + 1);
        } else {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        if (charIndex > 0) {
          setDisplayText(currentRole.substring(0, charIndex - 1));
          setCharIndex(charIndex - 1);
        } else {
          setIsDeleting(false);
          setRoleIndex((roleIndex + 1) % roles.length);
        }
      }
    }, isDeleting ? 50 : 100);

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, roleIndex, roles]);

  const scrollToContact = () => {
    if (typeof window !== 'undefined') {
      const contactSection = document.querySelector('#contact');
      if (contactSection) {
        const navbarHeight = 80; // Account for fixed navbar
        const elementPosition = contactSection.offsetTop - navbarHeight;

        window.scrollTo({
          top: elementPosition,
          behavior: 'smooth'
        });
      } else {
        console.warn('Contact section not found');
      }
    }
  };

  const scrollToProjects = () => {
    if (typeof window !== 'undefined') {
      const projectsSection = document.querySelector('#projects');
      if (projectsSection) {
        const navbarHeight = 80; // Account for fixed navbar
        const elementPosition = projectsSection.offsetTop - navbarHeight;

        window.scrollTo({
          top: elementPosition,
          behavior: 'smooth'
        });
      }
    }
  };

  return (
    <section id="home" className="hero" ref={heroRef}>
      <div className="hero-bg" aria-hidden="true">
        <span className="orb orb-red" />
        <span className="orb orb-blue" />
        <span className="hero-grid" />
        <span className="hero-spot" />
      </div>
      <div className="container">
        <div className="hero-content">
                    <p className="hero-hello"><span className="hello-dot" />Available for internships &amp; projects</p>
          <h1 className="hero-title">
            <span className="hero-line"><span style={{ '--i': 0 }}>Hey,</span> <span style={{ '--i': 1 }}>I&apos;m</span></span>
            <span className="hero-name">
              <span className="word" style={{ '--i': 2 }}>Mohammed</span>{' '}
              <span className="word" style={{ '--i': 3 }}>Fawaz</span>{' '}
              <span className="word" style={{ '--i': 4 }}>Mulla.</span>
            </span>
          </h1>

          <div className="hero-subtitle">
            <span className="typing-text">{displayText}</span>
            <span className="cursor">|</span>
          </div>

          <p className="hero-description">
            Third-year IT student, national hackathon winner, and full-stack developer with internship experience
            in web, fintech, and game development. I build with Python, JavaScript, MERN, Django, Flask,
            PostgreSQL, Oracle Cloud, AWS, and AI — shipping real products that scale.
          </p>

          <div className="hero-stats">
            <div className="stat-card">
              <div className="stat-value">{counts.cgpa.toFixed(2)}</div>
              <div className="stat-label">CGPA</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{counts.projects}+</div>
              <div className="stat-label">Projects Built</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{counts.certs}+</div>
              <div className="stat-label">Certifications</div>
            </div>
          </div>

          <div className="hero-actions">
            <button onClick={scrollToProjects} className="btn btn-primary">
              View My Work
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M7 17L17 7M17 7H7M17 7V17" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <a href={getAssetPath('Resume.pdf')} download="Mohammed_Fawaz_Mulla_Resume.pdf" className="btn btn-secondary">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <polyline points="7 10 12 15 17 10" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <line x1="12" y1="15" x2="12" y2="3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Resume
            </a>
            <button onClick={scrollToContact} className="btn btn-secondary">
              Get in Touch
            </button>
          </div>

          <div className="hero-social">
            <a href="https://github.com/FawazMulla" target="_blank" rel="noopener noreferrer" className="social-link">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
            </a>
            <a href="https://www.linkedin.com/in/mohammed-fawaz-mulla-134b1928a/" target="_blank" rel="noopener noreferrer" className="social-link">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
              </svg>
            </a>
            <a href="mailto:fawazmullas5@gmail.com?subject=From%20Portfolio%20Website" className="social-link">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <polyline points="22,6 12,13 2,6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="orbit orbit-1" aria-hidden="true">
            {['Python', 'React', 'AWS', 'Node.js'].map((t, i) => (
              <span key={t} className="orbit-chip" style={{ '--a': `${i * 90}deg` }}><b>{t}</b></span>
            ))}
          </div>
          <div className="orbit orbit-2" aria-hidden="true">
            {['SQL', 'Django', 'AI'].map((t, i) => (
              <span key={t} className="orbit-chip alt" style={{ '--a': `${i * 120 + 40}deg` }}><b>{t}</b></span>
            ))}
          </div>
          <div className="profile-section">
            <div className="profile-photo">
              <Image
                src={getAssetPath("images/profile-photo.webp")}
                alt="Mohammed Fawaz Mulla - IT Student"
                width={300}
                height={300}
                className="profile-image"
                priority
                
              />
              <div className="profile-placeholder" style={{ display: 'none' }}>
                <div className="placeholder-icon">
                  <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    <circle cx="12" cy="7" r="4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <p>Add your photo to here<br />/public/images/profile-photo.webp</p>
              </div>
            </div>
          </div>

        </div>
      </div>
      <a href="#about" className="scroll-cue" aria-label="Scroll to about"><span /></a>
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[0, 1].map((n) => (
            <div className="marquee-group" key={n}>
              {['Python', 'JavaScript', 'React', 'Node.js', 'Django', 'Flask', 'PostgreSQL', 'Oracle APEX', 'AWS', 'Oracle Cloud', 'AI / ML'].map((t) => (
                <span key={t}>{t}<i /></span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;