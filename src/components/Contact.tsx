'use client';

import React, { useRef, useState, useEffect } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import {
  Sparkles,
  Mail,
  MapPin,
  Send,
  CheckCircle2,
  AlertCircle,
  ArrowUpRight,
  Clock,
  MessageSquare,
  Copy,
  Check,
  Zap
} from 'lucide-react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface ProfileContact {
  email?: string;
  linkedin?: string;
  github?: string;
  locationEn?: string;
  locationId?: string;
  whatsapp?: string;
}

export const Contact: React.FC = () => {
  const { lang, t } = useLanguage();
  const contactRef = useRef<HTMLElement>(null);

  const [profile, setProfile] = useState<ProfileContact | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    category: 'JOB_OFFER',
    subject: '',
    message: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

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
      const root = contactRef.current;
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
        '.contact-watermark',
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
      const contactTl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: 'top 75%',
          toggleActions: 'play none none reverse'
        }
      });

      contactTl
        .fromTo(
          '.contact-header-block',
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.75, ease: 'power3.out' },
          0
        )
        .fromTo(
          '.contact-hub-card',
          { y: 45, opacity: 0, scale: 0.96 },
          { y: 0, opacity: 1, scale: 1, duration: 0.8, ease: 'power3.out' },
          0.15
        )
        .fromTo(
          '.contact-form-card',
          { y: 45, opacity: 0, scale: 0.96 },
          { y: 0, opacity: 1, scale: 1, duration: 0.8, ease: 'power3.out' },
          0.25
        )
        .fromTo(
          '.contact-channel-pill',
          { y: 15, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.45, stagger: 0.08, ease: 'power2.out' },
          0.45
        );

      ScrollTrigger.refresh();
    },
    { scope: contactRef }
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitStatus('idle');
    setErrorMessage('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await res.json();

      if (res.ok && data.success) {
        setSubmitStatus('success');
        setFormData({
          name: '',
          email: '',
          category: 'JOB_OFFER',
          subject: '',
          message: ''
        });
      } else {
        setSubmitStatus('error');
        setErrorMessage(data.error || (lang === 'en' ? 'Failed to send message.' : 'Gagal mengirim pesan.'));
      }
    } catch {
      setSubmitStatus('error');
      setErrorMessage(
        lang === 'en'
          ? 'Connection error. Please try again.'
          : 'Terjadi gangguan koneksi. Silakan coba lagi.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const emailContact = profile?.email || 'leticiaarinbi@gmail.com';
  const linkedinContact = profile?.linkedin || 'https://www.linkedin.com/in/leticiaarinbi/';
  const githubContact = profile?.github || 'https://github.com/leticiaarinbi';
  const locationText = profile
    ? (lang === 'en' ? profile.locationEn : profile.locationId) || t.contact_val_location
    : t.contact_val_location;

  const handleCopyEmail = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText(emailContact);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2400);
  };

  return (
    <section id="contact" ref={contactRef} className="contact-section" aria-label="Contact section">
      {/* ── Background Animasi Hidup (Pulsing Orbs + Dots Drift + Parallax Watermark) ── */}
      <div className="contact-bg" aria-hidden="true">
        <div className="contact-bg-dots" />
        <div className="contact-blob contact-blob--1" />
        <div className="contact-blob contact-blob--2" />
        <div className="contact-watermark">GET IN TOUCH</div>
      </div>

      <div className="container contact-container">
        {/* ── Header Editorial & Status Ketersediaan ── */}
        <div className="contact-header-block">
          <div className="contact-header-left">
            <p className="section-label contact-label">
              <Sparkles size={13} className="contact-label-icon" />
              <span>{t.contact_label}</span>
            </p>

            <h2
              className="contact-heading"
              dangerouslySetInnerHTML={{ __html: t.contact_heading }}
            />
          </div>

          <div className="contact-header-right">
            <p className="contact-desc">{t.contact_desc}</p>

            {/* Live Availability Badge */}
            <div className="contact-availability-badge">
              <span className="contact-availability-pulse">
                <span className="contact-pulse-dot" />
                <span className="contact-pulse-ring" />
              </span>
              <span className="contact-availability-text">
                {lang === 'en'
                  ? 'Available for Full-time & Internship (2026)'
                  : 'Terbuka untuk Peluang Kerja & Magang (2026)'}
              </span>
            </div>
          </div>
        </div>

        {/* ── 2-Column Bento Layout (Left Hub + Right Form) ── */}
        <div className="contact-bento-layout">
          {/* Sisi Kiri: Direct Communication Hub */}
          <div className="contact-hub-card">
            <div className="contact-hub-glow" aria-hidden="true" />

            <div className="contact-hub-header">
              <div className="contact-hub-icon-wrap" aria-hidden="true">
                <MessageSquare size={22} className="contact-hub-icon" />
              </div>
              <div>
                <h3 className="contact-hub-title">
                  {lang === 'en' ? 'Direct Communication' : 'Kanal Komunikasi Langsung'}
                </h3>
                <p className="contact-hub-subtitle">
                  {lang === 'en'
                    ? 'Connect through your preferred professional channel.'
                    : 'Terhubung melalui platform profesional pilihan Anda.'}
                </p>
              </div>
            </div>

            {/* Interactive Channels List */}
            <div className="contact-channels-list">
              {/* Email Card with 1-Click Copy */}
              <div className="contact-channel-pill contact-channel-pill--email">
                <a
                  href={`mailto:${emailContact}`}
                  className="contact-channel-main"
                  aria-label="Send email to Leticia Arinbi"
                >
                  <div className="contact-channel-icon">
                    <Mail size={18} />
                  </div>
                  <div className="contact-channel-info">
                    <span className="contact-channel-label">{t.contact_lbl_email}</span>
                    <span className="contact-channel-val">{emailContact}</span>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="contact-copy-btn"
                  title={lang === 'en' ? 'Copy email' : 'Salin email'}
                  aria-label="Copy email address"
                >
                  {copiedEmail ? <Check size={14} color="#34D399" /> : <Copy size={14} />}
                </button>
              </div>

              {/* LinkedIn */}
              <a
                href={linkedinContact}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-channel-pill"
                aria-label="LinkedIn profile of Leticia Arinbi"
              >
                <div className="contact-channel-main">
                  <div className="contact-channel-icon">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                      <rect width="4" height="12" x="2" y="9" />
                      <circle cx="4" cy="4" r="2" />
                    </svg>
                  </div>
                  <div className="contact-channel-info">
                    <span className="contact-channel-label">{t.contact_lbl_linkedin}</span>
                    <span className="contact-channel-val">linkedin.com/in/leticiaarinbi</span>
                  </div>
                </div>
                <div className="contact-channel-arrow" aria-hidden="true">
                  <ArrowUpRight size={16} />
                </div>
              </a>

              {/* GitHub */}
              <a
                href={githubContact}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-channel-pill"
                aria-label="GitHub profile of Leticia Arinbi"
              >
                <div className="contact-channel-main">
                  <div className="contact-channel-icon">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                      <path d="M9 18c-4.51 2-5-2-7-2" />
                    </svg>
                  </div>
                  <div className="contact-channel-info">
                    <span className="contact-channel-label">{t.contact_lbl_github}</span>
                    <span className="contact-channel-val">github.com/leticiaarinbi</span>
                  </div>
                </div>
                <div className="contact-channel-arrow" aria-hidden="true">
                  <ArrowUpRight size={16} />
                </div>
              </a>

              {/* Location Card */}
              <div className="contact-channel-pill contact-channel-pill--static" aria-label="Location of Leticia Arinbi">
                <div className="contact-channel-main">
                  <div className="contact-channel-icon">
                    <MapPin size={18} />
                  </div>
                  <div className="contact-channel-info">
                    <span className="contact-channel-label">{t.contact_lbl_location}</span>
                    <span className="contact-channel-val">{locationText}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Commitment / Response Time Note */}
            <div className="contact-hub-footer">
              <div className="contact-hub-promise">
                <Clock size={14} className="contact-promise-icon" />
                <span>
                  {lang === 'en'
                    ? 'Typical response time: Within 24 business hours'
                    : 'Estimasi balasan: Dalam 24 jam hari kerja'}
                </span>
              </div>
            </div>
          </div>

          {/* Sisi Kanan: Modern Frosted Form Card */}
          <div className="contact-form-card">
            <div className="contact-form-header">
              <h3 className="contact-form-title">
                {lang === 'en' ? 'Send a Direct Message' : 'Kirim Pesan Langsung'}
              </h3>
              <p className="contact-form-subtitle">
                {lang === 'en'
                  ? 'Fill out the form below and it will be sent straight to my personal inbox.'
                  : 'Isi formulir singkat di bawah ini dan pesan akan langsung masuk ke inbox saya.'}
              </p>
            </div>

            {submitStatus === 'success' ? (
              <div className="contact-status-card contact-status-card--success">
                <div className="contact-status-icon-wrap" aria-hidden="true">
                  <CheckCircle2 size={36} color="#34D399" />
                </div>
                <h4 className="contact-status-title">
                  {lang === 'en' ? 'Message Sent Successfully!' : 'Pesan Berhasil Terkirim!'}
                </h4>
                <p className="contact-status-desc">
                  {lang === 'en'
                    ? 'Thank you for reaching out! Leticia will review your note and reply to your email as soon as possible.'
                    : 'Terima kasih telah menghubungi! Leticia akan segera membaca dan membalas ke email Anda secepatnya.'}
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitStatus('idle')}
                  className="contact-status-reset-btn"
                >
                  {lang === 'en' ? 'Send Another Message' : 'Kirim Pesan Lainnya'}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form">
                {submitStatus === 'error' && (
                  <div className="contact-status-card contact-status-card--error" role="alert">
                    <AlertCircle size={18} />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <div className="contact-form-row">
                  <div className="contact-input-group">
                    <label className="contact-input-label">
                      {lang === 'en' ? 'Your Name *' : 'Nama Lengkap *'}
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder={lang === 'en' ? 'e.g. John Doe' : 'cth. Budi Pratama'}
                      className="contact-input-field"
                    />
                  </div>

                  <div className="contact-input-group">
                    <label className="contact-input-label">
                      {lang === 'en' ? 'Your Email *' : 'Alamat Email *'}
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder={lang === 'en' ? 'name@company.com' : 'nama@email.com'}
                      className="contact-input-field"
                    />
                  </div>
                </div>

                <div className="contact-input-group">
                  <label className="contact-input-label">
                    {lang === 'en' ? 'Inquiring About / Category' : 'Kategori Keperluan'}
                  </label>
                  <div className="contact-select-wrap">
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="contact-select-field"
                    >
                      <option value="JOB_OFFER">
                        {lang === 'en'
                          ? '💼 Job Opportunity / Full-time / Internship'
                          : '💼 Peluang Kerja / Full-time / Magang'}
                      </option>
                      <option value="FREELANCE">
                        {lang === 'en'
                          ? '🚀 Freelance Project / Design / Web'
                          : '🚀 Proyek Freelance / Desain / Web'}
                      </option>
                      <option value="COLLABORATION">
                        {lang === 'en'
                          ? '🤝 Collaboration / Mentorship'
                          : '🤝 Kolaborasi / Kemitraan'}
                      </option>
                      <option value="GENERAL">
                        {lang === 'en'
                          ? '💬 General Inquiry / Say Hello'
                          : '💬 Pertanyaan Umum / Sapaan'}
                      </option>
                    </select>
                  </div>
                </div>

                <div className="contact-input-group">
                  <label className="contact-input-label">
                    {lang === 'en' ? 'Message *' : 'Isi Pesan *'}
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder={
                      lang === 'en'
                        ? 'Tell me about your project, timeline, or position details...'
                        : 'Ceritakan detail proyek, posisi kerja, atau apa yang ingin Anda diskusikan...'
                    }
                    className="contact-textarea-field"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="contact-submit-btn"
                >
                  <Send size={16} className={`contact-submit-icon ${submitting ? 'contact-submit-icon--sending' : ''}`} />
                  <span>
                    {submitting
                      ? lang === 'en'
                        ? 'Sending Message...'
                        : 'Mengirim Pesan...'
                      : lang === 'en'
                      ? 'Send Message'
                      : 'Kirim Pesan'}
                  </span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
