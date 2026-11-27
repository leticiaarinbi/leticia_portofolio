'use client';

import React, { useRef, useState, useEffect } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import {
  ArrowUp,
  ArrowUpRight,
  Sparkles,
  MapPin,
  Lock,
  Heart,
  Mail,
  Clock
} from 'lucide-react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export const Footer: React.FC = () => {
  const { t, lang } = useLanguage();
  const footerRef = useRef<HTMLElement>(null);
  const [padangTime, setPadangTime] = useState('');

  // Clock in Padang (WIB / UTC+7)
  useEffect(() => {
    const updateTime = () => {
      try {
        const now = new Date();
        const timeStr = now.toLocaleTimeString('en-US', {
          timeZone: 'Asia/Jakarta',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true
        });
        setPadangTime(timeStr);
      } catch {
        setPadangTime('WIB / UTC+7');
      }
    };
    updateTime();
    const interval = setInterval(updateTime, 1000 * 30);
    return () => clearInterval(interval);
  }, []);

  useGSAP(
    () => {
      const root = footerRef.current;
      if (!root) return;

      // 1. Parallax Watermark Scrub saat Footer muncul
      gsap.fromTo(
        '.footer-watermark',
        { xPercent: -12, opacity: 0.15 },
        {
          xPercent: 12,
          opacity: 0.85,
          ease: 'none',
          scrollTrigger: {
            trigger: root,
            start: 'top bottom',
            end: 'bottom bottom',
            scrub: 1.2
          }
        }
      );

      // 2. Staggered Entrance Animation
      const footerTl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: 'top 85%',
          toggleActions: 'play none none reverse'
        }
      });

      footerTl
        .fromTo(
          '.footer-brand-tier',
          { y: 35, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.75, ease: 'power3.out' },
          0
        )
        .fromTo(
          '.footer-person-name',
          { y: 15, opacity: 0, letterSpacing: '0.06em' },
          { y: 0, opacity: 1, letterSpacing: '0.01em', duration: 0.8, ease: 'power3.out' },
          0.1
        )
        .fromTo(
          '.footer-nav-link',
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, stagger: 0.05, ease: 'power2.out' },
          0.15
        )
        .fromTo(
          '.footer-marquee-ribbon',
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.75, ease: 'power3.out' },
          0.25
        )
        .fromTo(
          '.footer-social-pill',
          { scale: 0.9, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.5, stagger: 0.06, ease: 'back.out(1.4)' },
          0.25
        )
        .fromTo(
          '.footer-bottom-bar',
          { opacity: 0, y: 15 },
          { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
          0.4
        );

      ScrollTrigger.refresh();
    },
    { scope: footerRef }
  );

  const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      const navH = 72;
      const top = el.getBoundingClientRect().top + window.scrollY - navH;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  const navLinks = [
    { id: 'hero', label: t.nav_home },
    { id: 'about', label: t.nav_about },
    { id: 'experience', label: t.nav_experience },
    { id: 'projects', label: t.nav_projects },
    { id: 'skills', label: t.nav_skills },
    { id: 'testimonials', label: t.nav_testimonials },
    { id: 'contact', label: t.nav_contact }
  ];

  return (
    <footer id="footer" ref={footerRef} className="footer-section" aria-label="Site footer">
      {/* ── Background Ambient Glow & Signature Watermark ── */}
      <div className="footer-bg" aria-hidden="true">
        <div className="footer-bg-dots" />
        <div className="footer-blob" />
        <div className="footer-watermark">LETICIA ARINBI</div>
      </div>

      <div className="container footer-container">
        {/* ── Tier 1: Brand & Social Hub ── */}
        <div className="footer-brand-tier">
          <div className="footer-brand-left">
            <a
              href="#hero"
              className="footer-logo-wrap"
              aria-label="Back to top"
              onClick={(e) => scrollTo(e, 'hero')}
            >
              <span className="footer-monogram">LA</span>
              <span className="footer-monogram-glow" aria-hidden="true" />
            </a>

            <div className="footer-bio-meta">
              <h2 className="footer-person-name">Leticia Arinbi</h2>
              <p className="footer-role-line">
                Information Management Student · UI/UX Design & Product Strategy
              </p>
              <div className="footer-location-pill">
                <span className="footer-live-dot" aria-hidden="true" />
                <span className="footer-location-text">
                  Padang, West Sumatra {padangTime && `· ${padangTime}`}
                </span>
              </div>
            </div>
          </div>

          <div className="footer-brand-right">
            <div className="footer-social-strip">
              <a
                href="mailto:leticiaarinbi@gmail.com"
                className="footer-social-pill"
                aria-label="Email Leticia Arinbi"
              >
                <Mail size={15} />
                <span>Email</span>
                <ArrowUpRight size={13} className="footer-pill-arrow" />
              </a>

              <a
                href="https://www.linkedin.com/in/leticiaarinbi/"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-pill"
                aria-label="LinkedIn"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect width="4" height="12" x="2" y="9" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
                <span>LinkedIn</span>
                <ArrowUpRight size={13} className="footer-pill-arrow" />
              </a>

              <a
                href="https://github.com/leticiaarinbi"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-pill"
                aria-label="GitHub"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                  <path d="M9 18c-4.51 2-5-2-7-2" />
                </svg>
                <span>GitHub</span>
                <ArrowUpRight size={13} className="footer-pill-arrow" />
              </a>

              <Link href="/cms" className="footer-social-pill footer-social-pill--cms" aria-label="CMS Admin">
                <Lock size={13} />
                <span>CMS Admin</span>
              </Link>
            </div>
          </div>
        </div>

        {/* ── Tier 2: Sitemap Navigation & Back to Top ── */}
        <div className="footer-nav-tier">
          <nav className="footer-sitemap-nav" aria-label="Footer sitemap">
            {navLinks.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="footer-nav-link"
                onClick={(e) => scrollTo(e, item.id)}
              >
                <span className="footer-nav-link-dot" aria-hidden="true" />
                <span>{item.label}</span>
              </a>
            ))}
          </nav>

          <a
            href="#hero"
            className="footer-back-top-btn"
            aria-label="Scroll back to top"
            onClick={(e) => scrollTo(e, 'hero')}
          >
            <span>{lang === 'en' ? 'Back to top' : 'Kembali ke atas'}</span>
            <span className="footer-back-top-icon" aria-hidden="true">
              <ArrowUp size={15} />
            </span>
          </a>
        </div>

        {/* ── Infinite Marquee Ticker: LETICIA ARINBI ✦ ── */}
        <div className="footer-marquee-ribbon" aria-hidden="true">
          <div className="footer-marquee-track">
            <div className="footer-marquee-content">
              <span className="footer-marquee-name">LETICIA ARINBI</span>
              <span className="footer-marquee-sparkle">✦</span>
              <span className="footer-marquee-sub">PRODUCT OWNER</span>
              <span className="footer-marquee-sparkle">✦</span>
              <span className="footer-marquee-name">LETICIA ARINBI</span>
              <span className="footer-marquee-sparkle">✦</span>
              <span className="footer-marquee-sub">UI/UX DESIGNER</span>
              <span className="footer-marquee-sparkle">✦</span>
              <span className="footer-marquee-name">LETICIA ARINBI</span>
              <span className="footer-marquee-sparkle">✦</span>
              <span className="footer-marquee-sub">DATA ANALYST</span>
              <span className="footer-marquee-sparkle">✦</span>
            </div>
            <div className="footer-marquee-content" aria-hidden="true">
              <span className="footer-marquee-name">LETICIA ARINBI</span>
              <span className="footer-marquee-sparkle">✦</span>
              <span className="footer-marquee-sub">PRODUCT OWNER</span>
              <span className="footer-marquee-sparkle">✦</span>
              <span className="footer-marquee-name">LETICIA ARINBI</span>
              <span className="footer-marquee-sparkle">✦</span>
              <span className="footer-marquee-sub">UI/UX DESIGNER</span>
              <span className="footer-marquee-sparkle">✦</span>
              <span className="footer-marquee-name">LETICIA ARINBI</span>
              <span className="footer-marquee-sparkle">✦</span>
              <span className="footer-marquee-sub">DATA ANALYST</span>
              <span className="footer-marquee-sparkle">✦</span>
            </div>
          </div>
        </div>

        {/* ── Tier 3: Bottom Legal & Crafted Note ── */}
        <div className="footer-bottom-bar">
          <p className="footer-copy-text">{t.footer_copy}</p>

          <p className="footer-crafted-text">
            <span>{t.footer_tagline}</span>
            <span className="footer-crafted-divider" aria-hidden="true">·</span>
            <span>Built with Next.js, TypeScript & GSAP</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
