'use client';

import React from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Efek scroll global. Taruh SEKALI di page.tsx (di dalam <main>, bebas posisinya).
 * - Progress bar di atas layar
 * - Judul section terbuka dari bawah (clip-path)
 * - Label section menyelinap dari kiri
 * - Gambar dengan atribut data-parallax bergeser pelan saat scroll
 */
export const ScrollEffects: React.FC = () => {
  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.to('.scroll-progress', {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: { start: 0, end: 'max', scrub: 0.2 }
      });

      gsap.utils.toArray<HTMLElement>('section.section-pad').forEach((sec) => {
        const title = sec.querySelector('.section-title');
        const label = sec.querySelector('.section-label');

        if (title) {
          gsap.fromTo(
            title,
            { clipPath: 'inset(0 -5% 100% -5%)', y: 40 },
            {
              clipPath: 'inset(0 -5% 0% -5%)',
              y: 0,
              duration: 1.1,
              ease: 'power4.out',
              scrollTrigger: { trigger: title, start: 'top 88%', once: true }
            }
          );
        }
        if (label) {
          gsap.fromTo(
            label,
            { x: -24, opacity: 0 },
            {
              x: 0,
              opacity: 1,
              duration: 0.8,
              ease: 'power3.out',
              scrollTrigger: { trigger: label, start: 'top 90%', once: true }
            }
          );
        }
      });

      gsap.utils.toArray<HTMLElement>('img[data-parallax]').forEach((img) => {
        gsap.fromTo(
          img,
          { yPercent: -6, scale: 1.15 },
          {
            yPercent: 6,
            ease: 'none',
            scrollTrigger: { trigger: img, start: 'top bottom', end: 'bottom top', scrub: true }
          }
        );
      });
    });

    // Konten dari admin dimuat async → hitung ulang posisi trigger
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    const timer = window.setTimeout(refresh, 1500);
    return () => {
      window.removeEventListener('load', refresh);
      window.clearTimeout(timer);
      mm.revert();
    };
  }, []);

  return <div className="scroll-progress" aria-hidden="true" />;
};
