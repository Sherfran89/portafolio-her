import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code2, Server, Wrench, Layers } from 'lucide-react';
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiNodedotjs,
  SiSupabase,
  SiGit,
  SiVercel,
  SiFigma
} from 'react-icons/si';
import styles from './SkillsHub.module.css';

export default function SkillsHub({ t, lang }) {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    {
      id: 'core',
      title: lang === 'es' ? 'Core' : 'Core',
      desc: lang === 'es'
        ? 'Tecnologías principales para construir interfaces rápidas y escalables.'
        : 'Primary technologies for building fast and scalable interfaces.',
      icon: <Code2 size={24} />,
      accent: '#61DAFB',
      glow: 'rgba(97, 218, 251, 0.15)',
      skills: [
        {
          id: 'react',
          icon: <SiReact size={24} color="#61DAFB" />,
          title: 'React',
          tag: 'Core',
          desc: lang === 'es'
            ? 'Lo usé en este portafolio, Nexus AI Content Gen, Productivity Board y Dashboard Financiero.'
            : 'Used in this portfolio, Nexus AI Content Gen, Productivity Board, and Financial Dashboard.'
        },
        {
          id: 'next',
          icon: <SiNextdotjs size={24} color="#FFFFFF" />,
          title: 'Next.js',
          tag: 'Core',
          desc: lang === 'es'
            ? 'Lo usé en E-Commerce Headless Pro (App Router) con arquitectura de alto rendimiento.'
            : 'Used in E-Commerce Headless Pro (App Router) with high-performance architecture.'
        },
        {
          id: 'ts',
          icon: <SiTypescript size={24} color="#3178C6" />,
          title: 'TypeScript',
          tag: 'Core',
          desc: lang === 'es'
            ? 'Lo usé en Productivity Board para tipar tareas, columnas y estado global de forma segura.'
            : 'Used in Productivity Board to safely type tasks, columns, and global state.'
        },
        {
          id: 'tailwind',
          icon: <SiTailwindcss size={24} color="#06B6D4" />,
          title: 'Tailwind CSS',
          tag: 'Core',
          desc: lang === 'es'
            ? 'Lo usé en E-Commerce Headless Pro para maquetación responsiva y estilos consistentes.'
            : 'Used in E-Commerce Headless Pro for responsive layouts and consistent styling.'
        }
      ]
    },
    {
      id: 'backend',
      title: lang === 'es' ? 'Backend/Datos' : 'Backend/Data',
      desc: lang === 'es'
        ? 'Servicios, persistencia y gestión de estado para aplicaciones web.'
        : 'Services, persistence, and state management for web applications.',
      icon: <Server size={24} />,
      accent: '#10B981',
      glow: 'rgba(16, 185, 129, 0.15)',
      skills: [
        {
          id: 'node',
          icon: <SiNodedotjs size={24} color="#339933" />,
          title: 'Node.js',
          tag: 'Backend',
          desc: lang === 'es'
            ? 'Lo usé para entorno de desarrollo, tooling con Vite y lógica de servicios web.'
            : 'Used for development environment, Vite tooling, and web service logic.'
        },
        {
          id: 'supabase',
          icon: <SiSupabase size={24} color="#3ECF8E" />,
          title: 'Supabase',
          tag: 'Datos',
          desc: lang === 'es'
            ? 'Lo usé para modelado relacional, autenticación y persistencia en proyectos web.'
            : 'Used for relational modeling, authentication, and persistence in web projects.'
        },
        {
          id: 'zustand',
          icon: <Layers size={24} color="#F59E0B" />,
          title: 'Zustand',
          tag: 'Estado',
          desc: lang === 'es'
            ? 'Lo usé en E-Commerce Headless Pro, Productivity Board y Dashboard Financiero.'
            : 'Used in E-Commerce Headless Pro, Productivity Board, and Financial Dashboard.'
        }
      ]
    },
    {
      id: 'tools',
      title: lang === 'es' ? 'Herramientas' : 'Tools',
      desc: lang === 'es'
        ? 'Control de versiones, despliegue y prototipado de interfaces.'
        : 'Version control, deployment, and interface prototyping.',
      icon: <Wrench size={24} />,
      accent: '#F59E0B',
      glow: 'rgba(245, 158, 11, 0.15)',
      skills: [
        {
          id: 'git',
          icon: <SiGit size={24} color="#F05032" />,
          title: 'Git',
          tag: 'Control',
          desc: lang === 'es'
            ? 'Lo usé en todos mis proyectos publicados en GitHub para control de versiones y ramas.'
            : 'Used across all my GitHub projects for version control and branching.'
        },
        {
          id: 'vercel',
          icon: <SiVercel size={24} color="#FFFFFF" />,
          title: 'Vercel',
          tag: 'Deploy',
          desc: lang === 'es'
            ? 'Lo usé para desplegar aplicaciones frontend con integración continua desde GitHub.'
            : 'Used to deploy frontend applications with continuous integration from GitHub.'
        },
        {
          id: 'figma',
          icon: <SiFigma size={24} color="#F24E1E" />,
          title: 'Figma',
          tag: 'Prototipado',
          desc: lang === 'es'
            ? 'Lo usé para armar wireframes y estructuras visuales antes de pasar a código.'
            : 'Used to build wireframes and visual layouts before moving to code.'
        }
      ]
    }
  ];

  const filterTabs = [
    { id: 'all', label: lang === 'es' ? 'Todas' : 'All' },
    { id: 'core', label: 'Core' },
    { id: 'backend', label: lang === 'es' ? 'Backend/Datos' : 'Backend/Data' },
    { id: 'tools', label: lang === 'es' ? 'Herramientas' : 'Tools' }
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
                transition={{ duration: 0.35, delay: idx * 0.04 }}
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

                <div className={styles.skillsList}>
                  {cat.skills.map(skill => (
                    <div key={skill.id} className={styles.skillItem}>
                      <div className={styles.skillIconWrapper}>
                        {skill.icon}
                      </div>
                      <div className={styles.skillContent}>
                        <div className={styles.skillTitle}>
                          <span className={styles.skillName}>{skill.title}</span>
                          <span className={styles.skillTag}>{skill.tag}</span>
                        </div>
                        <p className={styles.skillDesc}>{skill.desc}</p>
                      </div>
                    </div>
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
