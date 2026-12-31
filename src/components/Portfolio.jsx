import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, ChevronDown, ChevronUp, X, BookOpen } from 'lucide-react';
import { projects } from '../data';
import GalleryModal from './GalleryModal';
import LazyImage from './LazyImage';
import styles from './Portfolio.module.css';

export default function Portfolio({ t, lang }) {
  const [filter, setFilter] = useState('all');
  const [showOthers, setShowOthers] = useState(false);
  const [gallery, setGallery] = useState(null);
  const [activeCase, setActiveCase] = useState(null);

  useEffect(() => {
    if (!activeCase) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveCase(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeCase]);

  const featuredProjects = projects.filter(p => p.featured);
  const otherProjects = projects.filter(p => !p.featured);

  const categories = [
    { id: 'all', label: t.filter_all },
    { id: 'dev', label: t.filter_dev },
    { id: 'social', label: t.filter_social },
    { id: 'media', label: t.filter_media },
    { id: 'practice', label: lang === 'es' ? 'Prácticas iniciales' : 'Early practice' }
  ];

  const filteredOtherProjects = filter === 'all'
    ? otherProjects
    : otherProjects.filter(p => p.category === filter);

  const handleCardClick = (proj) => {
    if (proj.caseStudy) {
      setActiveCase(proj);
      return;
    }
    if (proj.link === 'gallery') {
      setGallery({
        images: proj.galleryImages || [],
        videos: proj.youtubeIds || [],
        title: proj.title[lang]
      });
    } else if (proj.link && proj.link !== '#') {
      window.open(proj.link, '_blank', 'noopener,noreferrer');
    }
  };

  const getCategoryTag = (cat) => {
    switch (cat) {
      case 'dev': return 'Web App';
      case 'practice': return lang === 'es' ? 'Práctica inicial' : 'Early practice';
      case 'social': return lang === 'es' ? 'Social Media & Diseño' : 'Design & Social';
      case 'media': return 'Multimedia';
      default: return 'Proyecto';
    }
  };

  const isGithubUrl = (url) => typeof url === 'string' && url.includes('github.com');

  const renderProjectCard = (proj, idx) => {
    const hasSeparateDemo = proj.link && proj.link !== '#' && proj.link !== 'gallery' && !isGithubUrl(proj.link);
    const repoUrl = (proj.github && proj.github !== '#')
      ? proj.github
      : (isGithubUrl(proj.link) ? proj.link : null);

    return (
      <motion.div
        key={proj.title[lang] + idx}
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.28 }}
        className={styles.portCard}
        onClick={() => handleCardClick(proj)}
      >
        <div className={styles.portImg}>
          {/* TODO: reemplazar /assets/mockup_dashboard_financiero.png por la imagen real del Dashboard Financiero (la captura actual muestra skeletons). */}
          <LazyImage
            src={proj.image}
            alt={proj.title[lang]}
            style={{ width: '100%', height: '100%', objectFit: 'contain', objectPosition: 'center' }}
          />
          {proj.kind && (
            <span className={styles.kindBadge}>
              {proj.kind[lang]}
            </span>
          )}
        </div>
        <div className={styles.portInfo}>
          <div>
            <h3>{proj.title[lang]}</h3>
            <p>{proj.desc[lang]}</p>
            {proj.impact && (
              <p className={styles.impactLine}>
                <strong>{lang === 'es' ? 'Resultado / Valor:' : 'Result / Value:'}</strong> {proj.impact[lang]}
              </p>
            )}
          </div>
          <div className={styles.cardFooter}>
            <div className={styles.tags}>
              {proj.stack && proj.stack.length > 0 ? (
                proj.stack.map((tech) => (
                  <span key={tech} className={styles.tag}>{tech}</span>
                ))
              ) : (
                <span className={styles.tag}>{getCategoryTag(proj.category)}</span>
              )}
            </div>
            <div className={styles.cardActions}>
              {proj.link === 'gallery' ? (
                <button
                  type="button"
                  className="btn btn-primary"
                  style={{ padding: '7px 14px', fontSize: '0.82rem' }}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleCardClick(proj);
                  }}
                >
                  {lang === 'es' ? 'Ver Galería' : 'View Gallery'}
                </button>
              ) : (
                <>
                  {hasSeparateDemo && (
                    <a
                      href={proj.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary"
                      style={{ padding: '7px 14px', fontSize: '0.82rem', display: 'inline-flex', alignItems: 'center', gap: '6px' }}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <ExternalLink size={14} /> {lang === 'es' ? 'Ver Demo' : 'Live Demo'}
                    </a>
                  )}
                  {proj.caseStudy && (
                    <button
                      type="button"
                      className="btn btn-secondary"
                      style={{ padding: '7px 14px', fontSize: '0.82rem', display: 'inline-flex', alignItems: 'center', gap: '6px' }}
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveCase(proj);
                      }}
                    >
                      <BookOpen size={14} /> {t.port_view}
                    </button>
                  )}
                  {repoUrl && (
                    <a
                      href={repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={hasSeparateDemo ? 'btn btn-secondary' : 'btn btn-primary'}
                      style={{ padding: '7px 14px', fontSize: '0.82rem', display: 'inline-flex', alignItems: 'center', gap: '6px' }}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Github size={14} /> {hasSeparateDemo ? (lang === 'es' ? 'Ver Código' : 'Source Code') : (lang === 'es' ? 'Ver Repositorio' : 'View Repository')}
                    </a>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    );
  };

  return (
    <>
      <section id="portfolio" className="section">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.28 }}
          >
            <p className="subtitle">{t.port_subtitle}</p>
            <h2>{t.port_title}</h2>
          </motion.div>

          <div className={styles.featuredGrid}>
            {featuredProjects.map((proj, idx) => renderProjectCard(proj, idx))}
          </div>

          <div className={styles.otherProjectsWrapper}>
            <button
              type="button"
              className={styles.collapseToggle}
              onClick={() => setShowOthers(prev => !prev)}
              aria-expanded={showOthers}
            >
              <span>
                {t.port_other_projects} ({otherProjects.length})
              </span>
              {showOthers ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
            </button>

            <AnimatePresence initial={false}>
              {showOthers && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.28, ease: 'easeInOut' }}
                  className={styles.collapsibleContent}
                >
                  <div className={styles.portfolioFilters}>
                    {categories.map(cat => (
                      <button
                        key={cat.id}
                        onClick={() => setFilter(cat.id)}
                        className={`${styles.filterBtn} ${filter === cat.id ? styles.active : ''}`}
                      >
                        {cat.label}
                      </button>
                    ))}
                  </div>

                  <div className={styles.portfolioGrid}>
                    <AnimatePresence mode="popLayout">
                      {filteredOtherProjects.map((proj, idx) => renderProjectCard(proj, idx))}
                    </AnimatePresence>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {gallery && (
        <GalleryModal
          images={gallery.images}
          videos={gallery.videos}
          title={gallery.title}
          onClose={() => setGallery(null)}
        />
      )}

      <AnimatePresence>
        {activeCase && (
          <motion.div
            className={styles.caseOverlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setActiveCase(null)}
            role="presentation"
          >
            <motion.div
              className={styles.caseModal}
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="case-study-title"
            >
              <div className={styles.caseHeader}>
                <div>
                  {activeCase.kind && (
                    <span className={styles.caseEyebrow}>{activeCase.kind[lang]}</span>
                  )}
                  <h3 id="case-study-title" className={styles.caseTitle}>
                    {activeCase.title[lang]}
                  </h3>
                </div>
                <button
                  type="button"
                  className={styles.caseClose}
                  onClick={() => setActiveCase(null)}
                  aria-label={lang === 'es' ? 'Cerrar modal' : 'Close modal'}
                >
                  <X size={20} />
                </button>
              </div>

              <div className={styles.caseBody}>
                <div className={styles.caseSection}>
                  <h4>{lang === 'es' ? 'Qué problema resuelve' : 'Problem it solves'}</h4>
                  <p>{activeCase.caseStudy.problem[lang]}</p>
                </div>
                <div className={styles.caseSection}>
                  <h4>{lang === 'es' ? 'Qué construí' : 'What I built'}</h4>
                  <p>{activeCase.caseStudy.built[lang]}</p>
                </div>
                <div className={styles.caseSection}>
                  <h4>{lang === 'es' ? 'Decisiones técnicas' : 'Technical decisions'}</h4>
                  <p>{activeCase.caseStudy.decisions[lang]}</p>
                </div>
                {activeCase.stack && activeCase.stack.length > 0 && (
                  <div className={styles.tags} style={{ marginTop: '8px' }}>
                    {activeCase.stack.map((tech) => (
                      <span key={tech} className={styles.tag}>{tech}</span>
                    ))}
                  </div>
                )}
              </div>

              <div className={styles.caseFooter}>
                {(activeCase.github || isGithubUrl(activeCase.link)) && (
                  <a
                    href={activeCase.github || activeCase.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                    style={{ padding: '9px 18px', fontSize: '0.88rem', display: 'inline-flex', alignItems: 'center', gap: '8px' }}
                  >
                    <Github size={16} />
                    {lang === 'es' ? 'Ver Repositorio' : 'View Repository'}
                  </a>
                )}
                <button
                  type="button"
                  className="btn btn-secondary"
                  style={{ padding: '9px 18px', fontSize: '0.88rem' }}
                  onClick={() => setActiveCase(null)}
                >
                  {lang === 'es' ? 'Cerrar' : 'Close'}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
