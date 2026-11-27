'use client';

import React, { useRef, useState, useEffect } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Sparkles, Quote, Star, BadgeCheck, Building2 } from 'lucide-react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface TestimonialRecord {
  id: string;
  name: string;
  roleEn: string;
  roleId: string;
  company: string;
  avatar?: string | null;
  contentEn: string;
  contentId: string;
  rating: number;
  order: number;
  published: boolean;
}

const DEFAULT_TESTIMONIALS: TestimonialRecord[] = [
  {
    id: 'default-1',
    name: 'Farhan Mahendra',
    roleEn: 'Senior Product Manager',
    roleId: 'Manajer Produk Senior',
    company: 'Nusantara Digital Tech',
    avatar: '',
    contentEn:
      'Leticia demonstrates extraordinary empathy for users and acute attention to detail. Her UI/UX wireframes and product requirement documents streamlined our development sprint by weeks.',
    contentId:
      'Leticia menunjukkan empati yang luar biasa terhadap pengguna dan perhatian tinggi pada detail. Desain antarmuka dan dokumen kebutuhan produk yang ia susun mempercepat sprint pengembangan kami hingga berminggu-minggu.',
    rating: 5,
    order: 1,
    published: true
  },
  {
    id: 'default-2',
    name: 'Dr. Rahmat Hidayat, M.Kom',
    roleEn: 'Lecturer & Head of Information Systems Lab',
    roleId: 'Dosen & Kepala Lab Sistem Informasi',
    company: 'Universitas Andalas',
    avatar: '',
    contentEn:
      'A standout student with strong analytical depth and remarkable product sense. Leticia consistently bridges complex technical data with intuitive, human-centered digital experiences.',
    contentId:
      'Mahasiswa berprestasi dengan pemikiran analitis mendalam dan intuisi produk yang kuat. Leticia selalu mampu menjembatani data teknis yang rumit dengan pengalaman digital yang intuitif dan berpusat pada manusia.',
    rating: 5,
    order: 2,
    published: true
  }
];

