import { useEffect } from 'react';
import { ThemeProvider } from '../contexts/ThemeContext';
import '../styles/globals.css';
import '../styles/themes.css';
import '../components/Navbar/Navbar.css';
import '../components/Hero/Hero.css';
import '../components/About/About.css';
import '../components/Achievements/Achievements.css';
import '../components/Experience/Experience.css';
import '../components/Skills/Skills.css';
import '../components/Projects/Projects.css';
import '../components/Contact/Contact.css';
import '../components/Footer/Footer.css';
import '../styles/editorial.css';

const REVEAL = '.section-header, .metric-card, .highlight-item, .about-cta, .achievement-card, .timeline-item, .project-card, .skill-card, .certification-card, .academic-card, .contact-info, .contact-form';

export default function App({ Component, pageProps }) {
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined;
    const root = document.documentElement;
    root.classList.add('js-reveal');
    const seen = new WeakSet();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
    const scan = () => document.querySelectorAll(REVEAL).forEach((el) => {
      if (!seen.has(el)) { seen.add(el); io.observe(el); }
    });
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => { io.disconnect(); mo.disconnect(); root.classList.remove('js-reveal'); };
  }, []);

  return (
    <ThemeProvider>
      <Component {...pageProps} />
    </ThemeProvider>
  );
}

// Report web vitals for performance monitoring
export function reportWebVitals(metric) {
  if (process.env.NODE_ENV === 'production') {
    // Log performance metrics in production
    console.log(metric);
    
    // You can send metrics to analytics service here
    // Example: analytics.track(metric.name, metric.value);
  }
}