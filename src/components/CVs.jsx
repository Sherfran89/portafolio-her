import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download } from 'lucide-react';
import styles from './CVs.module.css';

const CV_GROUPS = [
  {
    id: 'dev-ai',
    label: { es: 'Desarrollo & IA', en: 'Dev & AI' },
    items: [
      {
        label: 'Programador Frontend (ES)',
        url: 'https://drive.google.com/file/d/1asJbu8MBfaQkRLuDQLmq2BP5yfQCvATs/view?usp=drivesdk',
      },
      {
        label: 'Frontend Developer (EN)',
        url: 'https://drive.google.com/file/d/1PyTSpnDExSwofA-yxFXhGJoAvv-94vmx/view?usp=drivesdk',
      },
      {
        label: 'Desarrollador Full-Stack',
        url: 'https://drive.google.com/file/d/1pf_1OcdQ0KbDRYU1p3Ey-tFFe1Ed3-iJ/view?usp=drivesdk',
      },
      {
        label: 'Integraciones IA',
        url: 'https://drive.google.com/file/d/1Z-C9wQjLhzgPHWc1zyMiCEB52a4Wx7L-/view?usp=drivesdk',
      },
      {
        label: 'Especialista en IA Generativa',
        url: 'https://drive.google.com/file/d/164wI9ntQ46N1F6MKnJ5-G-Ig_GrUYSBt/view?usp=drivesdk',
      },
      {
        label: 'E-commerce',
        url: 'https://drive.google.com/file/d/1SdXJjsP0RtLi9zsHxsl0L4P_8eKdW3hY/view?usp=drivesdk',
      },
      {
        label: 'Soporte Técnico',
        url: 'https://drive.google.com/file/d/1ASVT10acHsApQLz0v4ge9yYCOG8mnIwo/view?usp=drivesdk',
      },
    ],
  },
  {
    id: 'design-marketing',
    label: { es: 'Diseño & Marketing', en: 'Design & Marketing' },
    items: [
      {
        label: 'Diseñador UI/UX Junior',
        url: 'https://drive.google.com/file/d/1fhF-fguLpbfxHkmgGAi0tQFwLLpIQCXD/view?usp=drivesdk',
      },
      {
        label: 'Community Manager (ES)',
        url: 'https://drive.google.com/file/d/1TEJ_MLYf_K6NKsxZ7nrkx5YJOxG8ir2-/view?usp=drivesdk',
      },
      {
        label: 'Community Manager (EN)',
        url: 'https://drive.google.com/file/d/1KWmoUWByCPg-4LOcAMbFegU8z6FlpxQw/view?usp=drivesdk',
      },
      {
        label: 'Social Media Manager',
        url: 'https://drive.google.com/file/d/1VpFN9tlmPs64UCVbleZQgD9NS7cX6TXr/view?usp=drivesdk',
      },
      {
        label: 'Trafficker Digital (Meta Ads)',
        url: 'https://drive.google.com/file/d/1QpfuBGlPEYQOcLK34l2u0nwbEijxvSB6/view?usp=drivesdk',
      },
      {
        label: 'Copywriter',
        url: 'https://drive.google.com/file/d/1Ye_ULJrQTpBXi7SWhVVWlesPQ173riP3/view?usp=drivesdk',
      },
    ],
  },
  {
    id: 'multimedia',
    label: { es: 'Multimedia', en: 'Multimedia' },
    items: [
      {
        label: 'Editor de Video',
        url: 'https://drive.google.com/file/d/1ChAJrO13zIaaZskdaUVpNb_kLXCR5ym4/view?usp=drivesdk',
      },
      {
        label: 'Creador de Contenido',
        url: 'https://drive.google.com/file/d/1nAuqMTDBExe4D8jS4wCtEWKSuo3ji-2o/view?usp=drivesdk',
      },
      {
        label: 'Locutor y Productor de Audio',
        url: 'https://drive.google.com/file/d/10KVxxiJZrRT_n5YF9iHHaf-0MD-1A23J/view?usp=drivesdk',
      },
    ],
  },
];

export default function CVs({ lang = 'es' }) {
  const [activeTab, setActiveTab] = useState('dev-ai');
  const currentGroup = CV_GROUPS.find(g => g.id === activeTab) || CV_GROUPS[0];

  return (
    <section id="cvs" className={`section ${styles.cvsSection}`}>
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="subtitle">
            {lang === 'es'
              ? 'Versiones optimizadas para ATS en Google Drive'
              : 'ATS-optimized versions on Google Drive'}
          </p>
          <h2>
            {lang === 'es'
              ? 'Descargá mi CV según el rol'
              : 'Download my CV by role'}
          </h2>
        </motion.div>

        <div className={styles.tabs}>
          {CV_GROUPS.map(group => (
            <button
              key={group.id}
              type="button"
              onClick={() => setActiveTab(group.id)}
              className={`${styles.tabBtn} ${activeTab === group.id ? styles.activeTab : ''}`}
            >
              {group.label[lang]}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentGroup.id}
            className={styles.cvGrid}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            {currentGroup.items.map(item => (
              <a
                key={item.url}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.cvButton}
              >
                <Download size={18} className={styles.cvIcon} />
                <span>{item.label}</span>
              </a>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
