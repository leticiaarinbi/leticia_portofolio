'use client';

import React, { useRef, useState, useEffect } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface ProjectRecord {
  id: string;
  code: string;
  titleEn: string;
  titleId: string;
  descEn: string;
  descId: string;
  roleEn: string;
  roleId: string;
  year: string;
  image: string;
  altEn?: string;
  altId?: string;
  order: number;
}

export const Projects: React.FC = () => {
  const { t, lang } = useLanguage();
  const projectsRef = useRef<HTMLElement>(null);
  const [dbProjects, setDbProjects] = useState<ProjectRecord[]>([]);

  useEffect(() => {
    fetch('/api/projects')
      .then((res) => res.json())
      .then((data) => {
        if (data && Array.isArray(data.projects) && data.projects.length > 0) {
          setDbProjects(data.projects);
        }
      })
      .catch(() => { });
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const items = gsap.utils.toArray<HTMLElement>('.project-item');

        items.forEach((item, i) => {
          const imgWrap = item.querySelector('.project-img-wrap');
          const img = item.querySelector('.project-img-wrap img');
          const info = item.querySelectorAll('.project-info > *');
          const card = item.querySelector('.project-card');

          // Gambar terbuka dari bawah (clip-path)
          gsap.fromTo(
            imgWrap,
            { clipPath: 'inset(100% 0% 0% 0% round 16px)' },
            {
              clipPath: 'inset(0% 0% 0% 0% round 16px)',
              duration: 1.3,
              ease: 'power4.out',
              scrollTrigger: { trigger: item, start: 'top 80%', once: true }
            }
          );

          // Teks masuk berurutan
          gsap.fromTo(
            info,
            { y: 40, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.9,
              stagger: 0.08,
              ease: 'power3.out',
              scrollTrigger: { trigger: item, start: 'top 80%', once: true }
            }
          );

          // Gambar bergeser pelan saat scroll (parallax)
          gsap.fromTo(
            img,
            { yPercent: -8, scale: 1.2 },
            {
              yPercent: 8,
              ease: 'none',
              scrollTrigger: { trigger: item, start: 'top bottom', end: 'bottom top', scrub: true }
            }
          );

          // Kartu sebelumnya mengecil & meredup saat kartu berikutnya menumpuk di atasnya
          if (items[i + 1]) {
            gsap.to(card, {
              scale: 0.93,
              opacity: 0.55,
              ease: 'none',
              scrollTrigger: { trigger: items[i + 1], start: 'top 85%', end: 'top 15%', scrub: true }
            });
          }
        });

        ScrollTrigger.refresh();
      });
    },
    { scope: projectsRef, dependencies: [dbProjects], revertOnUpdate: true }
  );

  const displayProjects =
    dbProjects.length > 0
      ? dbProjects.map((p) => ({
        code: p.code,
        title: lang === 'en' ? p.titleEn : p.titleId,
        desc: lang === 'en' ? p.descEn : p.descId,
        role: lang === 'en' ? p.roleEn : p.roleId,
        year: p.year,
        image: p.image,
        alt: lang === 'en' ? p.altEn || p.titleEn : p.altId || p.titleId
      }))
      : t.projects;

  return (
    <section id="projects" ref={projectsRef} className="section-pad" aria-label="Projects section">
      <div className="container">
        <div className="projects-header">
          <p className="section-label">{t.proj_label}</p>
          <h2 className="section-title" dangerouslySetInnerHTML={{ __html: t.proj_title }} />
        </div>

        {displayProjects.map((proj, idx) => (
          <article
            key={idx}
            className="project-item"
            aria-label={proj.title}
            style={{ top: `calc(var(--nav-h) + ${idx * 14}px)` }}
            onClick={() => {
              fetch('/api/analytics/track', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  type: 'project_click',
                  path: '/#projects',
                  target: proj.code || proj.title
                })
              }).catch(() => { });
            }}
          >
            <div className="project-card">
              <div className="project-info">
                <p className="project-code">{proj.code}</p>
                <h3 className="project-title">{proj.title}</h3>
                <p className="project-desc">{proj.desc}</p>
                <div className="project-meta">
                  <div className="project-meta-row">
                    <span className="project-meta-key">{t.proj_role_label}</span>
                    <span className="project-meta-val">{proj.role}</span>
                  </div>
                  <div className="project-meta-row">
                    <span className="project-meta-key">{t.proj_year_label}</span>
                    <span className="project-meta-val">{proj.year}</span>
                  </div>
                </div>
              </div>
              <div className="project-visual">
                <div className="project-img-wrap">
                  <img src={proj.image} alt={proj.alt} />
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
