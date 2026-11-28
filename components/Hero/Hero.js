import { useEffect, useState, useRef } from 'react';
import Image from 'next/image';
import { asset } from '../../utils/content';
import Icon from '../common/Icon';
import data from '../../data/hero.json';
import site from '../../data/site.json';

const Hero = () => {
  const [displayText, setDisplayText] = useState('');
  const heroRef = useRef(null);
  const [progress, setProgress] = useState(0);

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

    const start = performance.now() + 700;
    const dur = reduce ? 1 : 1600;
    let f;
    const tick = (now) => {
      const t = Math.min(Math.max((now - start) / dur, 0), 1);
      const k = 1 - Math.pow(1 - t, 3);
      setProgress(k);
      if (t < 1) f = requestAnimationFrame(tick);
    };
    f = requestAnimationFrame(tick);
    return () => { el.removeEventListener('mousemove', onMove); cancelAnimationFrame(raf); cancelAnimationFrame(f); };
  }, []);

  const roles = data.roles;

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
          <h1 className="hero-title">
            <span className="hero-line">
              {data.greeting.map((w, i) => (<span key={w}><span style={{ '--i': i }}>{w}</span>{' '}</span>))}
            </span>
            <span className="hero-name">
              {data.nameWords.map((w, i) => (
                <span key={w}><span className="word" style={{ '--i': i + data.greeting.length }}>{w}</span>{' '}</span>
              ))}
            </span>
          </h1>

          <div className="hero-subtitle">
            <span className="typing-text">{displayText}</span>
            <span className="cursor">|</span>
          </div>

          <p className="hero-description">{data.description}</p>

          <div className="hero-stats">
            {data.stats.map((st) => (
              <div className="stat-card" key={st.key}>
                <div className="stat-value">{(st.value * progress).toFixed(st.decimals)}{st.suffix}</div>
                <div className="stat-label">{st.label}</div>
              </div>
            ))}
          </div>

          <div className="hero-actions">
            <button onClick={scrollToProjects} className="btn btn-primary">
              {data.buttons.primary}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M7 17L17 7M17 7H7M17 7V17" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <a href={asset(data.resume.file)} download={data.resume.downloadName} className="btn btn-secondary">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <polyline points="7 10 12 15 17 10" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <line x1="12" y1="15" x2="12" y2="3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              {data.buttons.resume}
            </a>
            <button onClick={scrollToContact} className="btn btn-secondary">
              {data.buttons.contact}
            </button>
          </div>

                    <p className="hero-hello"><span className="hello-dot" />{data.badge}</p>

          <div className="hero-social">
            {site.social.map((link) => (
              <a
                key={link.name}
                href={link.url}
                {...(link.url.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="social-link"
                aria-label={link.name}
              >
                <Icon name={link.icon} size={20} />
              </a>
            ))}
          </div>
        </div>

        <div className="hero-visual">
          <div className="orbit orbit-1" aria-hidden="true">
            {data.orbitInner.map((t, i) => (
              <span key={t} className="orbit-chip" style={{ '--a': `${i * 90}deg` }}><b>{t}</b></span>
            ))}
          </div>
          <div className="orbit orbit-2" aria-hidden="true">
            {data.orbitOuter.map((t, i) => (
              <span key={t} className="orbit-chip alt" style={{ '--a': `${i * 120 + 40}deg` }}><b>{t}</b></span>
            ))}
          </div>
          <div className="profile-section">
            <div className="profile-photo">
              <Image
                src={asset(data.photo.src)}
                alt={data.photo.alt}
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
              {data.marquee.map((t) => (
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