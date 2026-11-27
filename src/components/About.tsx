'use client';

import React, { useRef, useState, useEffect } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { GraduationCap, BookOpen, MapPin, Quote, Sparkles } from 'lucide-react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export const About: React.FC = () => {
  const { t, lang } = useLanguage();
  const aboutRef = useRef<HTMLElement>(null);
  const [profile, setProfile] = useState<any>(null);

  useEffect(() => {
    fetch('/api/profile')
      .then((res) => res.json())
      .then((data) => {
        if (data && data.profile) {
          setProfile(data.profile);
        }
      })
      .catch(() => {});
  }, []);

  useGSAP(
    () => {
      const root = aboutRef.current;
      if (!root) return;

      // ── 1. TRANSISI MASUK ABOUT ME DARI HERO (Smooth GPU Slide-Over) ──
      // About Me meluncur mulus menutupi Hero di atasnya tanpa membebani browser
      gsap.fromTo(
        root,
        { y: 50 },
        {
          y: 0,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: root,
            start: 'top bottom',
            end: 'top 20%',
            scrub: 0.5
          }
        }
      );

      // ── 2. BACKGROUND ANIMATION: Watermark Parallax ──
      gsap.fromTo(
        '.about-watermark',
        { yPercent: -30, opacity: 0.35 },
        {
          yPercent: 35,
          opacity: 0.95,
          ease: 'none',
          scrollTrigger: {
            trigger: root,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1
          }
        }
      );

      // ── 3. ENTRANCE ANIMATIONS KONTEN ABOUT (Dipicu Tepat Saat Masuk Layar) ──
      // Timeline masuk terkoordinasi yang berjalan saat About Me mulai masuk ke layar (top 75%)
      const entranceTl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: 'top 75%',
          toggleActions: 'play none none reverse'
        }
      });

      entranceTl
        // Header kiri meluncur naik
        .fromTo(
          '.about-left-header',
          { y: 55, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.75, ease: 'power3.out' },
          0
        )
        // Kotak kutipan filosofi mengembang halus
        .fromTo(
          '.about-quote-box',
          { y: 40, opacity: 0, scale: 0.94 },
          { y: 0, opacity: 1, scale: 1, duration: 0.75, ease: 'power3.out' },
          0.12
        )
        // Kartu metadata masuk berurutan dari kiri
        .fromTo(
          '.about-meta-card',
          { x: -50, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.65, stagger: 0.12, ease: 'power3.out' },
          0.2
        )
        // Kartu cerita kanan masuk bertingkat dari bawah
        .fromTo(
          '.about-story-card',
          { y: 65, opacity: 0, scale: 0.95 },
          { y: 0, opacity: 1, scale: 1, duration: 0.75, stagger: 0.14, ease: 'power3.out' },
          0.15
        );

      ScrollTrigger.refresh();
    },
    { scope: aboutRef, dependencies: [profile] }
  );

  const quote = profile ? (lang === 'en' ? profile.aboutQuoteEn : profile.aboutQuoteId) || t.about_quote : t.about_quote;
  const eduValue = profile ? (lang === 'en' ? profile.aboutEduEn : profile.aboutEduId) || t.about_meta_edu_value : t.about_meta_edu_value;
  const progValue = profile ? (lang === 'en' ? profile.aboutProgEn : profile.aboutProgId) || t.about_meta_prog_value : t.about_meta_prog_value;
  const locValue = profile ? (lang === 'en' ? profile.locationEn : profile.locationId) || t.about_meta_loc_value : t.about_meta_loc_value;

  const p1 = profile ? (lang === 'en' ? profile.aboutP1En : profile.aboutP1Id) || t.about_p1 : t.about_p1;
  const p2 = profile ? (lang === 'en' ? profile.aboutP2En : profile.aboutP2Id) || t.about_p2 : t.about_p2;
  const p3 = profile ? (lang === 'en' ? profile.aboutP3En : profile.aboutP3Id) || t.about_p3 : t.about_p3;

  const metaCards = [
    {
      icon: GraduationCap,
      label: t.about_meta_edu_label,
      value: eduValue,
      tag: 'Academic'
    },
    {
      icon: BookOpen,
      label: t.about_meta_prog_label,
      value: progValue,
      tag: 'Curriculum'
    },
    {
      icon: MapPin,
      label: t.about_meta_loc_label,
      value: locValue,
      tag: 'Base'
    }
  ];

  const stories = [
    {
      step: '01',
      title: lang === 'en' ? 'Background & Education' : 'Latar Belakang & Pendidikan',
      text: p1
    },
    {
      step: '02',
      title: lang === 'en' ? 'Passion & Problem Solving' : 'Pendekatan & Pola Pikir',
      text: p2
    },
    {
      step: '03',
      title: lang === 'en' ? 'Collaboration & Vision' : 'Kolaborasi & Nilai Tambah',
      text: p3
    }
  ];

  return (
    <section id="about" ref={aboutRef} className="about-section" aria-label="About section">
      {/* ── Background Animasi Hidup (Pulsing Orbs + Ambient Dots + Parallax Watermark) ── */}
      <div className="about-bg" aria-hidden="true">
        <div className="about-bg-dots" />
        <div className="about-blob about-blob--1" />
        <div className="about-blob about-blob--2" />
        <div className="about-blob about-blob--3" />
        <div className="about-watermark">ABOUT ME</div>
      </div>

      <div className="container about-container">
        <div className="about-inner">
          {/* Sisi Kiri (Sticky Brand, Quote & Meta Cards) */}
          <div className="about-left">
            <div className="about-left-header">
              <p className="section-label">
                <Sparkles size={13} className="about-label-icon" />
                <span>{t.about_label}</span>
              </p>

              <h2
                className="section-title about-title"
                dangerouslySetInnerHTML={{ __html: t.about_title }}
              />
            </div>

            <div className="about-quote-box">
              <div className="about-quote-icon-wrap" aria-hidden="true">
                <Quote size={18} className="about-quote-icon" />
              </div>
              <blockquote className="about-quote-text">
                {quote}
              </blockquote>
              <div className="about-quote-deco" />
            </div>

            {/* Metadata Cards */}
            <div className="about-meta">
              {metaCards.map((item, idx) => {
                const IconComponent = item.icon;
                return (
                  <div key={idx} className="about-meta-card">
                    <div className="about-meta-card-icon" aria-hidden="true">
                      <IconComponent size={18} />
                    </div>
                    <div className="about-meta-card-content">
                      <div className="about-meta-card-header">
                        <span className="about-meta-label">{item.label}</span>
                        <span className="about-meta-tag">{item.tag}</span>
                      </div>
                      <span className="about-meta-value">{item.value}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Sisi Kanan (Story / Bio Cards) */}
          <div className="about-right">
            <div className="about-story-list">
              {stories.map((story, i) => (
                <article key={i} className="about-story-card">
                  <div className="about-story-header">
                    <span className="about-story-step">{story.step}</span>
                    <span className="about-story-divider" />
                    <h3 className="about-story-title">{story.title}</h3>
                  </div>
                  <div
                    className="about-story-text"
                    dangerouslySetInnerHTML={{ __html: story.text }}
                  />
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
