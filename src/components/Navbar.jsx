import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Sun, Moon, Github, Linkedin, Download } from 'lucide-react';
import { useTheme } from './ThemeProvider';

import styles from './Navbar.module.css';

export default function Navbar({ t, lang, toggleLang }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('inicio');
  const { isDark, toggleTheme } = useTheme();

  // Scroll Progress logic
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll Spy logic
  useEffect(() => {
    const sections = ['inicio', 'portfolio', 'sobre-mi', 'habilidades', 'cvs', 'contacto'];
    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -55% 0px',
      threshold: 0
    };

    const visibleSections = new Map();

    const observerCallback = (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          visibleSections.set(entry.target.id, entry.boundingClientRect.top);
        } else {
          visibleSections.delete(entry.target.id);
        }
      });

      if (visibleSections.size > 0) {
        let current = null;
        let minDistance = Infinity;
        const targetTop = window.innerHeight * 0.25;
        visibleSections.forEach((top, id) => {
          const dist = Math.abs(top - targetTop);
          if (dist < minDistance) {
            minDistance = dist;
            current = id;
          }
        });
        if (current) setActiveSection(current);
      }
    };

    const intersectionObserver = new IntersectionObserver(observerCallback, observerOptions);

    const observed = new Set();
    const observeSections = () => {
      sections.forEach(id => {
        const el = document.getElementById(id);
        if (el && !observed.has(id)) {
          intersectionObserver.observe(el);
          observed.add(id);
        }
      });
    };

    observeSections();

    // Observe body for dynamically added lazy-loaded components
    const mutationObserver = new MutationObserver(() => {
      observeSections();
    });

    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      mutationObserver.disconnect();
      intersectionObserver.disconnect();
    };
  }, []);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
    if (!menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  };

  const closeMenu = () => {
    setMenuOpen(false);
    document.body.style.overflow = 'unset';
  };

  const navLinks = [
    { href: '#inicio', label: t.nav_home },
    { href: '#portfolio', label: t.nav_portfolio },
    { href: '#sobre-mi', label: t.nav_about },
    { href: '#habilidades', label: lang === 'es' ? 'Habilidades' : 'Skills' },
    { href: '#cvs', label: 'CVs' },
    { href: '#contacto', label: t.nav_contact },
  ];

  return (
    <>
      {/* Top scroll progress indicator */}
      <motion.div className={styles.progressBar} style={{ scaleX }} />

      <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
        <div className={`container ${styles.navContainer}`}>
          <a href="#inicio" className={styles.logo} onClick={closeMenu}>
            H.FRANCINI<span className={styles.dot}>.</span>
          </a>

          <div className={`${styles.navLinks} ${menuOpen ? styles.menuOpen : ''}`}>
            {navLinks.map((link, idx) => (
              <motion.a 
                key={link.href}
                href={link.href}
                className={`${styles.navLink} ${activeSection === link.href.slice(1) ? styles.active : ''}`}
                onClick={closeMenu}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
              >
                {link.label}
              </motion.a>
            ))}
            
          </div>

          <div className={styles.navActions}>
            <a
              href="https://github.com/Sherfran89"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              title="GitHub"
              style={{ color: 'var(--text-main)', display: 'flex', alignItems: 'center' }}
            >
              <Github size={18} />
            </a>
            <a
              href="https://www.linkedin.com/in/hernan-francini-a75032231/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
              style={{ color: 'var(--text-main)', display: 'flex', alignItems: 'center' }}
            >
              <Linkedin size={18} />
            </a>
            <a
              href="#cvs"
              className="btn btn-primary"
              style={{ padding: '6px 12px', fontSize: '0.8rem', display: 'inline-flex', alignItems: 'center', gap: '6px' }}
            >
              <Download size={14} />
              <span>CV</span>
            </a>
            <button 
              className={styles.themeToggle} 
              onClick={toggleTheme}
              aria-label="Toggle theme"
              style={{ background: 'transparent', border: 'none', color: 'var(--text-main)', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
            >
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button className={styles.langSwitch} onClick={toggleLang}>
              {lang === 'es' ? 'EN' : 'ES'}
            </button>
            <button 
              className={`${styles.hamburger} ${menuOpen ? styles.open : ''}`} 
              onClick={toggleMenu}
              aria-label="Toggle menu"
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </nav>
    </>
  );
}
