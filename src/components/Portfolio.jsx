import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, ChevronDown, ChevronUp } from 'lucide-react';
import { projects } from '../data';
import GalleryModal from './GalleryModal';
import LazyImage from './LazyImage';
import styles from './Portfolio.module.css';

export default function Portfolio({ t, lang }) {
  const [filter, setFilter] = useState('all');
  const [showOthers, setShowOthers] = useState(false);
  const [gallery, setGallery] = useState(null);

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
          {/* TODO: Si mockup_dashboard_financiero.png sigue mostrando skeleton loaders grises, reemplázala en public/assets/mockup_dashboard_financiero.png por una captura con datos reales cargados. */}
          <LazyImage
            src={proj.image}
            alt={proj.title[lang]}
            style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }}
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
    </>
  );
}
