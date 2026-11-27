'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useLanguage } from '@/context/LanguageContext';

export const Navbar: React.FC = () => {
  const { lang, setLang, t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [avatar, setAvatar] = useState('/assets/images/profile.png');
  const lastY = useRef(0);

  // Avatar kecil di tombol kontak diambil dari pengaturan admin
  useEffect(() => {
    fetch('/api/profile')
      .then((res) => res.json())
      .then((data) => {
        if (data?.profile?.avatar) setAvatar(data.profile.avatar);
      })
      .catch(() => {});
  }, []);

  // Navbar menghilang saat scroll turun, muncul lagi saat scroll naik
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 20);
      setHidden(y > lastY.current && y > 240);
      lastY.current = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>('section[id]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const links = [
    { id: 'hero', label: t.nav_home },
    { id: 'about', label: t.nav_about },
    { id: 'experience', label: t.nav_experience },
    { id: 'projects', label: t.nav_projects },
    { id: 'skills', label: t.nav_skills },
    { id: 'testimonials', label: t.nav_testimonials },
    { id: 'contact', label: t.nav_contact }
  ];

  const closeMenu = () => {
    setMobileMenuOpen(false);
    document.body.style.overflow = '';
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>, targetId: string) => {
    e.preventDefault();
    closeMenu();
    const el = document.getElementById(targetId);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 72;
    window.scrollTo({ top, behavior: 'smooth' });
  };

  const toggleMobileMenu = () => {
    const next = !mobileMenuOpen;
    setMobileMenuOpen(next);
    document.body.style.overflow = next ? 'hidden' : '';
  };

  const navClass = [isScrolled ? 'scrolled' : '', hidden && !mobileMenuOpen ? 'nav-hidden' : '']
    .filter(Boolean)
    .join(' ');

  return (
    <>
      <nav id="navbar" className={navClass} role="navigation" aria-label="Main navigation">
        <div className="container">
          <div className="nav-inner">
            <a
              href="#hero"
              className="nav-logo"
              aria-label="Leticia Arinbi — Home"
              onClick={(e) => handleNavClick(e, 'hero')}
            >
              LA
            </a>

            <ul className="nav-links" role="list">
              {links.map((l) => (
                <li key={l.id}>
                  <a
                    href={`#${l.id}`}
                    className={activeSection === l.id ? 'active' : ''}
                    onClick={(e) => handleNavClick(e, l.id)}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="nav-actions">
              <div className="lang-switcher" role="group" aria-label="Language switcher">
                <button
                  type="button"
                  className={`lang-btn ${lang === 'en' ? 'active' : ''}`}
                  onClick={() => setLang('en')}
                  aria-label="Switch to English"
                >
                  EN
                </button>
                <button
                  type="button"
                  className={`lang-btn ${lang === 'id' ? 'active' : ''}`}
                  onClick={() => setLang('id')}
                  aria-label="Ganti ke Bahasa Indonesia"
                >
                  ID
                </button>
              </div>

              <a href="#contact" className="nav-cta" onClick={(e) => handleNavClick(e, 'contact')}>
                <img src={avatar} alt="" className="nav-cta-avatar" />
                <span>{t.nav_contact}</span>
              </a>

              <button
                type="button"
                className={`nav-toggle ${mobileMenuOpen ? 'open' : ''}`}
                onClick={toggleMobileMenu}
                aria-label="Toggle menu"
                aria-expanded={mobileMenuOpen}
              >
                <span></span>
                <span></span>
                <span></span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <div className={`nav-mobile ${mobileMenuOpen ? 'open' : ''}`} role="dialog" aria-label="Mobile navigation">
        {links.map((l) => (
          <a key={l.id} href={`#${l.id}`} onClick={(e) => handleNavClick(e, l.id)}>
            {l.label}
          </a>
        ))}
        <div className="nav-mobile-footer">
          <div className="lang-switcher">
            <button
              type="button"
              className={`lang-btn ${lang === 'en' ? 'active' : ''}`}
              onClick={() => {
                setLang('en');
                closeMenu();
              }}
            >
              EN
            </button>
            <button
              type="button"
              className={`lang-btn ${lang === 'id' ? 'active' : ''}`}
              onClick={() => {
                setLang('id');
                closeMenu();
              }}
            >
              ID
            </button>
          </div>
        </div>
      </div>
    </>
  );
};
