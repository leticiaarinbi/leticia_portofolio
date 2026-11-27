'use client';

import React, { useRef, useState, useEffect } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Sparkles, Code2, Palette, LineChart, Cpu, Layers, CheckCircle2, ArrowUpRight } from 'lucide-react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface SkillRecord {
  id: string;
  name: string;
  category: string;
  order: number;
}

const DEFAULT_SKILLS_INIT: SkillRecord[] = [
  { id: '1', name: 'Laravel', category: 'TECHNICAL', order: 1 },
  { id: '2', name: 'PHP', category: 'TECHNICAL', order: 2 },
  { id: '3', name: 'HTML', category: 'TECHNICAL', order: 3 },
  { id: '4', name: 'CSS', category: 'TECHNICAL', order: 4 },
  { id: '5', name: 'SQL', category: 'TECHNICAL', order: 5 },
  { id: '6', name: 'MySQL', category: 'TECHNICAL', order: 6 },
  { id: '7', name: 'Figma', category: 'DESIGN', order: 1 },
  { id: '8', name: 'UI/UX Design', category: 'DESIGN', order: 2 },
  { id: '9', name: 'User Flow', category: 'DESIGN', order: 3 },
  { id: '10', name: 'Wireframing', category: 'DESIGN', order: 4 },
  { id: '11', name: 'Business Analysis', category: 'ANALYSIS', order: 1 },
  { id: '12', name: 'Requirement Analysis', category: 'ANALYSIS', order: 2 },
  { id: '13', name: 'Data Analysis', category: 'ANALYSIS', order: 3 },
  { id: '14', name: 'Microsoft Office', category: 'TOOLS', order: 1 },
  { id: '15', name: 'Microsoft Excel', category: 'TOOLS', order: 2 }
];

