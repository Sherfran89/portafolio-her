import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code2, Sparkles, Palette, Megaphone, Film, Globe } from 'lucide-react';
import styles from './SkillsHub.module.css';

export default function SkillsHub({ t, lang }) {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    {
      id: 'dev',
      title: lang === 'es' ? 'Desarrollo Web & Programación' : 'Web Development & Programming',
      desc: lang === 'es'
        ? 'Aplicaciones web modernas, rápidas y escalables con arquitectura limpia.'
        : 'Modern, fast, and scalable web applications with clean architecture.',
      icon: <Code2 size={22} />,
      accent: '#61DAFB',
      glow: 'rgba(97, 218, 251, 0.15)',
      items: [
        'React',
        'Next.js',
        'TypeScript',
        'JavaScript',
        'HTML5',
        'CSS3',
        'Tailwind CSS',
        'Node.js',
        'Supabase',
        'Zustand',
        'Git / GitHub',
        'Vercel',
      ],
    },
    {
      id: 'ai',
      title: lang === 'es' ? 'Inteligencia Artificial & Flujos Agénticos' : 'AI & Agentic Workflows',
      desc: lang === 'es'
        ? 'Modelos generativos, agentes de código e integración de APIs para acelerar entregas.'
        : 'Generative models, coding agents, and API integrations to accelerate delivery.',
      icon: <Sparkles size={22} />,
      accent: '#A855F7',
      glow: 'rgba(168, 85, 247, 0.15)',
      items: [
        lang === 'es' ? 'Modelos: Gemini, ChatGPT, DeepSeek, Claude y otras IAs' : 'Models: Gemini, ChatGPT, DeepSeek, Claude & others',
        lang === 'es' ? 'Agentes de código: Google Antigravity, DeepSeek Harness, Claude Code' : 'Coding agents: Google Antigravity, DeepSeek Harness, Claude Code',
        lang === 'es' ? 'Integración de APIs: Gemini API, OpenAI API' : 'API Integration: Gemini API, OpenAI API',
        'Prompt Engineering',
        lang === 'es' ? 'Automatización' : 'Automation',
      ],
    },
    {
      id: 'design',
      title: lang === 'es' ? 'Diseño UI/UX & Prototipado' : 'UI/UX Design & Prototyping',
      desc: lang === 'es'
        ? 'Interfaces claras, responsivas y sistemas visuales orientados a la experiencia de usuario.'
        : 'Clear, responsive interfaces and visual systems focused on user experience.',
      icon: <Palette size={22} />,
      accent: '#F24E1E',
      glow: 'rgba(242, 78, 30, 0.15)',
      items: [
        'Figma',
        'Google Stitch',
        lang === 'es' ? 'Diseño responsive' : 'Responsive design',
        'Design systems',
        'Canva Pro',
        'Photopea',
      ],
    },
    {
      id: 'social',
      title: lang === 'es' ? 'Community Management & Social Media' : 'Community Management & Social Media',
      desc: lang === 'es'
        ? 'Estrategia digital, tráfico pago y comunicación enfocada en conversión.'
        : 'Digital strategy, paid traffic, and conversion-focused communication.',
      icon: <Megaphone size={22} />,
      accent: '#10B981',
      glow: 'rgba(16, 185, 129, 0.15)',
      items: [
        lang === 'es' ? 'Estrategia de contenidos' : 'Content strategy',
        lang === 'es' ? 'Calendario editorial' : 'Editorial calendar',
        lang === 'es' ? 'Gestión de comunidades' : 'Community management',
        lang === 'es' ? 'Meta Ads (tráfico digital)' : 'Meta Ads (digital traffic)',
        lang === 'es' ? 'Copywriting persuasivo' : 'Persuasive copywriting',
        lang === 'es' ? 'E-commerce y atención digital' : 'E-commerce & digital support',
      ],
    },
    {
      id: 'media',
      title: lang === 'es' ? 'Multimedia & Audio' : 'Multimedia & Audio',
      desc: lang === 'es'
        ? 'Producción de video corto, guionado y locución para redes y marcas.'
        : 'Short-form video production, scripting, and voice-over for brands.',
      icon: <Film size={22} />,
      accent: '#F59E0B',
      glow: 'rgba(245, 158, 11, 0.15)',
      items: [
        lang === 'es' ? 'Edición de video (CapCut)' : 'Video editing (CapCut)',
        'Reels / TikTok / Shorts',
        lang === 'es' ? 'Guionado' : 'Scriptwriting',
        lang === 'es' ? 'Locución' : 'Voice-over',
        lang === 'es' ? 'Producción de audio' : 'Audio production',
      ],
    },
    {
      id: 'languages',
      title: lang === 'es' ? 'Idiomas & Trabajo' : 'Languages & Work Style',
      desc: lang === 'es'
        ? 'Comunicación multicultural, autonomía remota y trato directo con clientes.'
        : 'Cross-cultural communication, remote autonomy, and direct client collaboration.',
      icon: <Globe size={22} />,
      accent: '#3B82F6',
      glow: 'rgba(59, 130, 246, 0.15)',
      items: [
        lang === 'es' ? 'Español (nativo)' : 'Spanish (native)',
        lang === 'es' ? 'Inglés (intermedio - escrito avanzado)' : 'English (intermediate - advanced writing)',
        lang === 'es' ? 'Italiano (intermedio - escrito avanzado)' : 'Italian (intermediate - advanced writing)',
        lang === 'es' ? 'Autonomía remota' : 'Remote autonomy',
        lang === 'es' ? 'Comunicación con clientes' : 'Client communication',
      ],
    },
  ];

  const filterTabs = [
    { id: 'all', label: lang === 'es' ? 'Todas' : 'All' },
    { id: 'dev', label: lang === 'es' ? 'Desarrollo' : 'Dev' },
    { id: 'ai', label: lang === 'es' ? 'IA' : 'AI' },
    { id: 'design', label: 'UI/UX' },
    { id: 'social', label: 'Social Media' },
    { id: 'media', label: 'Multimedia' },
    { id: 'languages', label: lang === 'es' ? 'Idiomas' : 'Languages' },
  ];

  const visibleCategories = selectedCategory === 'all'
    ? categories
    : categories.filter(c => c.id === selectedCategory);

  return (
    <section id="habilidades" className={`section ${styles.skillsSection}`}>
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="subtitle">{t.skills_subtitle}</p>
          <h2>{t.skills_title}</h2>
        </motion.div>

        <div className={styles.filterTabs}>
          {filterTabs.map(tab => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSelectedCategory(tab.id)}
              className={`${styles.tabBtn} ${selectedCategory === tab.id ? styles.activeTab : ''}`}
            >
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        <div className={styles.categoriesGrid}>
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((cat, idx) => (
              <motion.div
                key={cat.id}
                className={styles.categoryCard}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, delay: idx * 0.04 }}
                style={{
                  '--cat-accent': cat.accent,
                  '--cat-glow': cat.glow
                }}
              >
                <div className={styles.categoryHeader}>
                  <div
                    className={styles.categoryIcon}
                    style={{ background: `${cat.accent}18`, color: cat.accent, borderColor: `${cat.accent}35` }}
                  >
                    {cat.icon}
                  </div>
                  <div className={styles.categoryInfo}>
                    <div className={styles.categoryTitleRow}>
                      <h3>{cat.title}</h3>
                    </div>
                    <p className={styles.categoryDesc}>{cat.desc}</p>
                  </div>
                </div>

                <div className={styles.pillGroup}>
                  {cat.items.map(item => (
                    <span key={item} className={styles.skillTag}>
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
