import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, Github, Linkedin } from 'lucide-react';
import CVModal from './CVModal';
import styles from './About.module.css';

export default function About({ t, lang }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedPdf, setSelectedPdf] = useState({ url: '', title: '' });

  const openCv = (url, title) => {
    setSelectedPdf({ url, title });
    setModalOpen(true);
  };

  // Parsing bold text if needed
  const renderHTML = (htmlString) => {
    return { __html: htmlString };
  };

  return (
    <section id="sobre-mi" className={`section ${styles.about}`}>
      <div className={`container ${styles.aboutGrid}`}>
        
        <motion.div 
          className={styles.aboutText}
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="section-header" style={{ textAlign: 'left', marginBottom: '32px' }}>
            <p className="subtitle">{t.about_subtitle}</p>
            <h2>{t.about_title}</h2>
          </div>
          
          <p dangerouslySetInnerHTML={renderHTML(t.about_p1)}></p>
          <p dangerouslySetInnerHTML={renderHTML(t.about_p2)}></p>
          <p>
            <strong>{lang === 'es' ? 'Habilidades complementarias:' : 'Complementary skills:'}</strong>{' '}
            {lang === 'es'
              ? 'Diseño UI/UX, Marketing Digital y Multimedia (edición de video, audio y contenido para redes).'
              : 'UI/UX Design, Digital Marketing, and Multimedia (video editing, audio, and social media content).'}
          </p>
          
          <div className={styles.highlightText}>
            {t.about_highlight}
          </div>

          <div className={styles.cvButtons} style={{ marginBottom: '16px' }}>
            <a
              href="https://github.com/Sherfran89"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              <Github size={18} />
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/hernan-francini-a75032231/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              <Linkedin size={18} />
              LinkedIn
            </a>
          </div>

          <div className={styles.cvButtons}>
            <motion.button 
              onClick={() => openCv(
                lang === 'es'
                  ? '/assets/Hernan%20Francini%20-%20CV%20Programador%20Frontend.pdf'
                  : '/assets/Hernan%20Francini%20-%20Resume%20Frontend%20Developer%20(EN).pdf',
                t.about_cv_dev
              )}
              className="btn btn-primary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Eye size={18} />
              {t.about_cv_dev}
            </motion.button>
            <motion.button 
              onClick={() => openCv(
                lang === 'es'
                  ? '/assets/Hernan%20Francini%20-%20CV%20Community%20Manager.pdf'
                  : '/assets/Hernan%20Francini%20-%20Resume%20Community%20Manager%20(EN).pdf',
                t.about_cv_cm
              )}
              className="btn btn-secondary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Eye size={18} />
              {t.about_cv_cm}
            </motion.button>
          </div>
        </motion.div>

        <motion.div 
          className={styles.timelineWrapper}
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h3 className={styles.timelineHeader}>
            {lang === 'es' ? 'Trayectoria Profesional' : 'Career Timeline'}
          </h3>

          <div className={styles.timelineList}>
            <div className={styles.timelineItem}>
              <div className={styles.timelineDot} />
              <div className={styles.timelineLine} />
              <div className={styles.timelineBody}>
                <span className={styles.timelineDate}>{lang === 'es' ? 'Mayo 2025 — Presente' : 'May 2025 — Present'}</span>
                <h4>{lang === 'es' ? 'Desarrollador Web Freelance' : 'Freelance Web Developer'}</h4>
                <span style={{ fontSize: '0.85rem', color: 'var(--accent-primary)', display: 'block', marginBottom: '6px' }}>
                  {lang === 'es' ? 'Proyectos independientes & formación continua en ISPC' : 'Independent projects & ongoing studies at ISPC'}
                </span>
                <p>{lang === 'es' ? 'Desarrollo de aplicaciones y sitios web responsivos con React, Next.js, TypeScript, Tailwind CSS e integraciones de IA.' : 'Development of responsive web apps and sites using React, Next.js, TypeScript, Tailwind CSS, and AI integrations.'}</p>
                <p style={{ marginTop: '6px', color: 'var(--text-main)' }}>
                  <strong>{lang === 'es' ? 'Logro principal:' : 'Key achievement:'}</strong>{' '}
                  {lang === 'es'
                    ? 'Construí proyectos full-stack y frontend publicados en GitHub y Vercel usando Next.js, Zustand, Stripe y APIs generativas.'
                    : 'Built full-stack and frontend projects published on GitHub and Vercel using Next.js, Zustand, Stripe, and generative APIs.'}
                </p>
              </div>
            </div>

            <div className={styles.timelineItem}>
              <div className={styles.timelineDot} />
              <div className={styles.timelineLine} />
              <div className={styles.timelineBody}>
                <span className={styles.timelineDate}>Nov 2024 — {lang === 'es' ? 'Abr' : 'Apr'} 2025</span>
                <h4>{lang === 'es' ? 'Desarrollador Web & Community Manager' : 'Web Developer & Community Manager'}</h4>
                <span style={{ fontSize: '0.85rem', color: 'var(--accent-primary)', display: 'block', marginBottom: '6px' }}>Estudio Jurídico & La Bitácora Viajera</span>
                <p>{lang === 'es' ? 'Desarrollo integral de plataforma web responsiva, optimización UX e implementación de herramientas IA para gestión de contenidos.' : 'Full web platform development, UX optimization, and implementation of AI tools for content management.'}</p>
                <p style={{ marginTop: '6px', color: 'var(--text-main)' }}>
                  <strong>{lang === 'es' ? 'Logro principal:' : 'Key achievement:'}</strong>{' '}
                  {lang === 'es'
                    ? 'Desarrollé plataforma web responsiva y herramientas con IA para gestión de contenidos usando React y APIs generativas.'
                    : 'Built a responsive web platform and AI content management tools using React and generative APIs.'}
                </p>
              </div>
            </div>

            <div className={styles.timelineItem}>
              <div className={styles.timelineDot} />
              <div className={styles.timelineLine} />
              <div className={styles.timelineBody}>
                <span className={styles.timelineDate}>{lang === 'es' ? 'Ene' : 'Jan'} 2024 — {lang === 'es' ? 'Abr' : 'Apr'} 2024</span>
                <h4>Community Manager</h4>
                <span style={{ fontSize: '0.85rem', color: 'var(--accent-primary)', display: 'block', marginBottom: '6px' }}>Femmina Lab</span>
                <p>{lang === 'es' ? 'Estrategia de contenidos en redes sociales, consistencia estética y análisis de métricas clave para campañas.' : 'Social media content strategy, visual consistency, and key metrics analysis for campaigns.'}</p>
                <p style={{ marginTop: '6px', color: 'var(--text-main)' }}>
                  <strong>{lang === 'es' ? 'Logro principal:' : 'Key achievement:'}</strong>{' '}
                  {lang === 'es'
                    ? 'Implementé estrategia de contenidos y calendarios editoriales en redes sociales usando Meta Business Suite y Canva.'
                    : 'Implemented social media content strategy and editorial calendars using Meta Business Suite and Canva.'}
                </p>
              </div>
            </div>

            <div className={styles.timelineItem}>
              <div className={styles.timelineDot} />
              <div className={styles.timelineLine} />
              <div className={styles.timelineBody}>
                <span className={styles.timelineDate}>Feb 2023 — Jun 2023</span>
                <h4>{lang === 'es' ? 'Desarrollador Web' : 'Web Developer'} (WordPress)</h4>
                <span style={{ fontSize: '0.85rem', color: 'var(--accent-primary)', display: 'block', marginBottom: '6px' }}>Centro de Yoga</span>
                <p>{lang === 'es' ? 'Reestructuración completa de plataforma web, corrección de errores de código (bug fixing) y optimización de rendimiento.' : 'Complete web platform restructure, bug fixing, and performance optimization.'}</p>
                <p style={{ marginTop: '6px', color: 'var(--text-main)' }}>
                  <strong>{lang === 'es' ? 'Logro principal:' : 'Key achievement:'}</strong>{' '}
                  {lang === 'es'
                    ? 'Reestructuré el sitio web y corregí errores de código y rendimiento usando WordPress y CSS.'
                    : 'Restructured the website and fixed code and performance issues using WordPress and CSS.'}
                </p>
              </div>
            </div>

            <div className={styles.timelineItem}>
              <div className={styles.timelineDot} />
              <div className={styles.timelineBody}>
                <span className={styles.timelineDate}>Jun 2022 — Dic 2022</span>
                <h4>Community Manager</h4>
                <span style={{ fontSize: '0.85rem', color: 'var(--accent-primary)', display: 'block', marginBottom: '6px' }}>AEIT-TECH & Forrajería</span>
                <p>{lang === 'es' ? 'Estrategia digital en entornos de alta exigencia, desarrollo de calendarios editoriales y optimización de tácticas.' : 'Digital strategy in high-demand environments, editorial calendar development, and tactics optimization.'}</p>
                <p style={{ marginTop: '6px', color: 'var(--text-main)' }}>
                  <strong>{lang === 'es' ? 'Logro principal:' : 'Key achievement:'}</strong>{' '}
                  {lang === 'es'
                    ? 'Planifiqué y ejecuté calendarios editoriales y piezas visuales para redes usando herramientas de diseño y gestión digital.'
                    : 'Planned and executed editorial calendars and visual assets for social media using design and management tools.'}
                </p>
              </div>
            </div>
          </div>
        </motion.div>

      </div>

      <div className={`container ${styles.valuePropContainer}`}>
        <motion.div 
          className={styles.valueText}
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h2 className={styles.valueTitle} dangerouslySetInnerHTML={renderHTML(t.value_title)}></h2>
          <p>{t.value_desc1}</p>
          <p>{t.value_desc2}</p>
        </motion.div>
        
        <div className={styles.valueStats}>
          <motion.div 
            className={styles.statBox}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <span className={styles.statNum}>Mobile</span>
            <span className={styles.statLabel}>{t.stat1}</span>
          </motion.div>
          <motion.div 
            className={styles.statBox}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <span className={styles.statNum}>SPA</span>
            <span className={styles.statLabel}>{t.stat2}</span>
          </motion.div>
        </div>
      </div>

      <CVModal 
        isOpen={modalOpen} 
        onClose={() => setModalOpen(false)} 
        pdfUrl={selectedPdf.url} 
        title={selectedPdf.title} 
        lang={lang} 
      />
    </section>
  );
}
