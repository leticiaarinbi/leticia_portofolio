'use client';

import React, { useRef, useState, useEffect } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowRight, MapPin } from 'lucide-react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface ProfileData {
  name: string;
  labelYear: string;
  headlineEn: string;
  headlineId: string;
  rolesEn: string;
  rolesId: string;
  bioEn: string;
  bioId: string;
  locationEn: string;
  locationId: string;
  avatar: string;
  availableForWork: boolean;
  availabilityEn: string;
  availabilityId: string;
  resumeUrl?: string;
}

const DEFAULT_HERO_PROFILE: ProfileData = {
  name: 'Leticia Arinbi',
  labelYear: 'PORTFOLIO · 2026',
  headlineEn: 'Turning Ideas Into Meaningful Digital Experiences.',
  headlineId: 'Mengubah Ide Menjadi Pengalaman Digital yang Bermakna.',
  rolesEn: 'Information Management Student,Product Owner,Data Analyst,UI/UX Designer',
  rolesId: 'Mahasiswa Manajemen Informatika,Product Owner,Analis Data,UI/UX Designer',
  bioEn:
    'I am passionate about understanding people, exploring ideas, and transforming complex needs into thoughtful digital experiences.',
  bioId:
    'Saya bersemangat dalam memahami kebutuhan pengguna, mengeksplorasi ide, dan mengubah kebutuhan yang kompleks menjadi pengalaman digital yang bermakna.',
  locationEn: 'Padang, West Sumatra, Indonesia',
  locationId: 'Padang, Sumatera Barat, Indonesia',
  avatar: '/assets/images/profile.png',
  availableForWork: true,
  availabilityEn: 'Available for Internship & Full-time',
  availabilityId: 'Terbuka untuk Magang & Kerja Full-time'
};