export const Skills: React.FC = () => {
  const { t, lang } = useLanguage();
  const skillsRef = useRef<HTMLElement>(null);
  const [dbSkills, setDbSkills] = useState<SkillRecord[]>(DEFAULT_SKILLS_INIT);

  useEffect(() => {
    fetch('/api/skills')
      .then((res) => res.json())
      .then((data) => {
        if (data && Array.isArray(data.skills) && data.skills.length > 0) {
          setDbSkills(data.skills);
        }
      })
      .catch(() => {});
  }, []);

  useGSAP(
    () => {
      const root = skillsRef.current;
      if (!root) return;

      // 1. GPU Slide-Over Entrance from Projects to Skills
      gsap.fromTo(
        root,
        { y: 35 },
        {
          y: 0,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: root,
            start: 'top bottom',
            end: 'top 25%',
            scrub: 0.5
          }
        }
      );

      // 2. Parallax Watermark
      gsap.fromTo(
        '.skills-watermark',
        { yPercent: -20, opacity: 0.35 },
        {
          yPercent: 30,
          opacity: 0.9,
          ease: 'none',
          scrollTrigger: {
            trigger: root,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1
          }
        }
      );

      // 3. Staggered Entrance Animation for Header, Metric Strip & Cards
      const skillsEntranceTl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: 'top 75%',
          toggleActions: 'play none none reverse'
        }
      });

      skillsEntranceTl
        .fromTo(
          '.skills-header-block',
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.75, ease: 'power3.out' },
          0
        )
        .fromTo(
          '.skills-summary-pill',
          { y: 25, opacity: 0, scale: 0.95 },
          { y: 0, opacity: 1, scale: 1, duration: 0.6, stagger: 0.1, ease: 'power2.out' },
          0.2
        )
        .fromTo(
          '.skills-card',
          { y: 45, opacity: 0, scale: 0.97 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.75,
            stagger: 0.12,
            ease: 'power3.out'
          },
          0.3
        )
        .fromTo(
          '.skill-tag-pill',
          { scale: 0.88, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.45,
            stagger: 0.025,
            ease: 'back.out(1.4)'
          },
          0.6
        );

      ScrollTrigger.refresh();
    },
    { scope: skillsRef, dependencies: [dbSkills] }
  );

  const getSkillsForCategory = (cat: string, fallback: string[]) => {
    const matched = dbSkills.filter((s) => s.category.toUpperCase() === cat.toUpperCase());
    if (matched.length > 0) return matched.map((s) => s.name);
    return fallback;
  };

  const technicalSkills = getSkillsForCategory('TECHNICAL', ['Laravel', 'PHP', 'HTML', 'CSS', 'SQL', 'MySQL']);
  const designSkills = getSkillsForCategory('DESIGN', ['Figma', 'UI/UX Design', 'User Flow', 'Wireframing']);
  const analysisSkills = getSkillsForCategory('ANALYSIS', ['Business Analysis', 'Requirement Analysis', 'Data Analysis']);
  const toolsSkills = getSkillsForCategory('TOOLS', ['Microsoft Office', 'Microsoft Excel']);

  const categories = [
    {
      id: 'TECHNICAL',
      index: '01',
      icon: Code2,
      tag: lang === 'en' ? 'System & Logic' : 'Sistem & Logika',
      label: t.skills_technical,
      title: lang === 'en' ? 'Technical & Web Development' : 'Pengembangan Web & Teknis',
      desc:
        lang === 'en'
          ? 'Full-stack foundations, relational databases, backend logic, and responsive frontend structures.'
          : 'Fondasi full-stack, basis data relasional, logika backend, dan arsitektur web responsif.',
      skills: technicalSkills
    },
    {
      id: 'DESIGN',
      index: '02',
      icon: Palette,
      tag: lang === 'en' ? 'User Centric' : 'Fokus Pengguna',
      label: t.skills_design,
      title: lang === 'en' ? 'UI/UX & Product Design' : 'Desain UI/UX & Produk',
      desc:
        lang === 'en'
          ? 'Transforming complex problem spaces into user flows, wireframes, and design systems in Figma.'
          : 'Mengubah kebutuhan kompleks menjadi alur intuitif, wireframe, dan sistem desain di Figma.',
      skills: designSkills
    },
    {
      id: 'ANALYSIS',
      index: '03',
      icon: LineChart,
      tag: lang === 'en' ? 'Insights & Strategy' : 'Wawasan Strategis',
      label: t.skills_analysis,
      title: lang === 'en' ? 'Business & Data Analysis' : 'Analisis Bisnis & Data',
      desc:
        lang === 'en'
          ? 'Translating stakeholder requirements, mapping workflows, and extracting data-driven decisions.'
          : 'Menerjemahkan kebutuhan stakeholder, pemetaan proses bisnis, dan analisis data terarah.',
      skills: analysisSkills
    },
    {
      id: 'TOOLS',
      index: '04',
      icon: Cpu,
      tag: lang === 'en' ? 'Productivity' : 'Produktivitas',
      label: t.skills_tools,
      title: lang === 'en' ? 'Tools & Operational Suites' : 'Alat & Suite Operasional',
      desc:
        lang === 'en'
          ? 'Mastering industry standard tools for structured documentation, data modeling, and workflow agility.'
          : 'Penguasaan perangkat lunak industri untuk dokumentasi terstruktur, pemodelan data, dan kolaborasi.',
      skills: toolsSkills
    }
  ];

  const totalSkillCount = dbSkills.length;

  return (
    <section id="skills" ref={skillsRef} className="skills-section" aria-label="Skills section">
      {/* ── Background Animasi Hidup (Pulsing Orbs + Dots Drift + Parallax Watermark) ── */}
      <div className="skills-bg" aria-hidden="true">
        <div className="skills-bg-dots" />
        <div className="skills-blob skills-blob--1" />
        <div className="skills-blob skills-blob--2" />
        <div className="skills-watermark">EXPERTISE</div>
      </div>

      <div className="container skills-container">
        {/* ── Header & Summary Strip ── */}
        <div className="skills-header-block">
          <div className="skills-header-left">
            <p className="section-label">
              <Sparkles size={13} className="skills-label-icon" />
              <span>{t.skills_label}</span>
            </p>
            <h2
              className="section-title skills-title"
              dangerouslySetInnerHTML={{ __html: t.skills_title }}
            />
          </div>

          <div className="skills-header-right">
            <p className="skills-intro-text">
              {lang === 'en'
                ? 'A multidisciplinary skillset bridging technological implementation, human-centered UI/UX design, and strategic business analysis.'
                : 'Perpaduan kompetensi multidisiplin yang menghubungkan implementasi teknologi, desain UI/UX berpusat pada pengguna, dan analisis bisnis strategis.'}
            </p>

            <div className="skills-summary-strip">
              <div className="skills-summary-pill">
                <span className="skills-summary-num">{totalSkillCount}+</span>
                <span className="skills-summary-txt">
                  {lang === 'en' ? 'Core Competencies' : 'Kompetensi Inti'}
                </span>
              </div>
              <div className="skills-summary-pill">
                <span className="skills-summary-num">4</span>
                <span className="skills-summary-txt">
                  {lang === 'en' ? 'Key Disciplines' : 'Disiplin Utama'}
                </span>
              </div>
              <div className="skills-summary-pill">
                <span className="skills-summary-num">100%</span>
                <span className="skills-summary-txt">
                  {lang === 'en' ? 'Hands-On Applied' : 'Praktik Nyata'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* ── 4 Modern Bento Cards Grid ── */}
        <div className="skills-bento-grid">
          {categories.map((cat) => {
            const IconComp = cat.icon;
            return (
              <div key={cat.id} className="skills-card">
                {/* Card Glow Corner Deco */}
                <div className="skills-card-glow" aria-hidden="true" />

                {/* Card Header */}
                <div className="skills-card-top">
                  <div className="skills-card-icon-wrap" aria-hidden="true">
                    <IconComp size={20} className="skills-card-icon" />
                  </div>
                  <div className="skills-card-badges">
                    <span className="skills-card-index">{cat.index}</span>
                    <span className="skills-card-tag">{cat.tag}</span>
                  </div>
                </div>

                {/* Card Title & Description */}
                <div className="skills-card-body">
                  <h3 className="skills-card-title">{cat.title}</h3>
                  <p className="skills-card-desc">{cat.desc}</p>
                </div>

                {/* Card Skill Pills */}
                <div className="skills-card-tags">
                  {cat.skills.map((name, i) => (
                    <span key={i} className="skill-tag-pill">
                      <span className="skill-tag-dot" aria-hidden="true" />
                      <span className="skill-tag-name">{name}</span>
                    </span>
                  ))}
                </div>

                {/* Card Footer Indicator */}
                <div className="skills-card-footer">
                  <span className="skills-card-count">
                    {cat.skills.length} {lang === 'en' ? 'Competencies' : 'Keahlian'}
                  </span>
                  <span className="skills-card-arrow" aria-hidden="true">
                    <ArrowUpRight size={14} />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
