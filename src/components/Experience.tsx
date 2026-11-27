'use client';

import React, { useRef, useState, useEffect } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Briefcase, Calendar, Building2, Sparkles, CheckCircle2 } from 'lucide-react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface ExperienceRecord {
  id: string;
  periodEn: string;
  periodId: string;
  roleEn: string;
  roleId: string;
  org: string;
  descEn: string;
  descId: string;
  order: number;
}

export const Experience: React.FC = () => {
  const { t, lang } = useLanguage();
  const expRef = useRef<HTMLElement>(null);
  const [dbExperiences, setDbExperiences] = useState<ExperienceRecord[]>([]);

  useEffect(() => {
    fetch('/api/experience')
      .then((res) => res.json())
      .then((data) => {
        if (data && Array.isArray(data.experience) && data.experience.length > 0) {
          setDbExperiences(data.experience);
        }
      })
      .catch(() => {});
  }, []);

  useGSAP(
    () => {
      const root = expRef.current;
      if (!root) return;

      // ── 1. TRANSISI MASUK DARI ABOUT ME KE EXPERIENCE (GPU accelerated slide) ──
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

      // ── 2. BACKGROUND ANIMATION: Watermark Parallax ──
      gsap.fromTo(
        '.experience-watermark',
        { yPercent: -20, opacity: 0.4 },
        {
          yPercent: 40,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: root,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.2
          }
        }
      );

      // ── 3. ENTRANCE ANIMATIONS KONTEN EXPERIENCE (Tepat Saat Masuk Layar) ──
      const expEntranceTl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: 'top 60%',
          toggleActions: 'play none none reverse'
        }
      });

      expEntranceTl
        // Header & Overview Kiri
        .fromTo(
          '.experience-left-block',
          { y: 55, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.75, ease: 'power3.out' },
          0
        )
        // Experience Cards Sisi Kanan (Staggered Entrance)
        .fromTo(
          '.experience-card',
          { y: 65, opacity: 0, scale: 0.95 },
          { y: 0, opacity: 1, scale: 1, duration: 0.75, stagger: 0.16, ease: 'power3.out' },
          0.12
        );

      ScrollTrigger.refresh();
    },
    { scope: expRef, dependencies: [dbExperiences] }
  );

  const experiences = dbExperiences.length > 0
    ? dbExperiences
    : [
        {
          id: 'default-1',
          periodEn: t.exp_period,
          periodId: t.exp_period,
          roleEn: t.exp_role,
          roleId: t.exp_role,
          org: t.exp_org,
          descEn: t.exp_desc,
          descId: t.exp_desc,
          order: 1
        }
      ];

  const defaultSkills = [
    'Public Relations',
    'Organizational Communication',
    'Event Coordination',
    'Content Distribution'
  ];

  return (
    <section id="experience" ref={expRef} className="experience-section" aria-label="Experience section">
      {/* ── Background Animasi Hidup (Floating Orbs + Architectural Dots + Watermark Parallax) ── */}
      <div className="experience-bg" aria-hidden="true">
        <div className="experience-bg-dots" />
        <div className="experience-blob experience-blob--1" />
        <div className="experience-blob experience-blob--2" />
        <div className="experience-blob experience-blob--3" />
        <div className="experience-watermark">EXPERIENCE</div>
      </div>

      <div className="container experience-container">
        <div className="experience-grid">
          {/* ── Kolom Kiri: Header & Ringkasan Kontribusi ── */}
          <div className="experience-left">
            <div className="experience-left-block">
              <p className="section-label">
                <Sparkles size={13} className="exp-label-icon" />
                <span>{t.exp_label}</span>
              </p>

              <h2
                className="section-title experience-title"
                dangerouslySetInnerHTML={{ __html: t.exp_title }}
              />

              <p className="experience-subtitle">
                {lang === 'en'
                  ? 'Active leadership, public communication, and cross-functional collaboration within organizational initiatives.'
                  : 'Kepemimpinan aktif, komunikasi publik, dan kolaborasi lintas tim dalam berbagai inisiatif organisasi.'}
              </p>

              <div className="experience-highlight-box">
                <div className="exp-highlight-header">
                  <span className="exp-highlight-badge">
                    <span className="exp-badge-pulse" />
                    {lang === 'en' ? 'Active Contribution' : 'Kontribusi Aktif'}
                  </span>
                  <span className="exp-highlight-tag">Campus Life</span>
                </div>
                <p className="exp-highlight-quote">
                  {lang === 'en'
                    ? '"Connecting student voices, streamlining communications, and building strong organizational synergy."'
                    : '"Menghubungkan aspirasi mahasiswa, merapikan arus informasi, dan memperkuat sinergi organisasi."'}
                </p>
                <div className="exp-highlight-meta">
                  <div className="exp-meta-item">
                    <CheckCircle2 size={15} className="exp-check-icon" />
                    <span>{lang === 'en' ? 'Politeknik Negeri Padang' : 'Politeknik Negeri Padang'}</span>
                  </div>
                  <div className="exp-meta-item">
                    <CheckCircle2 size={15} className="exp-check-icon" />
                    <span>{lang === 'en' ? 'Information Technology' : 'Teknologi Informasi'}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ── Kolom Kanan: Timeline Cards Berdesain Modern ── */}
          <div className="experience-right">
            <div className="experience-timeline">
              {experiences.map((exp, idx) => {
                const period = lang === 'en' ? exp.periodEn : exp.periodId;
                const role = lang === 'en' ? exp.roleEn : exp.roleId;
                const desc = lang === 'en' ? exp.descEn : exp.descId;

                return (
                  <article key={exp.id || idx} className="experience-card">
                    {/* Header Card: Periode & Badge Kategori */}
                    <div className="exp-card-header">
                      <div className="exp-card-period">
                        <Calendar size={13} className="exp-period-icon" />
                        <span>{period}</span>
                        {period.toLowerCase().includes('present') || period.toLowerCase().includes('sekarang') ? (
                          <span className="exp-live-dot" title="Current Role" />
                        ) : null}
                      </div>
                      <span className="exp-card-type">
                        <Briefcase size={12} className="exp-type-icon" />
                        {lang === 'en' ? 'Student Organization' : 'Organisasi Mahasiswa'}
                      </span>
                    </div>

                    {/* Role Title & Organization */}
                    <div className="exp-card-body">
                      <h3 className="exp-card-role">{role}</h3>
                      <div className="exp-card-org">
                        <Building2 size={14} className="exp-org-icon" />
                        <span>{exp.org}</span>
                      </div>

                      <p className="exp-card-desc">{desc}</p>

                      {/* Tag Keahlian / Kompetensi */}
                      <div className="exp-card-tags">
                        {defaultSkills.map((skill, sIdx) => (
                          <span key={sIdx} className="exp-tag-pill">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