export const Hero: React.FC = () => {
  const { t, lang } = useLanguage();
  const heroRef = useRef<HTMLElement>(null);
  const [profile, setProfile] = useState<ProfileData>(DEFAULT_HERO_PROFILE);

  useEffect(() => {
    fetch('/api/profile')
      .then((res) => res.json())
      .then((data) => {
        if (data && data.profile) setProfile(data.profile);
      })
      .catch(() => {});
  }, []);

  // ── Data dari admin (dengan fallback) ──
  const displayName = profile?.name || 'Leticia Arinbi';
  const nameParts = displayName.split(' ');
  const firstName = nameParts[0] || 'Leticia';
  const lastName = nameParts.slice(1).join(' ') || 'Arinbi';

  const eyebrow = profile?.labelYear || t.hero_eyebrow;
  const headline = profile ? (lang === 'en' ? profile.headlineEn : profile.headlineId) : t.hero_headline;
  const rawRoles = profile ? (lang === 'en' ? profile.rolesEn : profile.rolesId) : '';
  const roles: string[] = rawRoles
    ? rawRoles.split(',').map((r) => r.trim()).filter(Boolean)
    : (t.hero_roles as string[]);
  const bio = profile ? (lang === 'en' ? profile.bioEn : profile.bioId) : t.hero_desc;
  const location = profile ? (lang === 'en' ? profile.locationEn : profile.locationId) : t.hero_location;
  const avatarUrl = profile?.avatar || '/assets/images/profile.png';
  const isAvailable = profile?.availableForWork ?? true;
  const availabilityText = lang === 'en' ? profile.availabilityEn : profile.availabilityId;

  // Foto PNG/WebP/AVIF = diasumsikan sudah transparan (cutout) → teks tembus di belakang tubuh.
  // Foto JPG = ditampilkan dalam bingkai arch agar tetap rapi.
  const isCutout = /\.(png|webp|avif)(\?.*)?$/i.test(avatarUrl);

  const [activeRoleIdx, setActiveRoleIdx] = useState(0);

  useEffect(() => {
    if (roles.length <= 1) return;
    const interval = setInterval(() => {
      setActiveRoleIdx((prev) => (prev + 1) % roles.length);
    }, 3200);
    return () => clearInterval(interval);
  }, [roles.length]);

  const rolesKey = roles.join('|');
  const marqueeText = (roles.length ? roles : [displayName]).join('   ✦   ') + '   ✦   ';

  useGSAP(
    () => {
      const root = heroRef.current;
      if (!root) return;
      const q = (s: string) => root.querySelector(s) as HTMLElement | null;

      // ── 1. ENTRANCE ──
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
      tl.fromTo('.hero-blob', { opacity: 0 }, { opacity: 1, duration: 2.2, stagger: 0.25, ease: 'power2.out' }, 0)
        .fromTo('.hero-bgtext', { opacity: 0 }, { opacity: 1, duration: 1.8 }, 0.2)
        .fromTo('.hero-meta-top > *', { y: -20, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.12, duration: 0.8 }, 0.4)
        .fromTo(
          '.hero-line-inner',
          { yPercent: 115, rotate: 3 },
          { yPercent: 0, rotate: 0, duration: 1.3, stagger: 0.14 },
          0.3
        )
        .fromTo(
          '.hero-photo',
          { yPercent: 14, opacity: 0, scale: 0.94 },
          { yPercent: 0, opacity: 1, scale: 1, duration: 1.6, ease: 'power3.out' },
          0.7
        )
        .fromTo(
          '.hero-script',
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 1.0, ease: 'power2.out', clearProps: 'clipPath' },
          1.5
        )
        .fromTo('.hero-bottom-inner > *', { y: 30, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.15, duration: 0.9 }, 1.1);

      // ── 2. SCROLL: transisi Hero ke About (Hero tetap full width tanpa mengecil, animasi ringan & mulus) ──
      const st = gsap.timeline({
        scrollTrigger: { trigger: root, start: 'top top', end: 'bottom top', scrub: 0.4 }
      });
      st.to('.hero-photo-scroll', { yPercent: -8, ease: 'none' }, 0)
        .to('.hero-bottom', { y: -40, opacity: 0, ease: 'none' }, 0)
        .to('.hero-script', { y: -60, opacity: 0, ease: 'none' }, 0);

      // ── 3. MOUSE PARALLAX (hanya perangkat dengan mouse) ──
      const cleanups: Array<() => void> = [];
      if (typeof window !== 'undefined' && window.matchMedia('(hover: hover)').matches) {
        const photo = q('.hero-photo-inner');
        const name = q('.hero-name-wrap');
        const script = q('.hero-script');
        const bg = q('.hero-bgtext');
        if (photo && name && script && bg) {
          const opt = { duration: 0.9, ease: 'power3.out' };
          const px = gsap.quickTo(photo, 'x', opt);
          const nx = gsap.quickTo(name, 'x', opt);
          const sx = gsap.quickTo(script, 'x', opt);
          const bx = gsap.quickTo(bg, 'x', opt);
          const onMove = (e: MouseEvent) => {
            const k = e.clientX / window.innerWidth - 0.5;
            px(k * -28);
            nx(k * 22);
            sx(k * 46);
            bx(k * -14);
          };
          window.addEventListener('mousemove', onMove);
          cleanups.push(() => window.removeEventListener('mousemove', onMove));
        }
      }
      return () => cleanups.forEach((fn) => fn());
    },
    { scope: heroRef, dependencies: [rolesKey], revertOnUpdate: true }
  );

  const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 72;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" ref={heroRef} aria-label="Hero section">
      {/* ── Background beranimasi ── */}
      <div className="hero-bg" aria-hidden="true">
        <span className="hero-blob hero-blob--a" />
        <span className="hero-blob hero-blob--b" />
        <span className="hero-blob hero-blob--c" />
        <div className="hero-bgtext">
          {[0, 1].map((row) => (
            <div key={row} className={`hero-bgrow ${row === 1 ? 'hero-bgrow--rev' : ''}`}>
              <span>{marqueeText.repeat(2)}</span>
              <span>{marqueeText.repeat(2)}</span>
            </div>
          ))}
        </div>
        <div className="hero-grain" />
      </div>

      {/* ── Eyebrow + status ── */}
      <div className="hero-meta-top">
        <p className="hero-eyebrow">{eyebrow}</p>
        {isAvailable && (
          <span className="hero-badge">
            <span className="hero-badge-dot" />
            {availabilityText}
          </span>
        )}
      </div>

      {/* ── Panggung utama: nama raksasa, foto di tengah, tulisan tangan ── */}
      <div className="hero-stage">
        <h1 className="hero-name-wrap" aria-label={displayName}>
          <span className="hero-line hero-line--a" aria-hidden="true">
            <span className="hero-line-inner">{firstName}</span>
          </span>
          <span className="hero-line hero-line--b" aria-hidden="true">
            <span className="hero-line-inner">{lastName}</span>
          </span>
        </h1>

        <div className={`hero-photo ${isCutout ? 'hero-photo--cutout' : 'hero-photo--arch'}`}>
          <div className="hero-photo-scroll">
            <div className="hero-photo-inner">
              <img src={avatarUrl} alt={`${displayName} — Profile Photo`} />
            </div>
          </div>
        </div>

        <div className="hero-script" aria-hidden="true">
          {roles.length > 0 && (
            <span
              key={`${roles[activeRoleIdx % roles.length]}-${activeRoleIdx}`}
              className="hero-script-item hero-script-animate"
            >
              {roles[activeRoleIdx % roles.length]}
            </span>
          )}
        </div>
      </div>

      {/* ── Bawah: headline + bio (kiri), lokasi + CTA (kanan) ── */}
      <div className="hero-bottom">
        <div className="container">
          <div className="hero-bottom-inner">
            <div className="hero-bottom-left">
              <p className="hero-headline">{headline}</p>
              <p className="hero-desc">{bio}</p>
            </div>

            <div className="hero-bottom-right">
              <p className="hero-location">
                <MapPin size={14} aria-hidden="true" />
                <span>{location}</span>
              </p>

              <div className="hero-cta">
                <a href="#projects" className="btn-primary" onClick={(e) => scrollTo(e, 'projects')}>
                  <span>{t.hero_btn_primary}</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
                <a href="#contact" className="btn-outline" onClick={(e) => scrollTo(e, 'contact')}>
                  <span>{t.hero_btn_secondary}</span>
                </a>
                {profile?.resumeUrl && (
                  <a
                    href={profile.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline"
                    aria-label="Download Resume / CV"
                    onClick={() => {
                      fetch('/api/analytics/track', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                          type: 'cv_download',
                          path: '/#hero',
                          target: profile?.resumeUrl || 'CV-Leticia-Arinbi.pdf'
                        })
                      }).catch(() => {});
                    }}
                  >
                    <span>{lang === 'en' ? 'Download CV' : 'Unduh CV'}</span>
                  </a>
                )}
              </div>

              <div className="scroll-indicator" aria-hidden="true">
                <span>({t.scroll_text})</span>
                <div className="scroll-indicator-line" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