export const Testimonials: React.FC = () => {
  const { t, lang } = useLanguage();
  const testRef = useRef<HTMLElement>(null);
  const [testimonials, setTestimonials] = useState<TestimonialRecord[]>(DEFAULT_TESTIMONIALS);

  useEffect(() => {
    fetch('/api/testimonials')
      .then((res) => res.json())
      .then((data) => {
        if (data && Array.isArray(data.testimonials) && data.testimonials.length > 0) {
          setTestimonials(data.testimonials);
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.location.hash === '#testimonials') {
      const timer = setTimeout(() => {
        const el = document.getElementById('testimonials');
        if (el) {
          const navH = 72;
          const top = el.getBoundingClientRect().top + window.scrollY - navH;
          window.scrollTo({ top, behavior: 'smooth' });
        }
      }, 200);
      return () => clearTimeout(timer);
    }
  }, []);

  useGSAP(
    () => {
      const root = testRef.current;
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

      // 2. Parallax Watermark
      gsap.fromTo(
        '.testimonials-watermark',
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

      // 3. Staggered Entrance
      const testiTl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: 'top 75%',
          toggleActions: 'play none none reverse'
        }
      });

      testiTl
        .fromTo(
          '.testimonials-header-block',
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.75, ease: 'power3.out' },
          0
        )
        .fromTo(
          '.testimonials-summary-pill',
          { y: 20, opacity: 0, scale: 0.95 },
          { y: 0, opacity: 1, scale: 1, duration: 0.6, stagger: 0.1, ease: 'power2.out' },
          0.2
        )
        .fromTo(
          '.testimonial-card',
          { y: 45, opacity: 0, scale: 0.96 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.8,
            stagger: 0.15,
            ease: 'power3.out'
          },
          0.3
        );

      ScrollTrigger.refresh();
    },
    { scope: testRef, dependencies: [testimonials] }
  );

  return (
    <section id="testimonials" ref={testRef} className="testimonials-section" aria-label="Recommendations and Testimonials section">
      {/* ── Background Animasi Hidup (Pulsing Orbs + Dots Drift + Parallax Watermark) ── */}
      <div className="testimonials-bg" aria-hidden="true">
        <div className="testimonials-bg-dots" />
        <div className="testimonials-blob testimonials-blob--1" />
        <div className="testimonials-blob testimonials-blob--2" />
        <div className="testimonials-watermark">ENDORSEMENTS</div>
      </div>

      <div className="container testimonials-container">
        {/* ── Header & Summary Metrics ── */}
        <div className="testimonials-header-block">
          <div className="testimonials-header-left">
            <p className="section-label">
              <Sparkles size={13} className="testimonials-label-icon" />
              <span>{t.testimonials_label}</span>
            </p>
            <h2
              className="section-title testimonials-title"
              dangerouslySetInnerHTML={{ __html: t.testimonials_title }}
            />
          </div>

          <div className="testimonials-header-right">
            <p className="testimonials-intro-text">
              {t.testimonials_subtitle}
            </p>

            <div className="testimonials-summary-strip">
              <div className="testimonials-summary-pill">
                <span className="testimonials-summary-dot" aria-hidden="true" />
                <span className="testimonials-summary-txt">
                  {lang === 'en' ? 'Verified Collaborators' : 'Kolaborator Terverifikasi'}
                </span>
              </div>
              <div className="testimonials-summary-pill">
                <div className="testimonials-stars-mini" aria-hidden="true">
                  <Star size={12} fill="#A88768" color="#A88768" />
                  <Star size={12} fill="#A88768" color="#A88768" />
                  <Star size={12} fill="#A88768" color="#A88768" />
                  <Star size={12} fill="#A88768" color="#A88768" />
                  <Star size={12} fill="#A88768" color="#A88768" />
                </div>
                <span className="testimonials-summary-txt">5.0 / 5.0 Rating</span>
              </div>
            </div>
          </div>
        </div>

        {/* ── Testimonials Grid ── */}
        <div className="testimonials-grid">
          {testimonials.map((item, idx) => {
            const role = lang === 'en' ? item.roleEn : item.roleId;
            const quote = lang === 'en' ? item.contentEn : item.contentId;
            const initials = item.name
              .split(' ')
              .map((n) => n[0])
              .join('')
              .slice(0, 2)
              .toUpperCase();

            return (
              <article key={item.id} className="testimonial-card">
                {/* Ambient Card Corner Glow */}
                <div className="testimonial-card-glow" aria-hidden="true" />

                {/* Top Card Bar: Quote Icon, Rating Stars & Endorsement Tag */}
                <div className="testimonial-card-top">
                  <div className="testimonial-quote-badge" aria-hidden="true">
                    <Quote size={18} className="testimonial-quote-icon" />
                  </div>

                  <div className="testimonial-meta-right">
                    <div className="testimonial-stars" aria-label={`${item.rating || 5} out of 5 stars`}>
                      {Array.from({ length: item.rating || 5 }).map((_, i) => (
                        <Star key={i} size={14} fill="#A88768" color="#A88768" />
                      ))}
                    </div>
                    <span className="testimonial-badge-verified">
                      <BadgeCheck size={13} className="testimonial-verified-icon" />
                      <span>{lang === 'en' ? 'Verified' : 'Terverifikasi'}</span>
                    </span>
                  </div>
                </div>

                {/* Body Quote */}
                <blockquote className="testimonial-quote-text">
                  &ldquo;{quote}&rdquo;
                </blockquote>

                {/* Author Profile Footer */}
                <div className="testimonial-author-footer">
                  <div className="testimonial-avatar-wrap">
                    {item.avatar ? (
                      <img
                        src={item.avatar}
                        alt={item.name}
                        className="testimonial-avatar-img"
                      />
                    ) : (
                      <span className="testimonial-avatar-initials">{initials}</span>
                    )}
                  </div>

                  <div className="testimonial-author-meta">
                    <div className="testimonial-author-name-row">
                      <h3 className="testimonial-author-name">{item.name}</h3>
                    </div>
                    <div className="testimonial-author-role-row">
                      <span className="testimonial-author-role">{role}</span>
                      {item.company && (
                        <span className="testimonial-author-company">
                          <Building2 size={12} className="testimonial-company-icon" />
                          <span>{item.company}</span>
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
