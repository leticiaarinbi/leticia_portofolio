'use client';

import React, { useRef, useState, useEffect } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import {
  Sparkles,
  GraduationCap,
  Award,
  ShieldCheck,
  BadgeCheck,
  BookOpen,
  ArrowUpRight,
  Building2,
  Calendar
} from 'lucide-react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface EducationRecord {
  id: string;
  type: string;
  periodEn?: string;
  periodId?: string;
  titleEn: string;
  titleId: string;
  subtitleEn?: string;
  subtitleId?: string;
  badgeTextEn?: string;
  badgeTextId?: string;
  order: number;
}

export const Education: React.FC = () => {
  const { t, lang } = useLanguage();
  const eduRef = useRef<HTMLElement>(null);
  const [dbEducation, setDbEducation] = useState<EducationRecord[]>([]);
  const [dbCertificates, setDbCertificates] = useState<EducationRecord[]>([]);

  useEffect(() => {
    fetch('/api/education')
      .then((res) => res.json())
      .then((data) => {
        if (data && Array.isArray(data.education)) {
          const edus = data.education.filter((item: EducationRecord) => item.type === 'EDUCATION');
          const certs = data.education.filter((item: EducationRecord) => item.type === 'CERTIFICATION');
          if (edus.length > 0) setDbEducation(edus);
          if (certs.length > 0) setDbCertificates(certs);
        }
      })
      .catch(() => {});
  }, []);

  useGSAP(
    () => {
      const root = eduRef.current;
      if (!root) return;

      // 1. GPU Slide-Over Transition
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

      // 2. Parallax Watermark Scrub
      gsap.fromTo(
        '.edu-watermark',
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

      // 3. Staggered Entrance Animation
      const eduTl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: 'top 75%',
          toggleActions: 'play none none reverse'
        }
      });

      eduTl
        .fromTo(
          '.edu-header-block',
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.75, ease: 'power3.out' },
          0
        )
        .fromTo(
          '.edu-summary-pill',
          { y: 20, opacity: 0, scale: 0.95 },
          { y: 0, opacity: 1, scale: 1, duration: 0.6, stagger: 0.1, ease: 'power2.out' },
          0.15
        )
        .fromTo(
          '.edu-bento-card',
          { y: 45, opacity: 0, scale: 0.97 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.8,
            stagger: 0.15,
            ease: 'power3.out'
          },
          0.25
        )
        .fromTo(
          '.edu-tag-pill',
          { scale: 0.88, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.45,
            stagger: 0.03,
            ease: 'back.out(1.4)'
          },
          0.5
        );

      ScrollTrigger.refresh();
    },
    { scope: eduRef, dependencies: [dbEducation, dbCertificates] }
  );

  const eduItems = dbEducation.length > 0 ? dbEducation : [
    {
      id: 'default-edu',
      type: 'EDUCATION',
      periodEn: 'Semester 5 · Active',
      periodId: 'Semester 5 · Aktif',
      titleEn: 'Politeknik Negeri Padang',
      titleId: 'Politeknik Negeri Padang',
      subtitleEn: 'Information Management Study Program',
      subtitleId: 'Program Studi Manajemen Informatika',
      order: 1
    }
  ];

  const certItems = dbCertificates.length > 0 ? dbCertificates : [
    {
      id: 'default-cert',
      type: 'CERTIFICATION',
      titleEn: 'AWS Academy Cloud Foundations',
      titleId: 'AWS Academy Cloud Foundations',
      subtitleEn: 'Amazon Web Services',
      subtitleId: 'Amazon Web Services',
      badgeTextEn: 'Certified',
      badgeTextId: 'Tersertifikasi',
      order: 2
    }
  ];

  const eduPills = [
    lang === 'en' ? 'Database Systems & SQL' : 'Sistem Basis Data & SQL',
    lang === 'en' ? 'Business Process Analysis' : 'Analisis Proses Bisnis',
    lang === 'en' ? 'Web Application Engineering' : 'Pengembangan Aplikasi Web',
    lang === 'en' ? 'Information Architecture' : 'Arsitektur Informasi'
  ];

  const certPills = [
    lang === 'en' ? 'Cloud Architecture' : 'Arsitektur Cloud',
    lang === 'en' ? 'AWS Core Services' : 'Layanan Inti AWS',
    lang === 'en' ? 'Security & Compliance' : 'Keamanan & Kepatuhan',
    lang === 'en' ? 'Cloud Economics & Billing' : 'Manajemen Biaya Cloud'
  ];

  return (
    <section id="education" ref={eduRef} className="edu-section" aria-label="Education and Certification section">
      {/* ── Background Animasi Hidup (Pulsing Orbs + Dots Drift + Parallax Watermark) ── */}
      <div className="edu-bg" aria-hidden="true">
        <div className="edu-bg-dots" />
        <div className="edu-blob edu-blob--1" />
        <div className="edu-blob edu-blob--2" />
        <div className="edu-watermark">CREDENTIALS</div>
      </div>

      <div className="container edu-container">
        {/* ── Header Editorial & Metrik Ringkasan ── */}
        <div className="edu-header-block">
          <div className="edu-header-left">
            <p className="section-label">
              <Sparkles size={13} className="edu-label-icon" />
              <span>{t.edu_label}</span>
            </p>
            <h2
              className="section-title edu-title"
              dangerouslySetInnerHTML={{ __html: t.edu_title }}
            />
          </div>

          <div className="edu-header-right">
            <p className="edu-intro-text">
              {lang === 'en'
                ? 'Strong academic foundation in Information Management combined with globally recognized cloud computing certifications.'
                : 'Fondasi akademik yang kuat dalam Manajemen Informatika yang diperkuat sertifikasi komputasi cloud berstandar global.'}
            </p>

            <div className="edu-summary-strip">
              <div className="edu-summary-pill">
                <span className="edu-summary-dot" aria-hidden="true" />
                <span className="edu-summary-txt">
                  {lang === 'en' ? 'Semester 5 (Active)' : 'Semester 5 (Aktif)'}
                </span>
              </div>
              <div className="edu-summary-pill">
                <BadgeCheck size={14} className="edu-badge-icon" />
                <span className="edu-summary-txt">
                  {lang === 'en' ? 'AWS Certified' : 'Tersertifikasi AWS'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* ── 2 Bento Cards: Education & Certification ── */}
        <div className="edu-bento-grid">
          {/* Bento Card 1: Academic Education */}
          <div className="edu-bento-card">
            <div className="edu-card-glow" aria-hidden="true" />

            <div className="edu-card-top">
              <div className="edu-card-icon-wrap" aria-hidden="true">
                <GraduationCap size={22} className="edu-card-icon" />
              </div>
              <div className="edu-card-badges">
                <span className="edu-card-category">{t.edu_col_edu}</span>
                <span className="edu-card-status">
                  <span className="edu-status-dot" aria-hidden="true" />
                  <span>{lang === 'en' ? 'Active Study' : 'Studi Aktif'}</span>
                </span>
              </div>
            </div>

            {eduItems.map((item) => {
              const period = lang === 'en' ? (item.periodEn || item.periodId) : (item.periodId || item.periodEn);
              const title = lang === 'en' ? item.titleEn : item.titleId;
              const subtitle = lang === 'en' ? (item.subtitleEn || item.subtitleId) : (item.subtitleId || item.subtitleEn);

              return (
                <div key={item.id} className="edu-card-body">
                  <div className="edu-period-badge">
                    <Calendar size={13} className="edu-period-icon" />
                    <span>{period || t.edu_period}</span>
                  </div>

                  <h3 className="edu-card-title">{title || t.edu_school}</h3>
                  <p className="edu-card-subtitle">{subtitle || t.edu_prog}</p>
                </div>
              );
            })}

            {/* Core Academic Competencies Pills */}
            <div className="edu-card-tags">
              <p className="edu-tags-label">{lang === 'en' ? 'Core Coursework Focus:' : 'Fokus Pembelajaran Utama:'}</p>
              <div className="edu-tags-wrap">
                {eduPills.map((pill, i) => (
                  <span key={i} className="edu-tag-pill">
                    <span className="edu-tag-dot" aria-hidden="true" />
                    <span>{pill}</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="edu-card-footer">
              <span className="edu-footer-inst">
                <Building2 size={14} className="edu-footer-icon" />
                <span>Padang, West Sumatra</span>
              </span>
              <span className="edu-footer-accent">
                {lang === 'en' ? 'State Polytechnic' : 'Perguruan Tinggi Negeri'}
              </span>
            </div>
          </div>

          {/* Bento Card 2: Professional Certification */}
          <div className="edu-bento-card">
            <div className="edu-card-glow" aria-hidden="true" />

            <div className="edu-card-top">
              <div className="edu-card-icon-wrap edu-card-icon-wrap--cert" aria-hidden="true">
                <Award size={22} className="edu-card-icon" />
              </div>
              <div className="edu-card-badges">
                <span className="edu-card-category">{t.edu_col_cert}</span>
                <span className="edu-card-status edu-card-status--verified">
                  <ShieldCheck size={13} />
                  <span>{lang === 'en' ? 'Verified' : 'Terverifikasi'}</span>
                </span>
              </div>
            </div>

            {certItems.map((cert) => {
              const title = lang === 'en' ? cert.titleEn : cert.titleId;
              const subtitle = lang === 'en' ? (cert.subtitleEn || cert.subtitleId) : (cert.subtitleId || cert.subtitleEn);
              const badgeText = lang === 'en' ? (cert.badgeTextEn || 'Certified') : (cert.badgeTextId || 'Tersertifikasi');

              return (
                <div key={cert.id} className="edu-card-body">
                  <div className="edu-period-badge edu-period-badge--cert">
                    <BadgeCheck size={13} className="edu-period-icon" />
                    <span>{badgeText}</span>
                  </div>

                  <h3 className="edu-card-title">{title || t.cert_name}</h3>
                  <p className="edu-card-subtitle">{subtitle || t.cert_org}</p>
                </div>
              );
            })}

            {/* Core Certification Domain Pills */}
            <div className="edu-card-tags">
              <p className="edu-tags-label">{lang === 'en' ? 'Validated Competencies:' : 'Kompetensi Tervalidasi:'}</p>
              <div className="edu-tags-wrap">
                {certPills.map((pill, i) => (
                  <span key={i} className="edu-tag-pill">
                    <span className="edu-tag-dot" aria-hidden="true" />
                    <span>{pill}</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="edu-card-footer">
              <span className="edu-footer-inst">
                <ShieldCheck size={14} className="edu-footer-icon" />
                <span>Amazon Web Services (AWS)</span>
              </span>
              <span className="edu-footer-arrow" aria-hidden="true">
                <ArrowUpRight size={15} />
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
