'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import {
  FolderKanban,
  Upload,
  Cpu,
  GraduationCap,
  ExternalLink,
  Plus,
  Trash2,
  Edit2,
  CheckCircle,
  Copy,
  Layers,
  ArrowLeft,
  RefreshCw,
  LogOut,
  User,
  Image as ImageIcon,
  Award,
  ShieldCheck,
  Briefcase,
  UserCog,
  Save,
  Check,
  Sparkles,
  Languages,
  Inbox,
  Lock,
  Mail,
  Send,
  Eye,
  CheckSquare,
  Square,
  FileText,
  Share2,
  Phone,
  MessageSquare,
  Download,
  Quote,
  Star,
  Globe,
  Search,
  Users,
  TrendingUp,
  BarChart2,
  FileDown,
  Activity
} from 'lucide-react';

interface Project {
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
  demoUrl?: string;
  githubUrl?: string;
  figmaUrl?: string;
  order: number;
  published: boolean;
}

interface SkillItem {
  id: string;
  name: string;
  category: string;
  order: number;
}

interface CertificateItem {
  id: string;
  type: string;
  titleEn: string;
  titleId: string;
  subtitleEn?: string;
  subtitleId?: string;
  badgeTextEn?: string;
  badgeTextId?: string;
  periodEn?: string;
  periodId?: string;
  order: number;
  published: boolean;
}

interface ExperienceItem {
  id: string;
  periodEn: string;
  periodId: string;
  roleEn: string;
  roleId: string;
  org: string;
  descEn: string;
  descId: string;
  order: number;
  published: boolean;
}

interface MessageItem {
  id: string;
  name: string;
  email: string;
  category: string;
  subject?: string | null;
  message: string;
  read: boolean;
  createdAt: string;
}

interface TestimonialItem {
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

interface ProfileSettings {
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
  email?: string;
  phone?: string;
  linkedin?: string;
  github?: string;
  instagram?: string;
  whatsapp?: string;
  aboutQuoteEn?: string;
  aboutQuoteId?: string;
  aboutEduEn?: string;
  aboutEduId?: string;
  aboutProgEn?: string;
  aboutProgId?: string;
  aboutP1En?: string;
  aboutP1Id?: string;
  aboutP2En?: string;
  aboutP2Id?: string;
  aboutP3En?: string;
  aboutP3Id?: string;
}

export default function CMSDashboard() {
  const router = useRouter();
  const [currentUser, setCurrentUser] = useState<{ email: string; name: string } | null>(null);
  const [authChecking, setAuthChecking] = useState(true);
  const [activeTab, setActiveTab] = useState<'overview' | 'inbox' | 'projects' | 'experience' | 'skills' | 'certificates' | 'testimonials' | 'profile' | 'seo' | 'security'>('overview');
  const [projects, setProjects] = useState<Project[]>([]);
  const [experiences, setExperiences] = useState<ExperienceItem[]>([]);
  const [skills, setSkills] = useState<SkillItem[]>([]);
  const [certificates, setCertificates] = useState<CertificateItem[]>([]);
  const [educations, setEducations] = useState<CertificateItem[]>([]);
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>([]);
  const [messages, setMessages] = useState<MessageItem[]>([]);
  const [unreadCount, setUnreadCount] = useState<number>(0);
  const [inboxFilter, setInboxFilter] = useState<string>('ALL');
  const [selectedMessage, setSelectedMessage] = useState<MessageItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState<string | null>(null);

  // Form State for Testimonial
  const [showTestimonialModal, setShowTestimonialModal] = useState(false);
  const [editingTestimonial, setEditingTestimonial] = useState<TestimonialItem | null>(null);
  const [testimonialForm, setTestimonialForm] = useState({
    name: '',
    roleEn: '',
    roleId: '',
    company: '',
    avatar: '',
    contentEn: '',
    contentId: '',
    rating: 5,
    order: 1,
    published: true
  });

  // Form State for Project
  const [showProjectModal, setShowProjectModal] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [projectForm, setProjectForm] = useState({
    code: '',
    titleEn: '',
    titleId: '',
    descEn: '',
    descId: '',
    roleEn: '',
    roleId: '',
    year: '2026',
    image: '',
    demoUrl: '',
    githubUrl: '',
    figmaUrl: '',
    order: 0,
    published: true
  });

  // Form State for Experience
  const [showExpModal, setShowExpModal] = useState(false);
  const [editingExp, setEditingExp] = useState<ExperienceItem | null>(null);
  const [expForm, setExpForm] = useState({
    periodEn: '2026 — Present',
    periodId: '2026 — Sekarang',
    roleEn: '',
    roleId: '',
    org: '',
    descEn: '',
    descId: '',
    order: 1,
    published: true
  });

  // Form State for Education & Certificate
  const [showCertModal, setShowCertModal] = useState(false);
  const [editingCert, setEditingCert] = useState<CertificateItem | null>(null);
  const [certForm, setCertForm] = useState({
    type: 'EDUCATION' as 'EDUCATION' | 'CERTIFICATION',
    titleEn: '',
    titleId: '',
    subtitleEn: '',
    subtitleId: '',
    badgeTextEn: 'Certified',
    badgeTextId: 'Tersertifikasi',
    periodEn: '',
    periodId: '',
    order: 1,
    published: true
  });

  // Form State for Profile Settings
  const [savingProfile, setSavingProfile] = useState(false);
  const [profileForm, setProfileForm] = useState<ProfileSettings>({
    name: 'Leticia Arinbi',
    labelYear: 'PORTFOLIO · 2026',
    headlineEn: 'Turning Ideas Into Meaningful Digital Experiences.',
    headlineId: 'Mengubah Ide Menjadi Pengalaman Digital yang Bermakna.',
    rolesEn: 'Information Management Student,Product Owner,Data Analyst,UI/UX Designer',
    rolesId: 'Mahasiswa Manajemen Informatika,Product Owner,Analis Data,UI/UX Designer',
    bioEn: 'I am passionate about understanding people, exploring ideas, and transforming complex needs into thoughtful digital experiences.',
    bioId: 'Saya bersemangat dalam memahami kebutuhan pengguna, mengeksplorasi ide, dan mengubah kebutuhan yang kompleks menjadi pengalaman digital yang bermakna.',
    locationEn: 'Padang, West Sumatra, Indonesia',
    locationId: 'Padang, Sumatera Barat, Indonesia',
    avatar: '/assets/images/profile.jpeg',
    availableForWork: true,
    availabilityEn: 'Available for Internship & Full-time',
    availabilityId: 'Terbuka untuk Magang & Kerja Full-time',
    resumeUrl: '',
    email: 'leticiaarinbi@gmail.com',
    phone: '',
    linkedin: 'https://www.linkedin.com/in/leticiaarinbi/',
    github: 'https://github.com/leticiaarinbi',
    instagram: '',
    whatsapp: '',
    aboutQuoteEn: '"Bridging business needs, user insights, and technology."',
    aboutQuoteId: '"Menghubungkan kebutuhan bisnis, wawasan pengguna, dan teknologi."',
    aboutEduEn: 'Politeknik Negeri Padang',
    aboutEduId: 'Politeknik Negeri Padang',
    aboutProgEn: 'Information Management · Semester 5',
    aboutProgId: 'Manajemen Informatika · Semester 5',
    aboutP1En: 'I am an <span class="about-highlight">Information Management student</span> at Politeknik Negeri Padang with an interest in digital product development, business analysis, and user experience design.',
    aboutP1Id: 'Saya merupakan <span class="about-highlight">mahasiswa Program Studi Manajemen Informatika</span> di Politeknik Negeri Padang yang memiliki ketertarikan pada pengembangan produk digital, analisis bisnis, dan perancangan pengalaman pengguna.',
    aboutP2En: 'I enjoy understanding problems, exploring user needs, and transforming ideas into structured and <span class="about-highlight">meaningful digital solutions</span>.',
    aboutP2Id: 'Saya senang memahami suatu permasalahan, menggali kebutuhan pengguna, serta mengembangkan ide menjadi <span class="about-highlight">solusi digital yang terstruktur dan memiliki tujuan</span>.',
    aboutP3En: 'Through academic projects and collaborative experiences, I continue to develop my ability to connect business perspectives, user needs, and technology.',
    aboutP3Id: 'Melalui berbagai proyek akademik dan pengalaman kolaboratif, saya terus mengembangkan kemampuan untuk menghubungkan perspektif bisnis, kebutuhan pengguna, dan teknologi.'
  });

  // Security Form State
  const [securityForm, setSecurityForm] = useState({
    currentPassword: '',
    newEmail: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [savingSecurity, setSavingSecurity] = useState(false);

  // SEO Settings Form State (Pilar 1)
  const [seoForm, setSeoForm] = useState({
    metaTitleEn: 'Leticia Arinbi — Portfolio | Product Owner & UI/UX Designer',
    metaTitleId: 'Leticia Arinbi — Portofolio | Product Owner & Desainer UI/UX',
    metaDescEn: 'Explore the portfolio of Leticia Arinbi, an Information Management student, Product Owner, Data Analyst, and UI/UX Designer crafting thoughtful digital experiences.',
    metaDescId: 'Jelajahi portofolio Leticia Arinbi, mahasiswa Manajemen Informatika, Product Owner, Analis Data, dan Desainer UI/UX yang menciptakan pengalaman digital yang bermakna.',
    keywords: 'Leticia Arinbi, Product Owner, UI/UX Designer, Data Analyst, Information Management, Portfolio, Indonesia',
    ogImage: '/assets/images/profile.jpeg',
    canonicalUrl: 'https://leticiaarinbi.com',
    authorName: 'Leticia Arinbi',
    twitterHandle: '@leticiaarinbi'
  });
  const [savingSeo, setSavingSeo] = useState(false);
  const [simulatorPlatform, setSimulatorPlatform] = useState<'google' | 'linkedin' | 'twitter'>('google');
  const [simulatorLang, setSimulatorLang] = useState<'en' | 'id'>('en');

  // Analytics Metrics & Visitor Tracker State (Pilar 2)
  const [analyticsData, setAnalyticsData] = useState<{
    metrics: {
      totalPageviews: number;
      uniqueVisitors: number;
      totalCvDownloads: number;
      totalProjectClicks: number;
      totalInquiries: number;
      conversionRate: number;
    };
    dailyTrend: Array<{ date: string; label: string; pageviews: number; cvDownloads: number }>;
    topProjects: Array<{ target: string; clicks: number }>;
    recentEvents: Array<{ id: string; type: string; path: string; target: string | null; referrer: string | null; createdAt: string }>;
  }>({
    metrics: {
      totalPageviews: 0,
      uniqueVisitors: 0,
      totalCvDownloads: 0,
      totalProjectClicks: 0,
      totalInquiries: 0,
      conversionRate: 0
    },
    dailyTrend: [],
    topProjects: [],
    recentEvents: []
  });

  // Uploading state
  const [uploading, setUploading] = useState(false);

  // Auto-Translation state & helpers
  const [translatingField, setTranslatingField] = useState<string | null>(null);
  const [autoSyncTranslate, setAutoSyncTranslate] = useState(true);
  const debounceTimers = useRef<{ [key: string]: NodeJS.Timeout }>({});

  const translateText = async (text: string, from: 'en' | 'id', to: 'id' | 'en'): Promise<string> => {
    if (!text || !text.trim()) return '';
    try {
      const res = await fetch('/api/translate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: text.trim(), from, to })
      });
      const data = await res.json();
      return data.translatedText || '';
    } catch (err) {
      console.error('Translation error:', err);
      return '';
    }
  };

  const triggerDebouncedTranslate = (
    text: string,
    from: 'en' | 'id',
    to: 'id' | 'en',
    targetSetter: (v: string) => void,
    key: string
  ) => {
    if (!autoSyncTranslate) return;

    // Reset previous timer for this field
    if (debounceTimers.current[key]) {
      clearTimeout(debounceTimers.current[key]);
    }

    if (!text || !text.trim()) return;

    // Trigger after exactly 1 second (1000ms) of user inactivity
    debounceTimers.current[key] = setTimeout(async () => {
      setTranslatingField(key);
      try {
        const translated = await translateText(text, from, to);
        if (translated) {
          targetSetter(translated);
          showNotification(`Auto-translate (1 detik): ${from.toUpperCase()} → ${to.toUpperCase()} selesai! ✨`);
        }
      } finally {
        setTranslatingField(null);
      }
    }, 1000);
  };

  const handleAutoTranslate = async (
    sourceText: string,
    from: 'en' | 'id',
    to: 'id' | 'en',
    targetCurrentText: string,
    setTargetText: (val: string) => void,
    fieldKey: string,
    force = false
  ) => {
    if (!sourceText || !sourceText.trim()) return;
    // If not forced and autoSync is off and target already has content, do not overwrite
    if (!force && !autoSyncTranslate && targetCurrentText && targetCurrentText.trim() !== '') return;

    setTranslatingField(fieldKey);
    try {
      const translated = await translateText(sourceText, from, to);
      if (translated) {
        setTargetText(translated);
        showNotification(`Terjemahan otomatis (${from.toUpperCase()} → ${to.toUpperCase()}) berhasil! ✨`);
      }
    } finally {
      setTranslatingField(null);
    }
  };

  const renderTranslateBtn = (
    sourceText: string,
    from: 'en' | 'id',
    to: 'id' | 'en',
    targetSetter: (v: string) => void,
    key: string
  ) => (
    <button
      type="button"
      onClick={() => handleAutoTranslate(sourceText, from, to, '', targetSetter, key, true)}
      disabled={translatingField === key || !sourceText?.trim()}
      style={{
        background: 'none',
        border: 'none',
        color: sourceText?.trim() ? '#A88768' : '#C4B5A5',
        fontSize: '11px',
        cursor: sourceText?.trim() ? 'pointer' : 'default',
        display: 'inline-flex',
        alignItems: 'center',
        gap: '4px',
        padding: '2px 8px',
        borderRadius: '4px',
        fontWeight: 500,
        transition: 'all 0.2s',
        backgroundColor: sourceText?.trim() ? '#F7F3ED' : 'transparent'
      }}
      title={`Terjemahkan otomatis dari bahasa ${from === 'en' ? 'Inggris' : 'Indonesia'}`}
    >
      <Sparkles size={11} className={translatingField === key ? 'animate-spin' : ''} />
      <span>{translatingField === key ? 'Menerjemahkan...' : `✨ Terjemahkan dari ${from.toUpperCase()}`}</span>
    </button>
  );

  // Skill Form State
  const [newSkillName, setNewSkillName] = useState('');
  const [newSkillCategory, setNewSkillCategory] = useState('TECHNICAL');

  const showNotification = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  const fetchData = async () => {
    setLoading(true);
    try {
      const [resProj, resExp, resSkills, resEdu, resProfile, resContact, resTestimonials, resSeo, resAnalytics] = await Promise.all([
        fetch('/api/projects?all=true').then((r) => r.json()),
        fetch('/api/experience?all=true').then((r) => r.json()),
        fetch('/api/skills').then((r) => r.json()),
        fetch('/api/education?all=true').then((r) => r.json()),
        fetch('/api/profile').then((r) => r.json()),
        fetch('/api/contact').then((r) => r.json()).catch(() => ({ messages: [], unreadCount: 0 })),
        fetch('/api/testimonials?all=true').then((r) => r.json()).catch(() => ({ testimonials: [] })),
        fetch('/api/seo').then((r) => r.json()).catch(() => ({ seo: null })),
        fetch('/api/analytics').then((r) => r.json()).catch(() => ({ metrics: null }))
      ]);

      if (resProj.projects) setProjects(resProj.projects);
      if (resExp.experience) setExperiences(resExp.experience);
      if (resSkills.skills) setSkills(resSkills.skills);
      if (resEdu.education) {
        const certs = resEdu.education.filter((item: CertificateItem) => item.type === 'CERTIFICATION');
        const edus = resEdu.education.filter((item: CertificateItem) => item.type === 'EDUCATION');
        setCertificates(certs);
        setEducations(edus);
      }
      if (resTestimonials && resTestimonials.testimonials) {
        setTestimonials(resTestimonials.testimonials);
      }
      if (resContact && resContact.messages) {
        setMessages(resContact.messages);
        setUnreadCount(resContact.unreadCount ?? resContact.messages.filter((m: MessageItem) => !m.read).length);
      }
      if (resSeo && resSeo.seo) {
        setSeoForm({
          metaTitleEn: resSeo.seo.metaTitleEn || '',
          metaTitleId: resSeo.seo.metaTitleId || '',
          metaDescEn: resSeo.seo.metaDescEn || '',
          metaDescId: resSeo.seo.metaDescId || '',
          keywords: resSeo.seo.keywords || '',
          ogImage: resSeo.seo.ogImage || '/assets/images/profile.jpeg',
          canonicalUrl: resSeo.seo.canonicalUrl || 'https://leticiaarinbi.com',
          authorName: resSeo.seo.authorName || 'Leticia Arinbi',
          twitterHandle: resSeo.seo.twitterHandle || '@leticiaarinbi'
        });
      }
      if (resAnalytics && resAnalytics.metrics) {
        setAnalyticsData(resAnalytics);
      }
      if (resProfile.profile) {
        setProfileForm({
          name: resProfile.profile.name || '',
          labelYear: resProfile.profile.labelYear || '',
          headlineEn: resProfile.profile.headlineEn || '',
          headlineId: resProfile.profile.headlineId || '',
          rolesEn: resProfile.profile.rolesEn || '',
          rolesId: resProfile.profile.rolesId || '',
          bioEn: resProfile.profile.bioEn || '',
          bioId: resProfile.profile.bioId || '',
          locationEn: resProfile.profile.locationEn || '',
          locationId: resProfile.profile.locationId || '',
          avatar: resProfile.profile.avatar || '/assets/images/profile.jpeg',
          availableForWork: resProfile.profile.availableForWork ?? true,
          availabilityEn: resProfile.profile.availabilityEn || 'Available for Internship & Full-time',
          availabilityId: resProfile.profile.availabilityId || 'Terbuka untuk Magang & Kerja Full-time',
          resumeUrl: resProfile.profile.resumeUrl || '',
          email: resProfile.profile.email || 'leticiaarinbi@gmail.com',
          phone: resProfile.profile.phone || '',
          linkedin: resProfile.profile.linkedin || 'https://www.linkedin.com/in/leticiaarinbi/',
          github: resProfile.profile.github || 'https://github.com/leticiaarinbi',
          instagram: resProfile.profile.instagram || '',
          whatsapp: resProfile.profile.whatsapp || '',
          aboutQuoteEn: resProfile.profile.aboutQuoteEn || '"Bridging business needs, user insights, and technology."',
          aboutQuoteId: resProfile.profile.aboutQuoteId || '"Menghubungkan kebutuhan bisnis, wawasan pengguna, dan teknologi."',
          aboutEduEn: resProfile.profile.aboutEduEn || 'Politeknik Negeri Padang',
          aboutEduId: resProfile.profile.aboutEduId || 'Politeknik Negeri Padang',
          aboutProgEn: resProfile.profile.aboutProgEn || 'Information Management · Semester 5',
          aboutProgId: resProfile.profile.aboutProgId || 'Manajemen Informatika · Semester 5',
          aboutP1En: resProfile.profile.aboutP1En || 'I am an <span class="about-highlight">Information Management student</span> at Politeknik Negeri Padang with an interest in digital product development, business analysis, and user experience design.',
          aboutP1Id: resProfile.profile.aboutP1Id || 'Saya merupakan <span class="about-highlight">mahasiswa Program Studi Manajemen Informatika</span> di Politeknik Negeri Padang yang memiliki ketertarikan pada pengembangan produk digital, analisis bisnis, dan perancangan pengalaman pengguna.',
          aboutP2En: resProfile.profile.aboutP2En || 'I enjoy understanding problems, exploring user needs, and transforming ideas into structured and <span class="about-highlight">meaningful digital solutions</span>.',
          aboutP2Id: resProfile.profile.aboutP2Id || 'Saya senang memahami suatu permasalahan, menggali kebutuhan pengguna, serta mengembangkan ide menjadi <span class="about-highlight">solusi digital yang terstruktur dan memiliki tujuan</span>.',
          aboutP3En: resProfile.profile.aboutP3En || 'Through academic projects and collaborative experiences, I continue to develop my ability to connect business perspectives, user needs, and technology.',
          aboutP3Id: resProfile.profile.aboutP3Id || 'Melalui berbagai proyek akademik dan pengalaman kolaboratif, saya terus mengembangkan kemampuan untuk menghubungkan perspektif bisnis, kebutuhan pengguna, dan teknologi.'
        });
      }
    } catch (err) {
      console.error('Failed to load data:', err);
      showNotification('Gagal memuat data dari database.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const checkAuthAndLoad = async () => {
      try {
        const authRes = await fetch('/api/auth/me');
        const authData = await authRes.json();
        if (!authRes.ok || !authData.authenticated) {
          router.push('/cms/login');
          return;
        }
        setCurrentUser(authData.user);
        setAuthChecking(false);
        fetchData();
      } catch {
        router.push('/cms/login');
      }
    };
    checkAuthAndLoad();
  }, [router]);

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
    } finally {
      router.push('/cms/login');
    }
  };

  // Handle direct file upload
  const handleFileUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    target: boolean | 'project' | 'profile' | 'resume' | 'testimonial' | 'seo' = false
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData
      });
      const data = await res.json();

      if (data.success && data.media) {
        if (target === 'resume') {
          setProfileForm((prev) => ({ ...prev, resumeUrl: data.media.url }));
          showNotification(`Berkas CV "${file.name}" berhasil diunggah! 📄`);
        } else if (target === true || target === 'project') {
          setProjectForm((prev) => ({ ...prev, image: data.media.url }));
          showNotification(`Foto "${file.name}" berhasil diunggah! ✨`);
        } else if (target === 'profile') {
          setProfileForm((prev) => ({ ...prev, avatar: data.media.url }));
          showNotification(`Foto "${file.name}" berhasil diunggah! ✨`);
        } else if (target === 'testimonial') {
          setTestimonialForm((prev) => ({ ...prev, avatar: data.media.url }));
          showNotification(`Foto "${file.name}" berhasil diunggah! ✨`);
        } else if (target === 'seo') {
          setSeoForm((prev) => ({ ...prev, ogImage: data.media.url }));
          showNotification(`Banner OpenGraph "${file.name}" berhasil diunggah! ✨`);
        }
        fetchData();
      } else {
        showNotification(data.error || 'Gagal mengunggah file.');
      }
    } catch {
      showNotification('Terjadi kesalahan saat mengunggah.');
    } finally {
      setUploading(false);
    }
  };

  // Handle Toggle Read Message
  const handleToggleMessageRead = async (id: string, currentRead: boolean) => {
    try {
      const res = await fetch(`/api/contact/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ read: !currentRead })
      });
      const data = await res.json();
      if (data.success) {
        setMessages((prev) =>
          prev.map((m) => (m.id === id ? { ...m, read: !currentRead } : m))
        );
        setUnreadCount((prev) => (!currentRead ? Math.max(0, prev - 1) : prev + 1));
        if (selectedMessage?.id === id) {
          setSelectedMessage((prev) => (prev ? { ...prev, read: !currentRead } : null));
        }
        showNotification(!currentRead ? 'Pesan ditandai sudah dibaca' : 'Pesan ditandai belum dibaca');
      }
    } catch {
      showNotification('Gagal mengubah status pesan.');
    }
  };

  // Handle Delete Message
  const handleDeleteMessage = async (id: string, name: string) => {
    if (!confirm(`Hapus pesan masuk dari "${name}"?`)) return;
    try {
      const res = await fetch(`/api/contact/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        setMessages((prev) => prev.filter((m) => m.id !== id));
        if (selectedMessage?.id === id) setSelectedMessage(null);
        setUnreadCount((prev) => {
          const wasUnread = messages.find((m) => m.id === id && !m.read);
          return wasUnread ? Math.max(0, prev - 1) : prev;
        });
        showNotification('Pesan berhasil dihapus.');
      } else {
        showNotification(data.error || 'Gagal menghapus pesan.');
      }
    } catch {
      showNotification('Terjadi kesalahan saat menghapus pesan.');
    }
  };

  // Handle Save Security
  const handleSaveSecurity = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!securityForm.currentPassword) {
      showNotification('Password saat ini wajib diisi!');
      return;
    }
    if (securityForm.newPassword && securityForm.newPassword.length < 6) {
      showNotification('Password baru minimal 6 karakter!');
      return;
    }
    if (securityForm.newPassword && securityForm.newPassword !== securityForm.confirmPassword) {
      showNotification('Konfirmasi password baru tidak cocok!');
      return;
    }

    setSavingSecurity(true);
    try {
      const res = await fetch('/api/auth/password', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          currentPassword: securityForm.currentPassword,
          newEmail: securityForm.newEmail || undefined,
          newPassword: securityForm.newPassword || undefined
        })
      });
      const data = await res.json();
      if (data.success) {
        showNotification('Keamanan akun berhasil diperbarui! ✨');
        if (data.user) {
          setCurrentUser(data.user);
        }
        setSecurityForm({
          currentPassword: '',
          newEmail: data.user?.email || '',
          newPassword: '',
          confirmPassword: ''
        });
      } else {
        showNotification(data.error || 'Gagal memperbarui keamanan akun.');
      }
    } catch {
      showNotification('Terjadi kesalahan saat memperbarui akun.');
    } finally {
      setSavingSecurity(false);
    }
  };

  // Handle Save SEO & OpenGraph Settings (Pilar 1)
  const handleSaveSeo = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingSeo(true);
    try {
      const res = await fetch('/api/seo', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(seoForm)
      });
      const data = await res.json();
      if (data.success) {
        showNotification('Pengaturan SEO & OpenGraph berhasil disimpan! ✨');
      } else {
        showNotification(data.error || 'Gagal menyimpan SEO.');
      }
    } catch {
      showNotification('Terjadi kesalahan saat menyimpan pengaturan SEO.');
    } finally {
      setSavingSeo(false);
    }
  };

  // Handle Project Save
  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!projectForm.titleEn || !projectForm.code || !projectForm.image) {
      showNotification('Harap isi Kode Proyek, Judul, dan Gambar!');
      return;
    }

    try {
      const isEdit = !!editingProject;
      const url = isEdit ? `/api/projects/${editingProject.id}` : '/api/projects';
      const method = isEdit ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(projectForm)
      });
      const data = await res.json();

      if (data.success) {
        showNotification(isEdit ? 'Proyek berhasil diperbarui!' : 'Proyek baru berhasil ditambahkan!');
        setShowProjectModal(false);
        setEditingProject(null);
        fetchData();
      } else {
        showNotification(data.error || 'Gagal menyimpan proyek.');
      }
    } catch {
      showNotification('Terjadi kesalahan saat menyimpan proyek.');
    }
  };

  // Handle Delete Project
  const handleDeleteProject = async (id: string, title: string) => {
    if (!confirm(`Hapus proyek "${title}" dari database?`)) return;

    try {
      const res = await fetch(`/api/projects/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        showNotification(`Proyek "${title}" berhasil dihapus.`);
        fetchData();
      } else {
        showNotification('Gagal menghapus proyek.');
      }
    } catch {
      showNotification('Terjadi kesalahan.');
    }
  };

  // Open Edit Modal
  const openEditProject = (p: Project) => {
    setEditingProject(p);
    setProjectForm({
      code: p.code,
      titleEn: p.titleEn,
      titleId: p.titleId,
      descEn: p.descEn,
      descId: p.descId,
      roleEn: p.roleEn,
      roleId: p.roleId,
      year: p.year,
      image: p.image,
      demoUrl: p.demoUrl || '',
      githubUrl: p.githubUrl || '',
      figmaUrl: p.figmaUrl || '',
      order: p.order,
      published: p.published
    });
    setShowProjectModal(true);
  };

  // Handle Add Skill
  const handleAddSkill = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSkillName.trim()) return;

    try {
      const res = await fetch('/api/skills', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: newSkillName.trim(),
          category: newSkillCategory,
          order: skills.length + 1
        })
      });
      const data = await res.json();
      if (data.success) {
        showNotification(`Skill "${newSkillName}" berhasil ditambahkan!`);
        setNewSkillName('');
        fetchData();
      } else {
        showNotification('Gagal menambahkan skill.');
      }
    } catch {
      showNotification('Terjadi kesalahan saat menambah skill.');
    }
  };

  // Handle Delete Skill
  const handleDeleteSkill = async (id: string, name: string) => {
    if (!confirm(`Hapus skill "${name}"?`)) return;
    try {
      const res = await fetch(`/api/skills/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        showNotification(`Skill "${name}" dihapus.`);
        fetchData();
      } else {
        showNotification('Gagal menghapus skill.');
      }
    } catch {
      showNotification('Terjadi kesalahan.');
    }
  };

  // Certificate Actions
  const handleSaveCert = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!certForm.titleEn.trim()) {
      showNotification('Harap masukkan nama judul / institusi!');
      return;
    }

    try {
      const isEdit = !!editingCert;
      const url = isEdit ? `/api/education/${editingCert.id}` : '/api/education';
      const method = isEdit ? 'PUT' : 'POST';

      const payload = {
        type: certForm.type || 'EDUCATION',
        titleEn: certForm.titleEn.trim(),
        titleId: (certForm.titleId || certForm.titleEn).trim(),
        subtitleEn: certForm.subtitleEn.trim(),
        subtitleId: (certForm.subtitleId || certForm.subtitleEn).trim(),
        badgeTextEn: certForm.badgeTextEn.trim() || 'Certified',
        badgeTextId: certForm.badgeTextId.trim() || 'Tersertifikasi',
        periodEn: certForm.periodEn.trim(),
        periodId: certForm.periodId.trim() || certForm.periodEn.trim(),
        order: Number(certForm.order) || 1,
        published: certForm.published
      };

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();

      if (data.success) {
        const itemLabel = certForm.type === 'EDUCATION' ? 'Pendidikan' : 'Sertifikat';
        showNotification(isEdit ? `${itemLabel} berhasil diperbarui!` : `${itemLabel} baru berhasil ditambahkan!`);
        setShowCertModal(false);
        setEditingCert(null);
        fetchData();
      } else {
        showNotification(data.error || 'Gagal menyimpan data.');
      }
    } catch {
      showNotification('Terjadi kesalahan saat menyimpan data.');
    }
  };

  const handleDeleteCert = async (id: string, title: string) => {
    if (!confirm(`Hapus "${title}" dari database?`)) return;

    try {
      const res = await fetch(`/api/education/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        showNotification(`"${title}" berhasil dihapus.`);
        fetchData();
      } else {
        showNotification('Gagal menghapus data.');
      }
    } catch {
      showNotification('Terjadi kesalahan.');
    }
  };

  const openEditCert = (c: CertificateItem) => {
    setEditingCert(c);
    setCertForm({
      type: (c.type as 'EDUCATION' | 'CERTIFICATION') || 'CERTIFICATION',
      titleEn: c.titleEn,
      titleId: c.titleId,
      subtitleEn: c.subtitleEn || '',
      subtitleId: c.subtitleId || '',
      badgeTextEn: c.badgeTextEn || 'Certified',
      badgeTextId: c.badgeTextId || 'Tersertifikasi',
      periodEn: c.periodEn || '',
      periodId: c.periodId || '',
      order: c.order,
      published: c.published
    });
    setShowCertModal(true);
  };

  // Testimonial Actions
  const handleSaveTestimonial = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!testimonialForm.name.trim() || !testimonialForm.contentEn.trim()) {
      showNotification('Harap masukkan nama dan isi rekomendasi!');
      return;
    }

    try {
      const isEdit = !!editingTestimonial;
      const url = isEdit ? `/api/testimonials/${editingTestimonial.id}` : '/api/testimonials';
      const method = isEdit ? 'PUT' : 'POST';

      const payload = {
        name: testimonialForm.name.trim(),
        roleEn: testimonialForm.roleEn.trim() || 'Colleague',
        roleId: (testimonialForm.roleId || testimonialForm.roleEn).trim() || 'Rekan Kerja',
        company: testimonialForm.company.trim(),
        avatar: testimonialForm.avatar.trim(),
        contentEn: testimonialForm.contentEn.trim(),
        contentId: (testimonialForm.contentId || testimonialForm.contentEn).trim(),
        rating: Number(testimonialForm.rating) || 5,
        order: Number(testimonialForm.order) || 1,
        published: testimonialForm.published
      };

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();

      if (data.success) {
        showNotification(isEdit ? 'Testimonial berhasil diperbarui!' : 'Testimonial baru berhasil ditambahkan!');
        setShowTestimonialModal(false);
        setEditingTestimonial(null);
        fetchData();
      } else {
        showNotification(data.error || 'Gagal menyimpan testimonial.');
      }
    } catch {
      showNotification('Terjadi kesalahan saat menyimpan testimonial.');
    }
  };

  const handleDeleteTestimonial = async (id: string, name: string) => {
    if (!confirm(`Hapus testimonial dari "${name}"?`)) return;

    try {
      const res = await fetch(`/api/testimonials/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        showNotification(`Testimonial dari "${name}" berhasil dihapus.`);
        fetchData();
      } else {
        showNotification('Gagal menghapus testimonial.');
      }
    } catch {
      showNotification('Terjadi kesalahan.');
    }
  };

  const openEditTestimonial = (item: TestimonialItem) => {
    setEditingTestimonial(item);
    setTestimonialForm({
      name: item.name,
      roleEn: item.roleEn,
      roleId: item.roleId || '',
      company: item.company || '',
      avatar: item.avatar || '',
      contentEn: item.contentEn,
      contentId: item.contentId || '',
      rating: item.rating || 5,
      order: item.order,
      published: item.published
    });
    setShowTestimonialModal(true);
  };

  // Experience Actions
  const handleSaveExp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!expForm.roleEn.trim() || !expForm.org.trim()) {
      showNotification('Harap masukkan nama peran dan organisasi/perusahaan!');
      return;
    }

    try {
      const isEdit = !!editingExp;
      const url = isEdit ? `/api/experience/${editingExp.id}` : '/api/experience';
      const method = isEdit ? 'PUT' : 'POST';

      const payload = {
        periodEn: expForm.periodEn.trim(),
        periodId: (expForm.periodId || expForm.periodEn).trim(),
        roleEn: expForm.roleEn.trim(),
        roleId: (expForm.roleId || expForm.roleEn).trim(),
        org: expForm.org.trim(),
        descEn: expForm.descEn.trim(),
        descId: (expForm.descId || expForm.descEn).trim(),
        order: Number(expForm.order) || 1,
        published: expForm.published
      };

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();

      if (data.success) {
        showNotification(isEdit ? 'Pengalaman berhasil diperbarui!' : 'Pengalaman baru berhasil ditambahkan!');
        setShowExpModal(false);
        setEditingExp(null);
        fetchData();
      } else {
        showNotification(data.error || 'Gagal menyimpan pengalaman.');
      }
    } catch {
      showNotification('Terjadi kesalahan saat menyimpan pengalaman.');
    }
  };

  const handleDeleteExp = async (id: string, role: string) => {
    if (!confirm(`Hapus pengalaman "${role}" dari database?`)) return;

    try {
      const res = await fetch(`/api/experience/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        showNotification(`Pengalaman "${role}" berhasil dihapus.`);
        fetchData();
      } else {
        showNotification('Gagal menghapus pengalaman.');
      }
    } catch {
      showNotification('Terjadi kesalahan.');
    }
  };

  const openEditExp = (exp: ExperienceItem) => {
    setEditingExp(exp);
    setExpForm({
      periodEn: exp.periodEn,
      periodId: exp.periodId,
      roleEn: exp.roleEn,
      roleId: exp.roleId,
      org: exp.org,
      descEn: exp.descEn,
      descId: exp.descId,
      order: exp.order,
      published: exp.published
    });
    setShowExpModal(true);
  };

  // Profile Settings Actions
  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingProfile(true);
    try {
      const res = await fetch('/api/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(profileForm)
      });
      const data = await res.json();
      if (data.success) {
        showNotification('Pengaturan profil & hero berhasil disimpan!');
        fetchData();
      } else {
        showNotification(data.error || 'Gagal menyimpan profil.');
      }
    } catch {
      showNotification('Terjadi kesalahan saat menyimpan profil.');
    } finally {
      setSavingProfile(false);
    }
  };

  if (authChecking) {
    return (
      <div
        style={{
          minHeight: '100vh',
          background: '#F7F3ED',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '12px',
          color: '#49382D',
          fontFamily: 'var(--font-body)'
        }}
      >
        <RefreshCw size={24} className="animate-spin" color="#A88768" />
        <p style={{ fontSize: '14px', color: '#8C7B6D', margin: 0 }}>Memverifikasi sesi administrator...</p>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', background: '#F7F3ED', color: '#49382D', fontFamily: 'var(--font-body)' }}>
      {/* Toast Alert */}
      {toast && (
        <div
          style={{
            position: 'fixed',
            bottom: '24px',
            right: '24px',
            background: '#49382D',
            color: '#F7F3ED',
            padding: '12px 20px',
            borderRadius: '6px',
            boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontSize: '14px'
          }}
        >
          <CheckCircle size={18} color="#A88768" />
          <span>{toast}</span>
        </div>
      )}

      {/* Header */}
      <header
        style={{
          background: '#FFFFFF',
          borderBottom: '1px solid #E8DED0',
          padding: '16px 32px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          position: 'sticky',
          top: 0,
          zIndex: 100
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '6px',
              background: '#49382D',
              color: '#F7F3ED',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 600,
              fontFamily: 'var(--font-heading)',
              fontSize: '18px'
            }}
          >
            LA
          </div>
          <div>
            <h1 style={{ fontSize: '18px', fontWeight: 600, margin: 0, color: '#49382D' }}>
              Portfolio CMS Dashboard
            </h1>
            <p style={{ fontSize: '12px', margin: 0, color: '#8C7B6D' }}>
              Database: SQLite (<code style={{ color: '#A88768' }}>dev.db</code>)
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <button
            onClick={fetchData}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              padding: '8px 14px',
              borderRadius: '4px',
              border: '1px solid #E8DED0',
              background: '#FFFFFF',
              color: '#49382D',
              fontSize: '13px',
              cursor: 'pointer'
            }}
          >
            <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
            <span>Refresh</span>
          </button>
          <Link
            href="/"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              padding: '8px 16px',
              borderRadius: '4px',
              background: '#E8DED0',
              color: '#49382D',
              fontSize: '13px',
              fontWeight: 500,
              textDecoration: 'none'
            }}
          >
            <span>Lihat Website</span>
            <ExternalLink size={14} />
          </Link>

          {currentUser && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '6px 12px',
                borderRadius: '4px',
                background: '#F7F3ED',
                border: '1px solid #E8DED0',
                fontSize: '12px'
              }}
            >
              <User size={14} color="#A88768" />
              <span style={{ fontWeight: 500, color: '#49382D' }}>{currentUser.email}</span>
            </div>
          )}

          <button
            onClick={handleLogout}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              padding: '8px 14px',
              borderRadius: '4px',
              border: '1px solid #F8D7DA',
              background: '#FFF5F5',
              color: '#DC3545',
              fontSize: '13px',
              fontWeight: 500,
              cursor: 'pointer'
            }}
          >
            <LogOut size={14} />
            <span>Keluar</span>
          </button>
        </div>
      </header>

      {/* Main Container */}
      <div style={{ display: 'flex', maxWidth: '1400px', margin: '0 auto', padding: '24px 32px', gap: '32px' }}>
        {/* Sidebar Navigation */}
        <aside style={{ width: '240px', flexShrink: 0 }}>
          <nav style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <button
              onClick={() => setActiveTab('overview')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '12px 16px',
                borderRadius: '6px',
                background: activeTab === 'overview' ? '#E8DED0' : 'transparent',
                color: activeTab === 'overview' ? '#49382D' : '#8C7B6D',
                fontWeight: activeTab === 'overview' ? 600 : 400,
                border: 'none',
                textAlign: 'left',
                cursor: 'pointer',
                fontSize: '14px'
              }}
            >
              <Layers size={18} />
              <span>Ringkasan</span>
            </button>

            <button
              onClick={() => setActiveTab('inbox')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '12px 16px',
                borderRadius: '6px',
                background: activeTab === 'inbox' ? '#E8DED0' : 'transparent',
                color: activeTab === 'inbox' ? '#49382D' : '#8C7B6D',
                fontWeight: activeTab === 'inbox' ? 600 : 400,
                border: 'none',
                textAlign: 'left',
                cursor: 'pointer',
                fontSize: '14px'
              }}
            >
              <Inbox size={18} />
              <span>Kotak Masuk</span>
              {unreadCount > 0 ? (
                <span
                  style={{
                    marginLeft: 'auto',
                    fontSize: '11px',
                    fontWeight: 700,
                    background: '#DC3545',
                    color: '#FFFFFF',
                    padding: '2px 8px',
                    borderRadius: '12px'
                  }}
                >
                  {unreadCount} baru
                </span>
              ) : (
                <span
                  style={{
                    marginLeft: 'auto',
                    fontSize: '11px',
                    background: '#FFFFFF',
                    padding: '2px 8px',
                    borderRadius: '12px'
                  }}
                >
                  {messages.length}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab('projects')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '12px 16px',
                borderRadius: '6px',
                background: activeTab === 'projects' ? '#E8DED0' : 'transparent',
                color: activeTab === 'projects' ? '#49382D' : '#8C7B6D',
                fontWeight: activeTab === 'projects' ? 600 : 400,
                border: 'none',
                textAlign: 'left',
                cursor: 'pointer',
                fontSize: '14px'
              }}
            >
              <FolderKanban size={18} />
              <span>Kelola Proyek</span>
              <span style={{ marginLeft: 'auto', fontSize: '11px', background: '#FFFFFF', padding: '2px 8px', borderRadius: '12px' }}>
                {projects.length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('experience')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '12px 16px',
                borderRadius: '6px',
                background: activeTab === 'experience' ? '#E8DED0' : 'transparent',
                color: activeTab === 'experience' ? '#49382D' : '#8C7B6D',
                fontWeight: activeTab === 'experience' ? 600 : 400,
                border: 'none',
                textAlign: 'left',
                cursor: 'pointer',
                fontSize: '14px'
              }}
            >
              <Briefcase size={18} />
              <span>Kelola Pengalaman</span>
              <span style={{ marginLeft: 'auto', fontSize: '11px', background: '#FFFFFF', padding: '2px 8px', borderRadius: '12px' }}>
                {experiences.length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('skills')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '12px 16px',
                borderRadius: '6px',
                background: activeTab === 'skills' ? '#E8DED0' : 'transparent',
                color: activeTab === 'skills' ? '#49382D' : '#8C7B6D',
                fontWeight: activeTab === 'skills' ? 600 : 400,
                border: 'none',
                textAlign: 'left',
                cursor: 'pointer',
                fontSize: '14px'
              }}
            >
              <Cpu size={18} />
              <span>Kelola Skills</span>
              <span style={{ marginLeft: 'auto', fontSize: '11px', background: '#FFFFFF', padding: '2px 8px', borderRadius: '12px' }}>
                {skills.length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('certificates')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '12px 16px',
                borderRadius: '6px',
                background: activeTab === 'certificates' ? '#E8DED0' : 'transparent',
                color: activeTab === 'certificates' ? '#49382D' : '#8C7B6D',
                fontWeight: activeTab === 'certificates' ? 600 : 400,
                border: 'none',
                textAlign: 'left',
                cursor: 'pointer',
                fontSize: '14px'
              }}
            >
              <GraduationCap size={18} />
              <span>Pendidikan &amp; Sertifikat</span>
              <span style={{ marginLeft: 'auto', fontSize: '11px', background: '#FFFFFF', padding: '2px 8px', borderRadius: '12px' }}>
                {educations.length + certificates.length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('testimonials')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '12px 16px',
                borderRadius: '6px',
                background: activeTab === 'testimonials' ? '#E8DED0' : 'transparent',
                color: activeTab === 'testimonials' ? '#49382D' : '#8C7B6D',
                fontWeight: activeTab === 'testimonials' ? 600 : 400,
                border: 'none',
                textAlign: 'left',
                cursor: 'pointer',
                fontSize: '14px'
              }}
            >
              <Quote size={18} />
              <span>Kelola Testimonial</span>
              <span style={{ marginLeft: 'auto', fontSize: '11px', background: '#FFFFFF', padding: '2px 8px', borderRadius: '12px' }}>
                {testimonials.length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('profile')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '12px 16px',
                borderRadius: '6px',
                background: activeTab === 'profile' ? '#E8DED0' : 'transparent',
                color: activeTab === 'profile' ? '#49382D' : '#8C7B6D',
                fontWeight: activeTab === 'profile' ? 600 : 400,
                border: 'none',
                textAlign: 'left',
                cursor: 'pointer',
                fontSize: '14px'
              }}
            >
              <UserCog size={18} />
              <span>Profil &amp; Tentang Saya</span>
            </button>

            <button
              onClick={() => setActiveTab('seo')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '12px 16px',
                borderRadius: '6px',
                background: activeTab === 'seo' ? '#E8DED0' : 'transparent',
                color: activeTab === 'seo' ? '#49382D' : '#8C7B6D',
                fontWeight: activeTab === 'seo' ? 600 : 400,
                border: 'none',
                textAlign: 'left',
                cursor: 'pointer',
                fontSize: '14px'
              }}
            >
              <Globe size={18} />
              <span>Pengaturan SEO</span>
            </button>

            <button
              onClick={() => {
                setActiveTab('security');
                if (currentUser) {
                  setSecurityForm((s) => ({ ...s, newEmail: currentUser.email }));
                }
              }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '12px 16px',
                borderRadius: '6px',
                background: activeTab === 'security' ? '#E8DED0' : 'transparent',
                color: activeTab === 'security' ? '#49382D' : '#8C7B6D',
                fontWeight: activeTab === 'security' ? 600 : 400,
                border: 'none',
                textAlign: 'left',
                cursor: 'pointer',
                fontSize: '14px'
              }}
            >
              <Lock size={18} />
              <span>Keamanan Akun</span>
            </button>
          </nav>
        </aside>

        {/* Content Area */}
        <main style={{ flex: 1 }}>
          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px' }}>
                <div>
                  <h2 style={{ fontSize: '24px', fontWeight: 600, fontFamily: 'var(--font-heading)', color: '#49382D', margin: 0 }}>
                    Selamat Datang di CMS Portofolio
                  </h2>
                  <p style={{ color: '#8C7B6D', fontSize: '14px', margin: '4px 0 0' }}>
                    Wawasan analitik pengunjung, unduhan CV, dan manajemen konten portofolio berstandar internasional.
                  </p>
                </div>
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                  <span style={{ fontSize: '12px', background: '#E6F4EA', color: '#137333', padding: '6px 12px', borderRadius: '20px', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                    <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#137333', display: 'inline-block' }}></span>
                    Pelacak Pengunjung Aktif (Pilar 2)
                  </span>
                </div>
              </div>

              {/* SECTION: ANALYTICS METRICS (PILAR 2) */}
              <div style={{ marginBottom: '32px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                  <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#49382D', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <BarChart2 size={18} color="#A88768" />
                    <span>Statistik Pengunjung &amp; Minat Perekrut (Pilar 2)</span>
                  </h3>
                  <span style={{ fontSize: '11px', color: '#8C7B6D' }}>100% Privacy-Friendly • Tanpa Cookie Pihak Ketiga</span>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px', marginBottom: '24px' }}>
                  {/* KPI 1: Pageviews */}
                  <div style={{ background: '#FFFFFF', padding: '20px', borderRadius: '8px', border: '1px solid #E8DED0' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <p style={{ fontSize: '11px', textTransform: 'uppercase', color: '#A88768', fontWeight: 600, margin: 0 }}>Total Kunjungan</p>
                      <Eye size={18} color="#A88768" />
                    </div>
                    <h3 style={{ fontSize: '32px', fontWeight: 600, margin: '8px 0 4px', color: '#49382D' }}>
                      {analyticsData.metrics.totalPageviews}
                    </h3>
                    <p style={{ fontSize: '12px', color: '#8C7B6D', margin: 0 }}>Tayangan halaman publik</p>
                  </div>

                  {/* KPI 2: Unique Visitors */}
                  <div style={{ background: '#FFFFFF', padding: '20px', borderRadius: '8px', border: '1px solid #E8DED0' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <p style={{ fontSize: '11px', textTransform: 'uppercase', color: '#28A745', fontWeight: 600, margin: 0 }}>Pengunjung Unik</p>
                      <Users size={18} color="#28A745" />
                    </div>
                    <h3 style={{ fontSize: '32px', fontWeight: 600, margin: '8px 0 4px', color: '#49382D' }}>
                      {analyticsData.metrics.uniqueVisitors}
                    </h3>
                    <p style={{ fontSize: '12px', color: '#28A745', margin: 0 }}>Sesi unik (GDPR Hashed)</p>
                  </div>

                  {/* KPI 3: CV Downloads */}
                  <div style={{ background: '#FFFFFF', padding: '20px', borderRadius: '8px', border: '1px solid #A88768', position: 'relative' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <p style={{ fontSize: '11px', textTransform: 'uppercase', color: '#A88768', fontWeight: 600, margin: 0 }}>Unduhan Berkas CV</p>
                      <FileDown size={18} color="#A88768" />
                    </div>
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', margin: '8px 0 4px' }}>
                      <h3 style={{ fontSize: '32px', fontWeight: 600, margin: 0, color: '#49382D' }}>
                        {analyticsData.metrics.totalCvDownloads}
                      </h3>
                      <span style={{ fontSize: '11px', background: '#F7F3ED', color: '#49382D', padding: '2px 8px', borderRadius: '12px', fontWeight: 600, border: '1px solid #E8DED0' }}>
                        Konversi: {analyticsData.metrics.conversionRate}%
                      </span>
                    </div>
                    <p style={{ fontSize: '12px', color: '#8C7B6D', margin: 0 }}>Klik tombol unduh CV di Hero</p>
                  </div>

                  {/* KPI 4: Project Clicks */}
                  <div style={{ background: '#FFFFFF', padding: '20px', borderRadius: '8px', border: '1px solid #E8DED0' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <p style={{ fontSize: '11px', textTransform: 'uppercase', color: '#007BFF', fontWeight: 600, margin: 0 }}>Minat Proyek</p>
                      <TrendingUp size={18} color="#007BFF" />
                    </div>
                    <h3 style={{ fontSize: '32px', fontWeight: 600, margin: '8px 0 4px', color: '#49382D' }}>
                      {analyticsData.metrics.totalProjectClicks}
                    </h3>
                    <p style={{ fontSize: '12px', color: '#8C7B6D', margin: 0 }}>Interaksi klik pada proyek</p>
                  </div>
                </div>

                {/* Visual 7-Day Trend Chart & Insights */}
                <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: '20px' }}>
                  {/* Chart Box */}
                  <div style={{ background: '#FFFFFF', padding: '24px', borderRadius: '8px', border: '1px solid #E8DED0' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                      <h4 style={{ fontSize: '14px', fontWeight: 600, color: '#49382D', margin: 0 }}>
                        Tren Kunjungan &amp; Unduhan CV 7 Hari Terakhir
                      </h4>
                      <div style={{ display: 'flex', gap: '12px', fontSize: '11px', color: '#8C7B6D' }}>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                          <span style={{ width: '10px', height: '10px', background: '#49382D', borderRadius: '2px', display: 'inline-block' }}></span>
                          Kunjungan
                        </span>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                          <span style={{ width: '10px', height: '10px', background: '#A88768', borderRadius: '2px', display: 'inline-block' }}></span>
                          Unduhan CV
                        </span>
                      </div>
                    </div>

                    {/* Bar Chart Representation */}
                    <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', height: '180px', paddingTop: '20px', borderBottom: '1px solid #E8DED0', gap: '12px' }}>
                      {analyticsData.dailyTrend && analyticsData.dailyTrend.length > 0 ? (
                        analyticsData.dailyTrend.map((d, idx) => {
                          const maxVal = Math.max(...analyticsData.dailyTrend.map((item) => item.pageviews), 10);
                          const pvHeight = Math.max(8, Math.round((d.pageviews / maxVal) * 130));
                          const cvHeight = Math.max(4, Math.round((d.cvDownloads / maxVal) * 130));
                          return (
                            <div key={idx} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100%', justifyContent: 'flex-end' }}>
                              <div style={{ display: 'flex', alignItems: 'flex-end', gap: '4px', width: '100%', justifyContent: 'center' }}>
                                <div
                                  title={`${d.label}: ${d.pageviews} kunjungan`}
                                  style={{
                                    width: '45%',
                                    maxWidth: '22px',
                                    height: `${pvHeight}px`,
                                    background: '#49382D',
                                    borderRadius: '3px 3px 0 0',
                                    transition: 'height 0.3s ease'
                                  }}
                                ></div>
                                <div
                                  title={`${d.label}: ${d.cvDownloads} unduhan CV`}
                                  style={{
                                    width: '35%',
                                    maxWidth: '16px',
                                    height: `${cvHeight}px`,
                                    background: '#A88768',
                                    borderRadius: '3px 3px 0 0',
                                    transition: 'height 0.3s ease'
                                  }}
                                ></div>
                              </div>
                              <span style={{ fontSize: '10px', color: '#8C7B6D', marginTop: '8px', textAlign: 'center', whiteSpace: 'nowrap' }}>
                                {d.label.split(',')[0]}
                              </span>
                            </div>
                          );
                        })
                      ) : (
                        <p style={{ fontSize: '12px', color: '#8C7B6D', margin: 'auto' }}>Memuat data analitik...</p>
                      )}
                    </div>
                  </div>

                  {/* Top Projects & Recent Events */}
                  <div style={{ background: '#FFFFFF', padding: '24px', borderRadius: '8px', border: '1px solid #E8DED0', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    <div>
                      <h4 style={{ fontSize: '14px', fontWeight: 600, color: '#49382D', margin: '0 0 12px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <FolderKanban size={15} color="#A88768" />
                        <span>Proyek Paling Diminati Recruiter</span>
                      </h4>
                      {analyticsData.topProjects && analyticsData.topProjects.length > 0 ? (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                          {analyticsData.topProjects.slice(0, 3).map((item, idx) => (
                            <div key={idx}>
                              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '4px' }}>
                                <span style={{ color: '#49382D', fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '180px' }}>
                                  {item.target}
                                </span>
                                <span style={{ color: '#8C7B6D', fontWeight: 600 }}>{item.clicks} klik</span>
                              </div>
                              <div style={{ width: '100%', height: '6px', background: '#F7F3ED', borderRadius: '3px', overflow: 'hidden' }}>
                                <div
                                  style={{
                                    width: `${Math.min(100, (item.clicks / Math.max(...analyticsData.topProjects.map((p) => p.clicks), 1)) * 100)}%`,
                                    height: '100%',
                                    background: '#A88768',
                                    borderRadius: '3px'
                                  }}
                                ></div>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p style={{ fontSize: '12px', color: '#8C7B6D', margin: 0 }}>Belum ada interaksi proyek tercatat.</p>
                      )}
                    </div>

                    <div style={{ borderTop: '1px solid #E8DED0', paddingTop: '16px' }}>
                      <h4 style={{ fontSize: '14px', fontWeight: 600, color: '#49382D', margin: '0 0 10px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <Activity size={15} color="#28A745" />
                        <span>Aktivitas Pengunjung Terkini</span>
                      </h4>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        {analyticsData.recentEvents && analyticsData.recentEvents.length > 0 ? (
                          analyticsData.recentEvents.slice(0, 3).map((ev) => (
                            <div key={ev.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '11px', background: '#F7F3ED', padding: '6px 10px', borderRadius: '4px' }}>
                              <span style={{ color: '#49382D', fontWeight: 500 }}>
                                {ev.type === 'pageview' ? '👀 Kunjungan Web' : ev.type === 'cv_download' ? '📄 Unduh Berkas CV' : '🚀 Klik Proyek'}
                              </span>
                              <span style={{ color: '#8C7B6D' }}>
                                {new Date(ev.createdAt).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}
                              </span>
                            </div>
                          ))
                        ) : (
                          <p style={{ fontSize: '12px', color: '#8C7B6D', margin: 0 }}>Menunggu aktivitas pertama...</p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* SECTION: CONTENT INVENTORY STATS */}
              <div style={{ marginBottom: '16px' }}>
                <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#49382D', margin: '0 0 16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Layers size={18} color="#A88768" />
                  <span>Inventaris Konten Portofolio</span>
                </h3>
              </div>

              {/* Stats Cards */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '32px' }}>
                <div
                  onClick={() => setActiveTab('inbox')}
                  style={{
                    background: '#FFFFFF',
                    padding: '20px',
                    borderRadius: '8px',
                    border: unreadCount > 0 ? '1px solid #DC3545' : '1px solid #E8DED0',
                    cursor: 'pointer'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <p style={{ fontSize: '11px', textTransform: 'uppercase', color: unreadCount > 0 ? '#DC3545' : '#A88768', fontWeight: 600 }}>
                      Pesan Masuk
                    </p>
                    <Inbox size={18} color={unreadCount > 0 ? '#DC3545' : '#A88768'} />
                  </div>
                  <h3 style={{ fontSize: '32px', fontWeight: 600, margin: '8px 0 0', color: '#49382D' }}>
                    {unreadCount} <span style={{ fontSize: '14px', fontWeight: 400, color: '#8C7B6D' }}>/ {messages.length}</span>
                  </h3>
                  <p style={{ fontSize: '11px', color: unreadCount > 0 ? '#DC3545' : '#28A745', margin: '4px 0 0', fontWeight: 500 }}>
                    {unreadCount > 0 ? `● ${unreadCount} pesan belum dibaca` : '✓ Semua pesan telah dibaca'}
                  </p>
                </div>

                <div style={{ background: '#FFFFFF', padding: '20px', borderRadius: '8px', border: '1px solid #E8DED0' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <p style={{ fontSize: '11px', textTransform: 'uppercase', color: '#A88768', fontWeight: 600 }}>Total Proyek</p>
                    <FolderKanban size={18} color="#A88768" />
                  </div>
                  <h3 style={{ fontSize: '32px', fontWeight: 600, margin: '8px 0 0', color: '#49382D' }}>{projects.length}</h3>
                </div>

                <div style={{ background: '#FFFFFF', padding: '20px', borderRadius: '8px', border: '1px solid #E8DED0' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <p style={{ fontSize: '11px', textTransform: 'uppercase', color: '#A88768', fontWeight: 600 }}>Pengalaman</p>
                    <Briefcase size={18} color="#A88768" />
                  </div>
                  <h3 style={{ fontSize: '32px', fontWeight: 600, margin: '8px 0 0', color: '#49382D' }}>{experiences.length}</h3>
                </div>

                <div style={{ background: '#FFFFFF', padding: '20px', borderRadius: '8px', border: '1px solid #E8DED0' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <p style={{ fontSize: '11px', textTransform: 'uppercase', color: '#A88768', fontWeight: 600 }}>Total Skills</p>
                    <Cpu size={18} color="#A88768" />
                  </div>
                  <h3 style={{ fontSize: '32px', fontWeight: 600, margin: '8px 0 0', color: '#49382D' }}>{skills.length}</h3>
                </div>

                <div style={{ background: '#FFFFFF', padding: '20px', borderRadius: '8px', border: '1px solid #E8DED0' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <p style={{ fontSize: '11px', textTransform: 'uppercase', color: '#A88768', fontWeight: 600 }}>Total Sertifikat</p>
                    <Award size={18} color="#A88768" />
                  </div>
                  <h3 style={{ fontSize: '32px', fontWeight: 600, margin: '8px 0 0', color: '#49382D' }}>{certificates.length}</h3>
                </div>

                <div
                  onClick={() => setActiveTab('testimonials')}
                  style={{ background: '#FFFFFF', padding: '20px', borderRadius: '8px', border: '1px solid #E8DED0', cursor: 'pointer' }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <p style={{ fontSize: '11px', textTransform: 'uppercase', color: '#A88768', fontWeight: 600 }}>Testimonial</p>
                    <Quote size={18} color="#A88768" />
                  </div>
                  <h3 style={{ fontSize: '32px', fontWeight: 600, margin: '8px 0 0', color: '#49382D' }}>{testimonials.length}</h3>
                </div>
              </div>

              {/* Quick Actions */}
              <div style={{ background: '#FFFFFF', padding: '24px', borderRadius: '8px', border: '1px solid #E8DED0' }}>
                <h3 style={{ fontSize: '16px', fontWeight: 600, marginBottom: '16px', color: '#49382D' }}>Aksi Cepat</h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                  <button
                    onClick={() => {
                      setEditingProject(null);
                      setProjectForm({
                        code: `PROJECT 0${projects.length + 1} — `,
                        titleEn: '',
                        titleId: '',
                        descEn: '',
                        descId: '',
                        roleEn: '',
                        roleId: '',
                        year: '2026',
                        image: '',
                        demoUrl: '',
                        githubUrl: '',
                        figmaUrl: '',
                        order: projects.length + 1,
                        published: true
                      });
                      setShowProjectModal(true);
                    }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '10px 18px',
                      background: '#49382D',
                      color: '#F7F3ED',
                      borderRadius: '4px',
                      border: 'none',
                      cursor: 'pointer',
                      fontSize: '13px',
                      fontWeight: 500
                    }}
                  >
                    <Plus size={16} />
                    <span>Tambah Proyek Baru</span>
                  </button>

                  <button
                    onClick={() => {
                      setEditingExp(null);
                      setExpForm({
                        periodEn: '2026 — Present',
                        periodId: '2026 — Sekarang',
                        roleEn: '',
                        roleId: '',
                        org: '',
                        descEn: '',
                        descId: '',
                        order: experiences.length + 1,
                        published: true
                      });
                      setShowExpModal(true);
                    }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '10px 18px',
                      background: '#49382D',
                      color: '#F7F3ED',
                      borderRadius: '4px',
                      border: 'none',
                      cursor: 'pointer',
                      fontSize: '13px',
                      fontWeight: 500
                    }}
                  >
                    <Plus size={16} />
                    <span>Tambah Pengalaman</span>
                  </button>

                  <button
                    onClick={() => {
                      setEditingCert(null);
                      setCertForm({
                        type: 'CERTIFICATION',
                        titleEn: '',
                        titleId: '',
                        subtitleEn: '',
                        subtitleId: '',
                        badgeTextEn: 'Certified',
                        badgeTextId: 'Tersertifikasi',
                        periodEn: '',
                        periodId: '',
                        order: certificates.length + 1,
                        published: true
                      });
                      setShowCertModal(true);
                    }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '10px 18px',
                      background: '#A88768',
                      color: '#FFFFFF',
                      borderRadius: '4px',
                      border: 'none',
                      cursor: 'pointer',
                      fontSize: '13px',
                      fontWeight: 500
                    }}
                  >
                    <Plus size={16} />
                    <span>Tambah Sertifikat</span>
                  </button>

                  <button
                    onClick={() => {
                      setEditingTestimonial(null);
                      setTestimonialForm({
                        name: '',
                        roleEn: '',
                        roleId: '',
                        company: '',
                        avatar: '',
                        contentEn: '',
                        contentId: '',
                        rating: 5,
                        order: testimonials.length + 1,
                        published: true
                      });
                      setShowTestimonialModal(true);
                    }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '10px 18px',
                      background: '#49382D',
                      color: '#F7F3ED',
                      borderRadius: '4px',
                      border: 'none',
                      cursor: 'pointer',
                      fontSize: '13px',
                      fontWeight: 500
                    }}
                  >
                    <Plus size={16} />
                    <span>Tambah Testimonial</span>
                  </button>

                  <button
                    onClick={() => setActiveTab('profile')}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '10px 18px',
                      background: '#F7F3ED',
                      color: '#49382D',
                      border: '1px solid #E8DED0',
                      borderRadius: '4px',
                      cursor: 'pointer',
                      fontSize: '13px',
                      fontWeight: 500
                    }}
                  >
                    <UserCog size={16} color="#A88768" />
                    <span>Edit Profil &amp; Hero</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB: INBOX / KOTAK MASUK */}
          {activeTab === 'inbox' && (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                <div>
                  <h2 style={{ fontSize: '24px', fontWeight: 600, fontFamily: 'var(--font-heading)', color: '#49382D' }}>
                    Kotak Masuk Pesan (Inbox &amp; Leads)
                  </h2>
                  <p style={{ color: '#8C7B6D', fontSize: '14px' }}>
                    Kelola pesan pengunjung, tawaran kerja, dan pertanyaan yang masuk langsung melalui formulir kontak portofolio Anda.
                  </p>
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button
                    onClick={fetchData}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '8px 14px',
                      borderRadius: '4px',
                      border: '1px solid #E8DED0',
                      background: '#FFFFFF',
                      color: '#49382D',
                      fontSize: '13px',
                      cursor: 'pointer'
                    }}
                  >
                    <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
                    <span>Muat Ulang Pesan</span>
                  </button>
                </div>
              </div>

              {/* Filter Tabs */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '20px' }}>
                {[
                  { key: 'ALL', label: 'Semua Pesan', count: messages.length },
                  { key: 'UNREAD', label: 'Belum Dibaca', count: unreadCount },
                  { key: 'JOB_OFFER', label: 'Tawaran Kerja', count: messages.filter((m) => m.category === 'JOB_OFFER').length },
                  { key: 'FREELANCE', label: 'Freelance / Proyek', count: messages.filter((m) => m.category === 'FREELANCE').length },
                  { key: 'COLLABORATION', label: 'Kolaborasi', count: messages.filter((m) => m.category === 'COLLABORATION').length },
                  { key: 'GENERAL', label: 'Umum', count: messages.filter((m) => m.category === 'GENERAL').length }
                ].map((f) => {
                  const isActive = inboxFilter === f.key;
                  return (
                    <button
                      key={f.key}
                      onClick={() => setInboxFilter(f.key)}
                      style={{
                        padding: '6px 14px',
                        borderRadius: '20px',
                        border: isActive ? '1px solid #49382D' : '1px solid #E8DED0',
                        background: isActive ? '#49382D' : '#FFFFFF',
                        color: isActive ? '#F7F3ED' : '#49382D',
                        fontSize: '12px',
                        fontWeight: isActive ? 600 : 400,
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px'
                      }}
                    >
                      <span>{f.label}</span>
                      <span
                        style={{
                          fontSize: '11px',
                          padding: '1px 6px',
                          borderRadius: '10px',
                          background: isActive ? 'rgba(255,255,255,0.2)' : '#F7F3ED',
                          color: isActive ? '#FFFFFF' : '#8C7B6D'
                        }}
                      >
                        {f.count}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Message List */}
              {(() => {
                const filtered = messages.filter((m) => {
                  if (inboxFilter === 'ALL') return true;
                  if (inboxFilter === 'UNREAD') return !m.read;
                  return m.category === inboxFilter;
                });

                if (filtered.length === 0) {
                  return (
                    <div
                      style={{
                        background: '#FFFFFF',
                        borderRadius: '8px',
                        border: '1px solid #E8DED0',
                        padding: '60px 20px',
                        textAlign: 'center',
                        color: '#8C7B6D'
                      }}
                    >
                      <Inbox size={48} color="#C4B5A5" style={{ margin: '0 auto 16px' }} />
                      <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#49382D', margin: '0 0 6px' }}>
                        Tidak Ada Pesan Masuk
                      </h3>
                      <p style={{ fontSize: '13px', margin: 0 }}>
                        {inboxFilter === 'ALL'
                          ? 'Belum ada pesan yang dikirimkan oleh pengunjung melalui formulir kontak portofolio.'
                          : 'Tidak ada pesan dengan kategori filter yang Anda pilih saat ini.'}
                      </p>
                    </div>
                  );
                }

                return (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                    {filtered.map((msg) => {
                      let badge = { label: 'Umum', bg: '#F7F3ED', text: '#49382D' };
                      if (msg.category === 'JOB_OFFER') badge = { label: 'Tawaran Kerja', bg: '#EBF3FE', text: '#2B6CB0' };
                      if (msg.category === 'FREELANCE') badge = { label: 'Freelance / Proyek', bg: '#EDFDF5', text: '#22543D' };
                      if (msg.category === 'COLLABORATION') badge = { label: 'Kolaborasi', bg: '#FAF5FF', text: '#6B46C1' };

                      return (
                        <div
                          key={msg.id}
                          style={{
                            background: '#FFFFFF',
                            borderRadius: '8px',
                            border: msg.read ? '1px solid #E8DED0' : '1.5px solid #A88768',
                            boxShadow: msg.read ? 'none' : '0 4px 16px rgba(168,135,104,0.1)',
                            padding: '20px 24px',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '14px',
                            position: 'relative'
                          }}
                        >
                          {/* Header row */}
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '8px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                              {!msg.read && (
                                <span
                                  style={{
                                    width: '8px',
                                    height: '8px',
                                    borderRadius: '50%',
                                    background: '#DC3545',
                                    display: 'inline-block'
                                  }}
                                  title="Pesan Baru / Belum Dibaca"
                                />
                              )}
                              <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#49382D', margin: 0 }}>
                                {msg.name}
                              </h3>
                              <span
                                style={{
                                  fontSize: '11px',
                                  fontWeight: 600,
                                  padding: '2px 8px',
                                  borderRadius: '4px',
                                  background: badge.bg,
                                  color: badge.text
                                }}
                              >
                                {badge.label}
                              </span>
                              {!msg.read && (
                                <span
                                  style={{
                                    fontSize: '10px',
                                    fontWeight: 700,
                                    padding: '1px 6px',
                                    borderRadius: '10px',
                                    background: '#FFEBE6',
                                    color: '#DC3545'
                                  }}
                                >
                                  BARU
                                </span>
                              )}
                            </div>

                            <span style={{ fontSize: '12px', color: '#8C7B6D' }}>
                              {new Date(msg.createdAt).toLocaleString('id-ID', {
                                dateStyle: 'medium',
                                timeStyle: 'short'
                              })}
                            </span>
                          </div>

                          {/* Email & Subject */}
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', color: '#49382D' }}>
                              <Mail size={14} color="#A88768" />
                              <a
                                href={`mailto:${msg.email}`}
                                style={{ color: '#A88768', textDecoration: 'none', fontWeight: 500 }}
                              >
                                {msg.email}
                              </a>
                            </div>

                            {msg.subject && (
                              <p style={{ fontSize: '13px', fontWeight: 600, color: '#49382D', margin: '4px 0 0' }}>
                                Subjek: {msg.subject}
                              </p>
                            )}
                          </div>

                          {/* Message Body */}
                          <div
                            style={{
                              background: '#FBF9F5',
                              padding: '14px 18px',
                              borderRadius: '6px',
                              fontSize: '13px',
                              lineHeight: 1.6,
                              color: '#49382D',
                              whiteSpace: 'pre-wrap',
                              border: '1px solid #F0EAE1'
                            }}
                          >
                            {msg.message}
                          </div>

                          {/* Action Toolbar */}
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '4px' }}>
                            <button
                              onClick={() => handleToggleMessageRead(msg.id, msg.read)}
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '6px',
                                padding: '6px 12px',
                                borderRadius: '4px',
                                border: '1px solid #E8DED0',
                                background: '#FFFFFF',
                                color: msg.read ? '#8C7B6D' : '#49382D',
                                fontSize: '12px',
                                cursor: 'pointer',
                                fontWeight: 500
                              }}
                            >
                              {msg.read ? <Square size={13} /> : <CheckSquare size={13} color="#28A745" />}
                              <span>{msg.read ? 'Tandai Belum Dibaca' : 'Tandai Sudah Dibaca'}</span>
                            </button>

                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                              <a
                                href={`mailto:${msg.email}?subject=Re: ${encodeURIComponent(msg.subject || 'Portfolio Inquiry')}&body=Halo ${encodeURIComponent(msg.name)},%0D%0A%0D%0ATerima kasih telah menghubungi saya.`}
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: '6px',
                                  padding: '6px 14px',
                                  borderRadius: '4px',
                                  background: '#49382D',
                                  color: '#F7F3ED',
                                  fontSize: '12px',
                                  fontWeight: 500,
                                  textDecoration: 'none'
                                }}
                              >
                                <Send size={13} />
                                <span>Balas Email</span>
                              </a>

                              <button
                                onClick={() => handleDeleteMessage(msg.id, msg.name)}
                                style={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: '4px',
                                  padding: '6px 10px',
                                  borderRadius: '4px',
                                  border: '1px solid #F8D7DA',
                                  background: '#FFF5F5',
                                  color: '#DC3545',
                                  fontSize: '12px',
                                  cursor: 'pointer'
                                }}
                                title="Hapus pesan"
                              >
                                <Trash2 size={13} />
                                <span>Hapus</span>
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                );
              })()}
            </div>
          )}

          {/* TAB 2: PROJECTS */}
          {activeTab === 'projects' && (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                <div>
                  <h2 style={{ fontSize: '24px', fontWeight: 600, fontFamily: 'var(--font-heading)', color: '#49382D' }}>
                    Kelola Karya &amp; Proyek
                  </h2>
                  <p style={{ color: '#8C7B6D', fontSize: '14px' }}>
                    Tambah, edit deskripsi (EN &amp; ID), atau hapus proyek portofolio.
                  </p>
                </div>
                <button
                  onClick={() => {
                    setEditingProject(null);
                    setProjectForm({
                      code: `PROJECT 0${projects.length + 1} — `,
                      titleEn: '',
                      titleId: '',
                      descEn: '',
                      descId: '',
                      roleEn: '',
                      roleId: '',
                      year: '2026',
                      image: '',
                      demoUrl: '',
                      githubUrl: '',
                      figmaUrl: '',
                      order: projects.length + 1,
                      published: true
                    });
                    setShowProjectModal(true);
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '10px 18px',
                    background: '#49382D',
                    color: '#F7F3ED',
                    borderRadius: '4px',
                    border: 'none',
                    cursor: 'pointer',
                    fontSize: '13px',
                    fontWeight: 500
                  }}
                >
                  <Plus size={16} />
                  <span>Tambah Proyek</span>
                </button>
              </div>

              {/* Projects Grid */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {projects.map((p) => (
                  <div
                    key={p.id}
                    style={{
                      background: '#FFFFFF',
                      borderRadius: '8px',
                      border: '1px solid #E8DED0',
                      padding: '20px',
                      display: 'flex',
                      gap: '20px',
                      alignItems: 'center'
                    }}
                  >
                    <div
                      style={{
                        width: '120px',
                        height: '80px',
                        borderRadius: '6px',
                        overflow: 'hidden',
                        position: 'relative',
                        background: '#F7F3ED',
                        flexShrink: 0,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                    >
                      {p.image ? (
                        <img
                          src={p.image}
                          alt={p.titleEn}
                          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                          onError={(e) => {
                            (e.currentTarget as HTMLElement).style.display = 'none';
                          }}
                        />
                      ) : (
                        <ImageIcon size={24} color="#A88768" />
                      )}
                    </div>

                    <div style={{ flex: 1 }}>
                      <p style={{ fontSize: '11px', fontWeight: 600, color: '#A88768', margin: '0 0 4px', textTransform: 'uppercase' }}>
                        {p.code} · {p.year}
                      </p>
                      <h4 style={{ fontSize: '16px', fontWeight: 600, margin: '0 0 4px', color: '#49382D' }}>
                        {p.titleEn}
                      </h4>
                      <p style={{ fontSize: '13px', color: '#8C7B6D', margin: 0 }}>
                        Role: <span style={{ color: '#49382D', fontWeight: 500 }}>{p.roleEn}</span>
                      </p>
                    </div>

                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button
                        onClick={() => openEditProject(p)}
                        style={{
                          padding: '8px 12px',
                          borderRadius: '4px',
                          border: '1px solid #E8DED0',
                          background: '#FFFFFF',
                          color: '#49382D',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '6px',
                          fontSize: '12px'
                        }}
                      >
                        <Edit2 size={14} />
                        <span>Edit</span>
                      </button>
                      <button
                        onClick={() => handleDeleteProject(p.id, p.titleEn)}
                        style={{
                          padding: '8px 12px',
                          borderRadius: '4px',
                          border: '1px solid #F8D7DA',
                          background: '#FFF5F5',
                          color: '#DC3545',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '6px',
                          fontSize: '12px'
                        }}
                      >
                        <Trash2 size={14} />
                        <span>Hapus</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: EXPERIENCE */}
          {activeTab === 'experience' && (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                <div>
                  <h2 style={{ fontSize: '24px', fontWeight: 600, fontFamily: 'var(--font-heading)', color: '#49382D' }}>
                    Kelola Pengalaman &amp; Organisasi
                  </h2>
                  <p style={{ color: '#8C7B6D', fontSize: '14px' }}>
                    Tambah, edit riwayat posisi, perusahaan/organisasi, dan pencapaian Anda.
                  </p>
                </div>
                <button
                  onClick={() => {
                    setEditingExp(null);
                    setExpForm({
                      periodEn: '2026 — Present',
                      periodId: '2026 — Sekarang',
                      roleEn: '',
                      roleId: '',
                      org: '',
                      descEn: '',
                      descId: '',
                      order: experiences.length + 1,
                      published: true
                    });
                    setShowExpModal(true);
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '10px 18px',
                    background: '#49382D',
                    color: '#F7F3ED',
                    borderRadius: '4px',
                    border: 'none',
                    cursor: 'pointer',
                    fontSize: '13px',
                    fontWeight: 500
                  }}
                >
                  <Plus size={16} />
                  <span>Tambah Pengalaman Baru</span>
                </button>
              </div>

              {/* Experiences List */}
              {experiences.length === 0 ? (
                <div
                  style={{
                    background: '#FFFFFF',
                    borderRadius: '8px',
                    border: '1px solid #E8DED0',
                    padding: '48px',
                    textAlign: 'center'
                  }}
                >
                  <Briefcase size={48} color="#A88768" style={{ margin: '0 auto 16px', opacity: 0.6 }} />
                  <p style={{ color: '#8C7B6D', fontSize: '15px', margin: '0 0 16px' }}>
                    Belum ada riwayat pengalaman yang tersimpan di database.
                  </p>
                  <button
                    onClick={() => {
                      setEditingExp(null);
                      setExpForm({
                        periodEn: '2026 — Present',
                        periodId: '2026 — Sekarang',
                        roleEn: '',
                        roleId: '',
                        org: '',
                        descEn: '',
                        descId: '',
                        order: 1,
                        published: true
                      });
                      setShowExpModal(true);
                    }}
                    style={{
                      padding: '8px 18px',
                      background: '#A88768',
                      color: '#FFFFFF',
                      borderRadius: '4px',
                      border: 'none',
                      cursor: 'pointer',
                      fontSize: '13px'
                    }}
                  >
                    + Tambah Pengalaman Pertama
                  </button>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {experiences.map((exp) => (
                    <div
                      key={exp.id}
                      style={{
                        background: '#FFFFFF',
                        borderRadius: '8px',
                        border: '1px solid #E8DED0',
                        padding: '20px 24px',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'flex-start',
                        gap: '20px'
                      }}
                    >
                      <div style={{ display: 'flex', gap: '16px', flex: 1 }}>
                        <div
                          style={{
                            width: '44px',
                            height: '44px',
                            borderRadius: '8px',
                            background: '#F7F3ED',
                            border: '1px solid #E8DED0',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: '#A88768',
                            flexShrink: 0
                          }}
                        >
                          <Briefcase size={22} />
                        </div>
                        <div style={{ flex: 1 }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                            <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#49382D', margin: 0 }}>
                              {exp.roleEn}
                            </h3>
                            {exp.roleId && exp.roleId !== exp.roleEn && (
                              <span style={{ fontSize: '13px', color: '#8C7B6D' }}>({exp.roleId})</span>
                            )}
                            <span
                              style={{
                                background: '#F7F3ED',
                                color: '#A88768',
                                padding: '2px 8px',
                                borderRadius: '4px',
                                fontSize: '11px',
                                fontWeight: 600,
                                border: '1px solid #E8DED0'
                              }}
                            >
                              {exp.periodEn}
                            </span>
                          </div>
                          <p style={{ fontSize: '13px', fontWeight: 500, color: '#49382D', margin: '0 0 6px' }}>
                            {exp.org}
                          </p>
                          <p style={{ fontSize: '13px', color: '#8C7B6D', margin: 0, lineHeight: 1.5 }}>
                            {exp.descEn}
                          </p>
                        </div>
                      </div>

                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button
                          onClick={() => openEditExp(exp)}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '4px',
                            padding: '6px 12px',
                            background: '#FFFFFF',
                            border: '1px solid #E8DED0',
                            borderRadius: '4px',
                            fontSize: '12px',
                            cursor: 'pointer',
                            color: '#49382D'
                          }}
                        >
                          <Edit2 size={13} />
                          <span>Edit</span>
                        </button>
                        <button
                          onClick={() => handleDeleteExp(exp.id, exp.roleEn)}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '4px',
                            padding: '6px 12px',
                            background: '#FFF5F5',
                            border: '1px solid #F8D7DA',
                            borderRadius: '4px',
                            fontSize: '12px',
                            cursor: 'pointer',
                            color: '#DC3545'
                          }}
                        >
                          <Trash2 size={13} />
                          <span>Hapus</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 4: SKILLS */}
          {activeTab === 'skills' && (
            <div>
              <div style={{ marginBottom: '24px' }}>
                <h2 style={{ fontSize: '24px', fontWeight: 600, fontFamily: 'var(--font-heading)', color: '#49382D' }}>
                  Kelola Keahlian &amp; Skills
                </h2>
                <p style={{ color: '#8C7B6D', fontSize: '14px' }}>
                  Tambah keahlian baru ke dalam kategori Technical, Design, Analysis, atau Tools.
                </p>
              </div>

              {/* Add Skill Form */}
              <form onSubmit={handleAddSkill} style={{ background: '#FFFFFF', padding: '20px', borderRadius: '8px', border: '1px solid #E8DED0', marginBottom: '24px', display: 'flex', gap: '12px' }}>
                <input
                  type="text"
                  placeholder="Nama Skill (cth: Next.js, Python, Tailwind)"
                  value={newSkillName}
                  onChange={(e) => setNewSkillName(e.target.value)}
                  style={{ flex: 1, padding: '10px 14px', borderRadius: '4px', border: '1px solid #E8DED0', fontSize: '14px' }}
                />
                <select
                  value={newSkillCategory}
                  onChange={(e) => setNewSkillCategory(e.target.value)}
                  style={{ padding: '10px 14px', borderRadius: '4px', border: '1px solid #E8DED0', fontSize: '14px', background: '#FFFFFF' }}
                >
                  <option value="TECHNICAL">Technical</option>
                  <option value="DESIGN">Design</option>
                  <option value="ANALYSIS">Analysis</option>
                  <option value="TOOLS">Tools</option>
                </select>
                <button
                  type="submit"
                  style={{
                    padding: '10px 20px',
                    background: '#49382D',
                    color: '#F7F3ED',
                    borderRadius: '4px',
                    border: 'none',
                    fontWeight: 500,
                    cursor: 'pointer',
                    fontSize: '13px'
                  }}
                >
                  Tambah Skill
                </button>
              </form>

              {/* Skills List by Category */}
              {['TECHNICAL', 'DESIGN', 'ANALYSIS', 'TOOLS'].map((cat) => (
                <div key={cat} style={{ background: '#FFFFFF', padding: '20px', borderRadius: '8px', border: '1px solid #E8DED0', marginBottom: '16px' }}>
                  <h4 style={{ fontSize: '12px', fontWeight: 600, color: '#A88768', margin: '0 0 12px', textTransform: 'uppercase' }}>
                    {cat}
                  </h4>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {skills
                      .filter((s) => s.category === cat)
                      .map((s) => (
                        <div
                          key={s.id}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            background: '#F7F3ED',
                            border: '1px solid #E8DED0',
                            padding: '6px 12px',
                            borderRadius: '20px',
                            fontSize: '13px'
                          }}
                        >
                          <span>{s.name}</span>
                          <button
                            onClick={() => handleDeleteSkill(s.id, s.name)}
                            style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#8C7B6D', padding: 0 }}
                          >
                            ×
                          </button>
                        </div>
                      ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB 5: EDUCATION & CERTIFICATES */}
          {activeTab === 'certificates' && (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                <div>
                  <h2 style={{ fontSize: '24px', fontWeight: 600, fontFamily: 'var(--font-heading)', color: '#49382D' }}>
                    Kelola Pendidikan &amp; Sertifikat
                  </h2>
                  <p style={{ color: '#8C7B6D', fontSize: '14px' }}>
                    Kelola riwayat pendidikan formal (kampus, jurusan, semester) serta sertifikasi &amp; lisensi resmi yang tampil di halaman publik.
                  </p>
                </div>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <button
                    onClick={() => {
                      setEditingCert(null);
                      setCertForm({
                        type: 'EDUCATION',
                        titleEn: '',
                        titleId: '',
                        subtitleEn: '',
                        subtitleId: '',
                        badgeTextEn: '',
                        badgeTextId: '',
                        periodEn: 'Semester 5 · Active',
                        periodId: 'Semester 5 · Aktif',
                        order: educations.length + 1,
                        published: true
                      });
                      setShowCertModal(true);
                    }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '10px 18px',
                      background: '#49382D',
                      color: '#F7F3ED',
                      borderRadius: '4px',
                      border: 'none',
                      cursor: 'pointer',
                      fontSize: '13px',
                      fontWeight: 500
                    }}
                  >
                    <Plus size={16} />
                    <span>Tambah Pendidikan</span>
                  </button>
                  <button
                    onClick={() => {
                      setEditingCert(null);
                      setCertForm({
                        type: 'CERTIFICATION',
                        titleEn: '',
                        titleId: '',
                        subtitleEn: '',
                        subtitleId: '',
                        badgeTextEn: 'Certified',
                        badgeTextId: 'Tersertifikasi',
                        periodEn: '',
                        periodId: '',
                        order: certificates.length + 1,
                        published: true
                      });
                      setShowCertModal(true);
                    }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '10px 18px',
                      background: '#A88768',
                      color: '#FFFFFF',
                      borderRadius: '4px',
                      border: 'none',
                      cursor: 'pointer',
                      fontSize: '13px',
                      fontWeight: 500
                    }}
                  >
                    <Plus size={16} />
                    <span>Tambah Sertifikat</span>
                  </button>
                </div>
              </div>

              {/* SECTION 1: RIWAYAT PENDIDIKAN FORMAL */}
              <div style={{ marginBottom: '36px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
                  <GraduationCap size={20} color="#49382D" />
                  <h3 style={{ fontSize: '18px', fontWeight: 600, color: '#49382D', margin: 0 }}>
                    1. Riwayat Pendidikan Formal (Education)
                  </h3>
                  <span style={{ fontSize: '11px', background: '#E8DED0', color: '#49382D', padding: '2px 8px', borderRadius: '12px', fontWeight: 600 }}>
                    {educations.length} data
                  </span>
                </div>

                {educations.length === 0 ? (
                  <div style={{ background: '#FFFFFF', borderRadius: '8px', border: '1px dashed #E8DED0', padding: '32px', textAlign: 'center' }}>
                    <p style={{ color: '#8C7B6D', fontSize: '14px', margin: '0 0 12px' }}>
                      Belum ada data pendidikan formal tersimpan.
                    </p>
                    <button
                      onClick={() => {
                        setEditingCert(null);
                        setCertForm({
                          type: 'EDUCATION',
                          titleEn: 'Politeknik Negeri Padang',
                          titleId: 'Politeknik Negeri Padang',
                          subtitleEn: 'Information Management Study Program',
                          subtitleId: 'Program Studi Manajemen Informatika',
                          badgeTextEn: '',
                          badgeTextId: '',
                          periodEn: 'Semester 5 · Active',
                          periodId: 'Semester 5 · Aktif',
                          order: 1,
                          published: true
                        });
                        setShowCertModal(true);
                      }}
                      style={{ padding: '8px 16px', background: '#49382D', color: '#FFFFFF', borderRadius: '4px', border: 'none', cursor: 'pointer', fontSize: '12px' }}
                    >
                      + Tambah Data Pendidikan
                    </button>
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                    {educations.map((edu) => (
                      <div
                        key={edu.id}
                        style={{
                          background: '#FFFFFF',
                          borderRadius: '8px',
                          border: '1px solid #E8DED0',
                          padding: '20px 24px',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          gap: '20px'
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flex: 1 }}>
                          <div
                            style={{
                              width: '48px',
                              height: '48px',
                              borderRadius: '8px',
                              background: '#F7F3ED',
                              border: '1px solid #E8DED0',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              color: '#49382D',
                              flexShrink: 0
                            }}
                          >
                            <GraduationCap size={24} />
                          </div>
                          <div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                              <h4 style={{ fontSize: '16px', fontWeight: 600, color: '#49382D', margin: 0 }}>
                                {edu.titleEn}
                              </h4>
                              {edu.periodEn && (
                                <span style={{ background: '#E6F4EA', color: '#137333', fontSize: '11px', fontWeight: 600, padding: '2px 8px', borderRadius: '12px' }}>
                                  {edu.periodEn}
                                </span>
                              )}
                            </div>
                            <p style={{ fontSize: '13px', color: '#8C7B6D', margin: 0 }}>
                              Jurusan/Prodi: <strong style={{ color: '#49382D' }}>{edu.subtitleEn || edu.subtitleId || '-'}</strong>
                              <span> · Urutan: {edu.order}</span>
                            </p>
                          </div>
                        </div>

                        <div style={{ display: 'flex', gap: '8px' }}>
                          <button
                            onClick={() => openEditCert(edu)}
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: '4px',
                              padding: '6px 12px',
                              background: '#FFFFFF',
                              border: '1px solid #E8DED0',
                              borderRadius: '4px',
                              fontSize: '12px',
                              cursor: 'pointer',
                              color: '#49382D'
                            }}
                          >
                            <Edit2 size={13} />
                            <span>Edit</span>
                          </button>
                          <button
                            onClick={() => handleDeleteCert(edu.id, edu.titleEn)}
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: '4px',
                              padding: '6px 12px',
                              background: '#FFF5F5',
                              border: '1px solid #F8D7DA',
                              borderRadius: '4px',
                              fontSize: '12px',
                              cursor: 'pointer',
                              color: '#DC3545'
                            }}
                          >
                            <Trash2 size={13} />
                            <span>Hapus</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* SECTION 2: SERTIFIKASI & LISENSI */}
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
                  <Award size={20} color="#A88768" />
                  <h3 style={{ fontSize: '18px', fontWeight: 600, color: '#49382D', margin: 0 }}>
                    2. Sertifikat &amp; Lisensi Resmi (Certification)
                  </h3>
                  <span style={{ fontSize: '11px', background: '#E8DED0', color: '#49382D', padding: '2px 8px', borderRadius: '12px', fontWeight: 600 }}>
                    {certificates.length} data
                  </span>
                </div>

                {certificates.length === 0 ? (
                  <div style={{ background: '#FFFFFF', borderRadius: '8px', border: '1px dashed #E8DED0', padding: '32px', textAlign: 'center' }}>
                    <p style={{ color: '#8C7B6D', fontSize: '14px', margin: '0 0 12px' }}>
                      Belum ada data sertifikat tersimpan.
                    </p>
                    <button
                      onClick={() => {
                        setEditingCert(null);
                        setCertForm({
                          type: 'CERTIFICATION',
                          titleEn: '',
                          titleId: '',
                          subtitleEn: '',
                          subtitleId: '',
                          badgeTextEn: 'Certified',
                          badgeTextId: 'Tersertifikasi',
                          periodEn: '',
                          periodId: '',
                          order: 1,
                          published: true
                        });
                        setShowCertModal(true);
                      }}
                      style={{ padding: '8px 16px', background: '#A88768', color: '#FFFFFF', borderRadius: '4px', border: 'none', cursor: 'pointer', fontSize: '12px' }}
                    >
                      + Tambah Sertifikat Pertama
                    </button>
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                    {certificates.map((cert) => (
                      <div
                        key={cert.id}
                        style={{
                          background: '#FFFFFF',
                          borderRadius: '8px',
                          border: '1px solid #E8DED0',
                          padding: '20px 24px',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          gap: '20px'
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flex: 1 }}>
                          <div
                            style={{
                              width: '48px',
                              height: '48px',
                              borderRadius: '8px',
                              background: '#F7F3ED',
                              border: '1px solid #E8DED0',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              color: '#A88768',
                              flexShrink: 0
                            }}
                          >
                            <Award size={24} />
                          </div>
                          <div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                              <h4 style={{ fontSize: '16px', fontWeight: 600, color: '#49382D', margin: 0 }}>
                                {cert.titleEn}
                              </h4>
                              {cert.titleId && cert.titleId !== cert.titleEn && (
                                <span style={{ fontSize: '13px', color: '#8C7B6D' }}>({cert.titleId})</span>
                              )}
                              <span
                                style={{
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  gap: '4px',
                                  background: '#E8DED0',
                                  color: '#49382D',
                                  padding: '2px 8px',
                                  borderRadius: '4px',
                                  fontSize: '11px',
                                  fontWeight: 600
                                }}
                              >
                                <ShieldCheck size={12} color="#49382D" />
                                {cert.badgeTextEn || 'Certified'}
                              </span>
                            </div>
                            <p style={{ fontSize: '13px', color: '#8C7B6D', margin: 0 }}>
                              Penerbit: <strong style={{ color: '#49382D' }}>{cert.subtitleEn || '-'}</strong>
                              {cert.periodEn && <span> · Periode: {cert.periodEn}</span>}
                              <span> · Urutan: {cert.order}</span>
                            </p>
                          </div>
                        </div>

                        <div style={{ display: 'flex', gap: '8px' }}>
                          <button
                            onClick={() => openEditCert(cert)}
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: '4px',
                              padding: '6px 12px',
                              background: '#FFFFFF',
                              border: '1px solid #E8DED0',
                              borderRadius: '4px',
                              fontSize: '12px',
                              cursor: 'pointer',
                              color: '#49382D'
                            }}
                          >
                            <Edit2 size={13} />
                            <span>Edit</span>
                          </button>
                          <button
                            onClick={() => handleDeleteCert(cert.id, cert.titleEn)}
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: '4px',
                              padding: '6px 12px',
                              background: '#FFF5F5',
                              border: '1px solid #F8D7DA',
                              borderRadius: '4px',
                              fontSize: '12px',
                              cursor: 'pointer',
                              color: '#DC3545'
                            }}
                          >
                            <Trash2 size={13} />
                            <span>Hapus</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB: TESTIMONIALS & RECOMMENDATIONS */}
          {activeTab === 'testimonials' && (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                <div>
                  <h2 style={{ fontSize: '24px', fontWeight: 600, fontFamily: 'var(--font-heading)', color: '#49382D' }}>
                    Kelola Testimonial &amp; Rekomendasi
                  </h2>
                  <p style={{ color: '#8C7B6D', fontSize: '14px' }}>
                    Kelola kata-kata rekomendasi dari rekan tim, mentor, dosen, atau klien yang tampil di portofolio publik Anda.
                  </p>
                </div>
                <button
                  onClick={() => {
                    setEditingTestimonial(null);
                    setTestimonialForm({
                      name: '',
                      roleEn: '',
                      roleId: '',
                      company: '',
                      avatar: '',
                      contentEn: '',
                      contentId: '',
                      rating: 5,
                      order: testimonials.length + 1,
                      published: true
                    });
                    setShowTestimonialModal(true);
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '10px 18px',
                    background: '#49382D',
                    color: '#F7F3ED',
                    borderRadius: '4px',
                    border: 'none',
                    cursor: 'pointer',
                    fontSize: '13px',
                    fontWeight: 500
                  }}
                >
                  <Plus size={16} />
                  <span>Tambah Testimonial</span>
                </button>
              </div>

              {testimonials.length === 0 ? (
                <div
                  style={{
                    background: '#FFFFFF',
                    borderRadius: '8px',
                    border: '1px solid #E8DED0',
                    padding: '60px 20px',
                    textAlign: 'center'
                  }}
                >
                  <Quote size={40} color="#C4B5A5" style={{ margin: '0 auto 16px' }} />
                  <p style={{ color: '#8C7B6D', fontSize: '15px', margin: '0 0 16px' }}>
                    Belum ada testimonial yang tersimpan di database.
                  </p>
                  <button
                    onClick={() => {
                      setEditingTestimonial(null);
                      setTestimonialForm({
                        name: '',
                        roleEn: '',
                        roleId: '',
                        company: '',
                        avatar: '',
                        contentEn: '',
                        contentId: '',
                        rating: 5,
                        order: 1,
                        published: true
                      });
                      setShowTestimonialModal(true);
                    }}
                    style={{
                      padding: '8px 18px',
                      background: '#A88768',
                      color: '#FFFFFF',
                      borderRadius: '4px',
                      border: 'none',
                      cursor: 'pointer',
                      fontSize: '13px'
                    }}
                  >
                    + Tambah Testimonial Pertama
                  </button>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {testimonials.map((item) => (
                    <div
                      key={item.id}
                      style={{
                        background: '#FFFFFF',
                        borderRadius: '8px',
                        border: '1px solid #E8DED0',
                        padding: '20px 24px',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'flex-start',
                        gap: '20px'
                      }}
                    >
                      <div style={{ display: 'flex', gap: '16px', flex: 1, alignItems: 'flex-start' }}>
                        <div
                          style={{
                            width: '46px',
                            height: '46px',
                            borderRadius: '50%',
                            overflow: 'hidden',
                            background: '#F7F3ED',
                            border: '1px solid #E8DED0',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: '#A88768',
                            flexShrink: 0
                          }}
                        >
                          {item.avatar ? (
                            <img
                              src={item.avatar}
                              alt={item.name}
                              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            />
                          ) : (
                            <Quote size={20} />
                          )}
                        </div>

                        <div style={{ flex: 1 }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px' }}>
                            <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#49382D', margin: 0 }}>
                              {item.name}
                            </h3>
                            <span
                              style={{
                                fontSize: '11px',
                                padding: '2px 8px',
                                borderRadius: '4px',
                                background: item.published ? '#EBF5EB' : '#F7F3ED',
                                color: item.published ? '#2B7A2B' : '#8C7B6D',
                                fontWeight: 500
                              }}
                            >
                              {item.published ? 'Dipublikasikan' : 'Draft'}
                            </span>
                            <div style={{ display: 'flex', gap: '2px' }}>
                              {Array.from({ length: item.rating || 5 }).map((_, i) => (
                                <Star key={i} size={13} fill="#A88768" color="#A88768" />
                              ))}
                            </div>
                          </div>

                          <p style={{ fontSize: '13px', color: '#8C7B6D', margin: '0 0 10px' }}>
                            <strong style={{ color: '#49382D' }}>{item.roleEn}</strong>
                            {item.roleId && item.roleId !== item.roleEn && <span> / {item.roleId}</span>}
                            {item.company && <span> · {item.company}</span>}
                            <span> · Urutan: {item.order}</span>
                          </p>

                          <div
                            style={{
                              background: '#FBF9F5',
                              padding: '10px 14px',
                              borderRadius: '6px',
                              fontSize: '13px',
                              lineHeight: 1.6,
                              color: '#49382D',
                              border: '1px solid #F0EAE1'
                            }}
                          >
                            <p style={{ margin: '0 0 4px', fontStyle: 'italic' }}>
                              &ldquo;{item.contentEn}&rdquo;
                            </p>
                            {item.contentId && item.contentId !== item.contentEn && (
                              <p style={{ margin: 0, fontSize: '12px', color: '#8C7B6D', fontStyle: 'italic' }}>
                                (ID): &ldquo;{item.contentId}&rdquo;
                              </p>
                            )}
                          </div>
                        </div>
                      </div>

                      <div style={{ display: 'flex', gap: '8px', flexShrink: 0 }}>
                        <button
                          onClick={() => openEditTestimonial(item)}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '4px',
                            padding: '6px 12px',
                            background: '#FFFFFF',
                            border: '1px solid #E8DED0',
                            borderRadius: '4px',
                            fontSize: '12px',
                            cursor: 'pointer',
                            color: '#49382D'
                          }}
                        >
                          <Edit2 size={13} />
                          <span>Edit</span>
                        </button>
                        <button
                          onClick={() => handleDeleteTestimonial(item.id, item.name)}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '4px',
                            padding: '6px 12px',
                            background: '#FFF5F5',
                            border: '1px solid #F8D7DA',
                            borderRadius: '4px',
                            fontSize: '12px',
                            cursor: 'pointer',
                            color: '#DC3545'
                          }}
                        >
                          <Trash2 size={13} />
                          <span>Hapus</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 6: PROFILE & HERO SETTINGS */}
          {activeTab === 'profile' && (
            <div>
              <div style={{ marginBottom: '24px' }}>
                <h2 style={{ fontSize: '24px', fontWeight: 600, fontFamily: 'var(--font-heading)', color: '#49382D' }}>
                  Pengaturan Profil &amp; Hero
                </h2>
                <p style={{ color: '#8C7B6D', fontSize: '14px' }}>
                  Kelola nama, headline pembuka, keahlian karir, dan foto profil yang tampil di bagian paling atas portofolio.
                </p>
              </div>

              <form onSubmit={handleSaveProfile} style={{ display: 'flex', flexDirection: 'column', gap: '24px', maxWidth: '860px' }}>
                {/* Section 1: Identitas & Foto */}
                <div style={{ background: '#FFFFFF', padding: '24px', borderRadius: '8px', border: '1px solid #E8DED0' }}>
                  <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#49382D', margin: '0 0 16px' }}>
                    1. Identitas &amp; Foto Profil
                  </h3>
                  <div style={{ display: 'grid', gridTemplateColumns: '130px 1fr', gap: '24px', alignItems: 'flex-start' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                      <div
                        style={{
                          width: '130px',
                          height: '150px',
                          borderRadius: '8px',
                          overflow: 'hidden',
                          background: '#F7F3ED',
                          border: '2px dashed #A88768',
                          position: 'relative',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          boxShadow: '0 4px 12px rgba(73,56,45,0.08)'
                        }}
                      >
                        {profileForm.avatar ? (
                          <img
                            src={profileForm.avatar}
                            alt="Preview Avatar"
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            onError={(e) => {
                              (e.currentTarget as HTMLElement).style.display = 'none';
                            }}
                          />
                        ) : (
                          <User size={36} color="#A88768" />
                        )}
                      </div>

                      <label
                        style={{
                          width: '100%',
                          padding: '8px 10px',
                          background: '#49382D',
                          color: '#F7F3ED',
                          borderRadius: '4px',
                          cursor: 'pointer',
                          fontSize: '12px',
                          fontWeight: 500,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '6px',
                          boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
                          transition: 'opacity 0.2s',
                          opacity: uploading ? 0.7 : 1
                        }}
                      >
                        <Upload size={14} />
                        <span>{uploading ? 'Mengunggah...' : 'Ganti Foto Profil'}</span>
                        <input
                          type="file"
                          onChange={(e) => handleFileUpload(e, 'profile')}
                          style={{ display: 'none' }}
                          accept="image/*"
                        />
                      </label>
                      <p style={{ fontSize: '11px', color: '#8C7B6D', textAlign: 'center', margin: 0 }}>
                        Format: JPG, PNG, WebP
                      </p>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                        <div>
                          <label style={{ fontSize: '12px', fontWeight: 600, color: '#A88768', display: 'block', marginBottom: '4px' }}>
                            Nama Lengkap *
                          </label>
                          <input
                            type="text"
                            required
                            value={profileForm.name}
                            onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                            style={{ width: '100%', padding: '8px 12px', borderRadius: '4px', border: '1px solid #E8DED0', fontSize: '13px' }}
                          />
                        </div>
                        <div>
                          <label style={{ fontSize: '12px', fontWeight: 600, color: '#A88768', display: 'block', marginBottom: '4px' }}>
                            Label Eyebrow / Tahun *
                          </label>
                          <input
                            type="text"
                            required
                            value={profileForm.labelYear}
                            onChange={(e) => setProfileForm({ ...profileForm, labelYear: e.target.value })}
                            style={{ width: '100%', padding: '8px 12px', borderRadius: '4px', border: '1px solid #E8DED0', fontSize: '13px' }}
                          />
                        </div>
                      </div>

                      <div>
                        <label style={{ fontSize: '12px', fontWeight: 600, color: '#A88768', display: 'block', marginBottom: '4px' }}>
                          URL / Path File Foto Profil
                        </label>
                        <div style={{ display: 'flex', gap: '8px' }}>
                          <input
                            type="text"
                            value={profileForm.avatar}
                            onChange={(e) => setProfileForm({ ...profileForm, avatar: e.target.value })}
                            placeholder="/assets/images/profile.jpeg atau /uploads/..."
                            style={{ flex: 1, padding: '8px 12px', borderRadius: '4px', border: '1px solid #E8DED0', fontSize: '13px' }}
                          />
                          <label
                            style={{
                              padding: '8px 14px',
                              background: '#E8DED0',
                              color: '#49382D',
                              borderRadius: '4px',
                              cursor: 'pointer',
                              fontSize: '12px',
                              fontWeight: 500,
                              display: 'flex',
                              alignItems: 'center',
                              gap: '6px',
                              whiteSpace: 'nowrap'
                            }}
                          >
                            <Upload size={14} />
                            <span>Pilih File</span>
                            <input
                              type="file"
                              onChange={(e) => handleFileUpload(e, 'profile')}
                              style={{ display: 'none' }}
                              accept="image/*"
                            />
                          </label>
                        </div>
                        <p style={{ fontSize: '11px', color: '#8C7B6D', margin: '4px 0 0' }}>
                          💡 Anda bisa klik tombol hitam <b>&quot;Ganti Foto Profil&quot;</b> di bawah kotak foto, atau tombol <b>&quot;Pilih File&quot;</b> di samping untuk memilih foto langsung dari komputer Anda.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Section 2: Status Ketersediaan Karir */}
                <div style={{ background: '#FFFFFF', padding: '24px', borderRadius: '8px', border: '1px solid #E8DED0' }}>
                  <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#49382D', margin: '0 0 16px' }}>
                    2. Status Ketersediaan Kerja
                  </h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', fontSize: '13px', fontWeight: 500 }}>
                      <input
                        type="checkbox"
                        checked={profileForm.availableForWork}
                        onChange={(e) => setProfileForm({ ...profileForm, availableForWork: e.target.checked })}
                        style={{ width: '16px', height: '16px', cursor: 'pointer' }}
                      />
                      <span>Tampilkan badge hijau &quot;Terbuka untuk Peluang Kerja / Magang&quot; di atas nama</span>
                    </label>

                    {profileForm.availableForWork && (
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                        <div>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                            <label style={{ fontSize: '12px', fontWeight: 600, color: '#A88768', margin: 0 }}>
                              Teks Status (EN)
                            </label>
                            {renderTranslateBtn(profileForm.availabilityId, 'id', 'en', (v) => setProfileForm(p => ({ ...p, availabilityEn: v })), 'prof-avail')}
                          </div>
                          <input
                            type="text"
                            value={profileForm.availabilityEn}
                            onChange={(e) => {
                              const val = e.target.value;
                              setProfileForm(p => ({ ...p, availabilityEn: val }));
                              triggerDebouncedTranslate(val, 'en', 'id', (v) => setProfileForm(p => ({ ...p, availabilityId: v })), 'prof-avail');
                            }}
                            onBlur={() => handleAutoTranslate(profileForm.availabilityEn, 'en', 'id', profileForm.availabilityId, (v) => setProfileForm(p => ({ ...p, availabilityId: v })), 'prof-avail')}
                            placeholder="Available for Internship & Full-time"
                            style={{ width: '100%', padding: '8px 12px', borderRadius: '4px', border: '1px solid #E8DED0', fontSize: '13px' }}
                          />
                        </div>
                        <div>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                            <label style={{ fontSize: '12px', fontWeight: 600, color: '#A88768', margin: 0 }}>
                              Teks Status (ID)
                            </label>
                            {renderTranslateBtn(profileForm.availabilityEn, 'en', 'id', (v) => setProfileForm(p => ({ ...p, availabilityId: v })), 'prof-avail')}
                          </div>
                          <input
                            type="text"
                            value={profileForm.availabilityId}
                            onChange={(e) => {
                              const val = e.target.value;
                              setProfileForm(p => ({ ...p, availabilityId: val }));
                              triggerDebouncedTranslate(val, 'id', 'en', (v) => setProfileForm(p => ({ ...p, availabilityEn: v })), 'prof-avail');
                            }}
                            onBlur={() => handleAutoTranslate(profileForm.availabilityId, 'id', 'en', profileForm.availabilityEn, (v) => setProfileForm(p => ({ ...p, availabilityEn: v })), 'prof-avail')}
                            placeholder="Terbuka untuk Magang & Kerja Full-time"
                            style={{ width: '100%', padding: '8px 12px', borderRadius: '4px', border: '1px solid #E8DED0', fontSize: '13px' }}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Section 3: Headline & Bio */}
                <div style={{ background: '#FFFFFF', padding: '24px', borderRadius: '8px', border: '1px solid #E8DED0' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '0 0 16px' }}>
                    <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#49382D', margin: 0 }}>
                      3. Headline &amp; Bio Pengantar
                    </h3>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', color: '#8C7B6D' }}>
                      <Sparkles size={13} color="#A88768" />
                      <span>Auto-Translate Aktif (1 Detik setelah mengetik)</span>
                    </div>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                        <label style={{ fontSize: '12px', fontWeight: 600, color: '#A88768', margin: 0 }}>
                          Headline Pembuka (English) *
                        </label>
                        {renderTranslateBtn(profileForm.headlineId, 'id', 'en', (v) => setProfileForm(p => ({ ...p, headlineEn: v })), 'prof-head')}
                      </div>
                      <input
                        type="text"
                        required
                        value={profileForm.headlineEn}
                        onChange={(e) => {
                          const val = e.target.value;
                          setProfileForm(p => ({ ...p, headlineEn: val }));
                          triggerDebouncedTranslate(val, 'en', 'id', (v) => setProfileForm(p => ({ ...p, headlineId: v })), 'prof-head');
                        }}
                        onBlur={() => handleAutoTranslate(profileForm.headlineEn, 'en', 'id', profileForm.headlineId, (v) => setProfileForm(p => ({ ...p, headlineId: v })), 'prof-head')}
                        style={{ width: '100%', padding: '8px 12px', borderRadius: '4px', border: '1px solid #E8DED0', fontSize: '13px' }}
                      />
                    </div>
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                        <label style={{ fontSize: '12px', fontWeight: 600, color: '#A88768', margin: 0 }}>
                          Headline Pembuka (Bahasa Indonesia) *
                        </label>
                        {renderTranslateBtn(profileForm.headlineEn, 'en', 'id', (v) => setProfileForm(p => ({ ...p, headlineId: v })), 'prof-head')}
                      </div>
                      <input
                        type="text"
                        required
                        value={profileForm.headlineId}
                        onChange={(e) => {
                          const val = e.target.value;
                          setProfileForm(p => ({ ...p, headlineId: val }));
                          triggerDebouncedTranslate(val, 'id', 'en', (v) => setProfileForm(p => ({ ...p, headlineEn: v })), 'prof-head');
                        }}
                        onBlur={() => handleAutoTranslate(profileForm.headlineId, 'id', 'en', profileForm.headlineEn, (v) => setProfileForm(p => ({ ...p, headlineEn: v })), 'prof-head')}
                        style={{ width: '100%', padding: '8px 12px', borderRadius: '4px', border: '1px solid #E8DED0', fontSize: '13px' }}
                      />
                    </div>

                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                        <label style={{ fontSize: '12px', fontWeight: 600, color: '#A88768', margin: 0 }}>
                          Bio Ringkas (English)
                        </label>
                        {renderTranslateBtn(profileForm.bioId, 'id', 'en', (v) => setProfileForm(p => ({ ...p, bioEn: v })), 'prof-bio')}
                      </div>
                      <textarea
                        rows={3}
                        value={profileForm.bioEn}
                        onChange={(e) => {
                          const val = e.target.value;
                          setProfileForm(p => ({ ...p, bioEn: val }));
                          triggerDebouncedTranslate(val, 'en', 'id', (v) => setProfileForm(p => ({ ...p, bioId: v })), 'prof-bio');
                        }}
                        onBlur={() => handleAutoTranslate(profileForm.bioEn, 'en', 'id', profileForm.bioId, (v) => setProfileForm(p => ({ ...p, bioId: v })), 'prof-bio')}
                        style={{ width: '100%', padding: '8px 12px', borderRadius: '4px', border: '1px solid #E8DED0', fontSize: '13px' }}
                      />
                    </div>
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                        <label style={{ fontSize: '12px', fontWeight: 600, color: '#A88768', margin: 0 }}>
                          Bio Ringkas (Bahasa Indonesia)
                        </label>
                        {renderTranslateBtn(profileForm.bioEn, 'en', 'id', (v) => setProfileForm(p => ({ ...p, bioId: v })), 'prof-bio')}
                      </div>
                      <textarea
                        rows={3}
                        value={profileForm.bioId}
                        onChange={(e) => {
                          const val = e.target.value;
                          setProfileForm(p => ({ ...p, bioId: val }));
                          triggerDebouncedTranslate(val, 'id', 'en', (v) => setProfileForm(p => ({ ...p, bioEn: v })), 'prof-bio');
                        }}
                        onBlur={() => handleAutoTranslate(profileForm.bioId, 'id', 'en', profileForm.bioEn, (v) => setProfileForm(p => ({ ...p, bioEn: v })), 'prof-bio')}
                        style={{ width: '100%', padding: '8px 12px', borderRadius: '4px', border: '1px solid #E8DED0', fontSize: '13px' }}
                      />
                    </div>
                  </div>
                </div>

                {/* Section 4: Peran Karir & Lokasi */}
                <div style={{ background: '#FFFFFF', padding: '24px', borderRadius: '8px', border: '1px solid #E8DED0' }}>
                  <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#49382D', margin: '0 0 16px' }}>
                    4. Pills Karir &amp; Lokasi
                  </h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                        <label style={{ fontSize: '12px', fontWeight: 600, color: '#A88768', margin: 0 }}>
                          Pills Peran Karir (English, pisahkan dengan koma)
                        </label>
                        {renderTranslateBtn(profileForm.rolesId, 'id', 'en', (v) => setProfileForm(p => ({ ...p, rolesEn: v })), 'prof-roles')}
                      </div>
                      <input
                        type="text"
                        value={profileForm.rolesEn}
                        onChange={(e) => {
                          const val = e.target.value;
                          setProfileForm(p => ({ ...p, rolesEn: val }));
                          triggerDebouncedTranslate(val, 'en', 'id', (v) => setProfileForm(p => ({ ...p, rolesId: v })), 'prof-roles');
                        }}
                        onBlur={() => handleAutoTranslate(profileForm.rolesEn, 'en', 'id', profileForm.rolesId, (v) => setProfileForm(p => ({ ...p, rolesId: v })), 'prof-roles')}
                        placeholder="Information Management Student, Product Owner, Data Analyst, UI/UX Designer"
                        style={{ width: '100%', padding: '8px 12px', borderRadius: '4px', border: '1px solid #E8DED0', fontSize: '13px' }}
                      />
                    </div>
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                        <label style={{ fontSize: '12px', fontWeight: 600, color: '#A88768', margin: 0 }}>
                          Pills Peran Karir (Bahasa Indonesia, pisahkan dengan koma)
                        </label>
                        {renderTranslateBtn(profileForm.rolesEn, 'en', 'id', (v) => setProfileForm(p => ({ ...p, rolesId: v })), 'prof-roles')}
                      </div>
                      <input
                        type="text"
                        value={profileForm.rolesId}
                        onChange={(e) => {
                          const val = e.target.value;
                          setProfileForm(p => ({ ...p, rolesId: val }));
                          triggerDebouncedTranslate(val, 'id', 'en', (v) => setProfileForm(p => ({ ...p, rolesEn: v })), 'prof-roles');
                        }}
                        onBlur={() => handleAutoTranslate(profileForm.rolesId, 'id', 'en', profileForm.rolesEn, (v) => setProfileForm(p => ({ ...p, rolesEn: v })), 'prof-roles')}
                        placeholder="Mahasiswa Manajemen Informatika, Product Owner, Analis Data, UI/UX Designer"
                        style={{ width: '100%', padding: '8px 12px', borderRadius: '4px', border: '1px solid #E8DED0', fontSize: '13px' }}
                      />
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                          <label style={{ fontSize: '12px', fontWeight: 600, color: '#A88768', margin: 0 }}>
                            Lokasi (English)
                          </label>
                          {renderTranslateBtn(profileForm.locationId, 'id', 'en', (v) => setProfileForm(p => ({ ...p, locationEn: v })), 'prof-loc')}
                        </div>
                        <input
                          type="text"
                          value={profileForm.locationEn}
                          onChange={(e) => {
                            const val = e.target.value;
                            setProfileForm(p => ({ ...p, locationEn: val }));
                            triggerDebouncedTranslate(val, 'en', 'id', (v) => setProfileForm(p => ({ ...p, locationId: v })), 'prof-loc');
                          }}
                          onBlur={() => handleAutoTranslate(profileForm.locationEn, 'en', 'id', profileForm.locationId, (v) => setProfileForm(p => ({ ...p, locationId: v })), 'prof-loc')}
                          placeholder="Padang, West Sumatra, Indonesia"
                          style={{ width: '100%', padding: '8px 12px', borderRadius: '4px', border: '1px solid #E8DED0', fontSize: '13px' }}
                        />
                      </div>
                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                          <label style={{ fontSize: '12px', fontWeight: 600, color: '#A88768', margin: 0 }}>
                            Lokasi (Bahasa Indonesia)
                          </label>
                          {renderTranslateBtn(profileForm.locationEn, 'en', 'id', (v) => setProfileForm(p => ({ ...p, locationId: v })), 'prof-loc')}
                        </div>
                        <input
                          type="text"
                          value={profileForm.locationId}
                          onChange={(e) => {
                            const val = e.target.value;
                            setProfileForm(p => ({ ...p, locationId: val }));
                            triggerDebouncedTranslate(val, 'id', 'en', (v) => setProfileForm(p => ({ ...p, locationEn: v })), 'prof-loc');
                          }}
                          onBlur={() => handleAutoTranslate(profileForm.locationId, 'id', 'en', profileForm.locationEn, (v) => setProfileForm(p => ({ ...p, locationEn: v })), 'prof-loc')}
                          placeholder="Padang, Sumatera Barat, Indonesia"
                          style={{ width: '100%', padding: '8px 12px', borderRadius: '4px', border: '1px solid #E8DED0', fontSize: '13px' }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Section 5: Bagian Tentang Saya (About Me) */}
                <div style={{ background: '#FFFFFF', padding: '24px', borderRadius: '8px', border: '1px solid #E8DED0' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '0 0 8px' }}>
                    <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#49382D', margin: 0 }}>
                      5. Bagian Tentang Saya (About Me)
                    </h3>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', color: '#8C7B6D' }}>
                      <Sparkles size={13} color="#A88768" />
                      <span>Auto-Translate Aktif (1 Detik)</span>
                    </div>
                  </div>
                  <p style={{ fontSize: '12px', color: '#8C7B6D', margin: '0 0 20px' }}>
                    Kelola kutipan filosofis, ringkasan akademik, dan 3 paragraf narasi profil yang tampil pada seksi &quot;A Little About Me&quot; di website portofolio.
                  </p>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    {/* Kutipan Filosofi (Quote) */}
                    <div>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                        <div>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                            <label style={{ fontSize: '12px', fontWeight: 600, color: '#A88768', margin: 0 }}>
                              Kutipan / Filosofi (English)
                            </label>
                            {renderTranslateBtn(profileForm.aboutQuoteId || '', 'id', 'en', (v) => setProfileForm(p => ({ ...p, aboutQuoteEn: v })), 'about-quote')}
                          </div>
                          <input
                            type="text"
                            value={profileForm.aboutQuoteEn || ''}
                            onChange={(e) => {
                              const val = e.target.value;
                              setProfileForm(p => ({ ...p, aboutQuoteEn: val }));
                              triggerDebouncedTranslate(val, 'en', 'id', (v) => setProfileForm(p => ({ ...p, aboutQuoteId: v })), 'about-quote');
                            }}
                            onBlur={() => handleAutoTranslate(profileForm.aboutQuoteEn || '', 'en', 'id', profileForm.aboutQuoteId || '', (v) => setProfileForm(p => ({ ...p, aboutQuoteId: v })), 'about-quote')}
                            placeholder='"Bridging business needs, user insights, and technology."'
                            style={{ width: '100%', padding: '8px 12px', borderRadius: '4px', border: '1px solid #E8DED0', fontSize: '13px' }}
                          />
                        </div>
                        <div>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                            <label style={{ fontSize: '12px', fontWeight: 600, color: '#A88768', margin: 0 }}>
                              Kutipan / Filosofi (Bahasa Indonesia)
                            </label>
                            {renderTranslateBtn(profileForm.aboutQuoteEn || '', 'en', 'id', (v) => setProfileForm(p => ({ ...p, aboutQuoteId: v })), 'about-quote')}
                          </div>
                          <input
                            type="text"
                            value={profileForm.aboutQuoteId || ''}
                            onChange={(e) => {
                              const val = e.target.value;
                              setProfileForm(p => ({ ...p, aboutQuoteId: val }));
                              triggerDebouncedTranslate(val, 'id', 'en', (v) => setProfileForm(p => ({ ...p, aboutQuoteEn: v })), 'about-quote');
                            }}
                            onBlur={() => handleAutoTranslate(profileForm.aboutQuoteId || '', 'id', 'en', profileForm.aboutQuoteEn || '', (v) => setProfileForm(p => ({ ...p, aboutQuoteEn: v })), 'about-quote')}
                            placeholder='"Menghubungkan kebutuhan bisnis, wawasan pengguna, dan teknologi."'
                            style={{ width: '100%', padding: '8px 12px', borderRadius: '4px', border: '1px solid #E8DED0', fontSize: '13px' }}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Ringkasan Pendidikan & Prodi */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', paddingTop: '8px', borderTop: '1px dashed #E8DED0' }}>
                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                          <label style={{ fontSize: '12px', fontWeight: 600, color: '#A88768', margin: 0 }}>
                            Institusi / Kampus (English &amp; ID)
                          </label>
                        </div>
                        <input
                          type="text"
                          value={profileForm.aboutEduEn || ''}
                          onChange={(e) => setProfileForm(p => ({ ...p, aboutEduEn: e.target.value, aboutEduId: e.target.value }))}
                          placeholder="Politeknik Negeri Padang"
                          style={{ width: '100%', padding: '8px 12px', borderRadius: '4px', border: '1px solid #E8DED0', fontSize: '13px' }}
                        />
                      </div>
                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                          <label style={{ fontSize: '12px', fontWeight: 600, color: '#A88768', margin: 0 }}>
                            Program Studi &amp; Semester (EN)
                          </label>
                          {renderTranslateBtn(profileForm.aboutProgId || '', 'id', 'en', (v) => setProfileForm(p => ({ ...p, aboutProgEn: v })), 'about-prog')}
                        </div>
                        <input
                          type="text"
                          value={profileForm.aboutProgEn || ''}
                          onChange={(e) => {
                            const val = e.target.value;
                            setProfileForm(p => ({ ...p, aboutProgEn: val }));
                            triggerDebouncedTranslate(val, 'en', 'id', (v) => setProfileForm(p => ({ ...p, aboutProgId: v })), 'about-prog');
                          }}
                          onBlur={() => handleAutoTranslate(profileForm.aboutProgEn || '', 'en', 'id', profileForm.aboutProgId || '', (v) => setProfileForm(p => ({ ...p, aboutProgId: v })), 'about-prog')}
                          placeholder="Information Management · Semester 5"
                          style={{ width: '100%', padding: '8px 12px', borderRadius: '4px', border: '1px solid #E8DED0', fontSize: '13px' }}
                        />
                      </div>
                    </div>

                    {/* Paragraf 1 */}
                    <div style={{ paddingTop: '8px', borderTop: '1px dashed #E8DED0' }}>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                        <div>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                            <label style={{ fontSize: '12px', fontWeight: 600, color: '#A88768', margin: 0 }}>
                              Paragraf 1 (English)
                            </label>
                            {renderTranslateBtn(profileForm.aboutP1Id || '', 'id', 'en', (v) => setProfileForm(p => ({ ...p, aboutP1En: v })), 'about-p1')}
                          </div>
                          <textarea
                            rows={3}
                            value={profileForm.aboutP1En || ''}
                            onChange={(e) => {
                              const val = e.target.value;
                              setProfileForm(p => ({ ...p, aboutP1En: val }));
                              triggerDebouncedTranslate(val, 'en', 'id', (v) => setProfileForm(p => ({ ...p, aboutP1Id: v })), 'about-p1');
                            }}
                            onBlur={() => handleAutoTranslate(profileForm.aboutP1En || '', 'en', 'id', profileForm.aboutP1Id || '', (v) => setProfileForm(p => ({ ...p, aboutP1Id: v })), 'about-p1')}
                            placeholder="I am an Information Management student at Politeknik Negeri Padang..."
                            style={{ width: '100%', padding: '8px 12px', borderRadius: '4px', border: '1px solid #E8DED0', fontSize: '13px' }}
                          />
                        </div>
                        <div>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                            <label style={{ fontSize: '12px', fontWeight: 600, color: '#A88768', margin: 0 }}>
                              Paragraf 1 (Bahasa Indonesia)
                            </label>
                            {renderTranslateBtn(profileForm.aboutP1En || '', 'en', 'id', (v) => setProfileForm(p => ({ ...p, aboutP1Id: v })), 'about-p1')}
                          </div>
                          <textarea
                            rows={3}
                            value={profileForm.aboutP1Id || ''}
                            onChange={(e) => {
                              const val = e.target.value;
                              setProfileForm(p => ({ ...p, aboutP1Id: val }));
                              triggerDebouncedTranslate(val, 'id', 'en', (v) => setProfileForm(p => ({ ...p, aboutP1En: v })), 'about-p1');
                            }}
                            onBlur={() => handleAutoTranslate(profileForm.aboutP1Id || '', 'id', 'en', profileForm.aboutP1En || '', (v) => setProfileForm(p => ({ ...p, aboutP1En: v })), 'about-p1')}
                            placeholder="Saya merupakan mahasiswa Program Studi Manajemen Informatika di Politeknik Negeri Padang..."
                            style={{ width: '100%', padding: '8px 12px', borderRadius: '4px', border: '1px solid #E8DED0', fontSize: '13px' }}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Paragraf 2 */}
                    <div style={{ paddingTop: '8px', borderTop: '1px dashed #E8DED0' }}>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                        <div>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                            <label style={{ fontSize: '12px', fontWeight: 600, color: '#A88768', margin: 0 }}>
                              Paragraf 2 (English)
                            </label>
                            {renderTranslateBtn(profileForm.aboutP2Id || '', 'id', 'en', (v) => setProfileForm(p => ({ ...p, aboutP2En: v })), 'about-p2')}
                          </div>
                          <textarea
                            rows={3}
                            value={profileForm.aboutP2En || ''}
                            onChange={(e) => {
                              const val = e.target.value;
                              setProfileForm(p => ({ ...p, aboutP2En: val }));
                              triggerDebouncedTranslate(val, 'en', 'id', (v) => setProfileForm(p => ({ ...p, aboutP2Id: v })), 'about-p2');
                            }}
                            onBlur={() => handleAutoTranslate(profileForm.aboutP2En || '', 'en', 'id', profileForm.aboutP2Id || '', (v) => setProfileForm(p => ({ ...p, aboutP2Id: v })), 'about-p2')}
                            placeholder="I enjoy understanding problems, exploring user needs..."
                            style={{ width: '100%', padding: '8px 12px', borderRadius: '4px', border: '1px solid #E8DED0', fontSize: '13px' }}
                          />
                        </div>
                        <div>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                            <label style={{ fontSize: '12px', fontWeight: 600, color: '#A88768', margin: 0 }}>
                              Paragraf 2 (Bahasa Indonesia)
                            </label>
                            {renderTranslateBtn(profileForm.aboutP2En || '', 'en', 'id', (v) => setProfileForm(p => ({ ...p, aboutP2Id: v })), 'about-p2')}
                          </div>
                          <textarea
                            rows={3}
                            value={profileForm.aboutP2Id || ''}
                            onChange={(e) => {
                              const val = e.target.value;
                              setProfileForm(p => ({ ...p, aboutP2Id: val }));
                              triggerDebouncedTranslate(val, 'id', 'en', (v) => setProfileForm(p => ({ ...p, aboutP2En: v })), 'about-p2');
                            }}
                            onBlur={() => handleAutoTranslate(profileForm.aboutP2Id || '', 'id', 'en', profileForm.aboutP2En || '', (v) => setProfileForm(p => ({ ...p, aboutP2En: v })), 'about-p2')}
                            placeholder="Saya senang memahami suatu permasalahan, menggali kebutuhan pengguna..."
                            style={{ width: '100%', padding: '8px 12px', borderRadius: '4px', border: '1px solid #E8DED0', fontSize: '13px' }}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Paragraf 3 */}
                    <div style={{ paddingTop: '8px', borderTop: '1px dashed #E8DED0' }}>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                        <div>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                            <label style={{ fontSize: '12px', fontWeight: 600, color: '#A88768', margin: 0 }}>
                              Paragraf 3 (English)
                            </label>
                            {renderTranslateBtn(profileForm.aboutP3Id || '', 'id', 'en', (v) => setProfileForm(p => ({ ...p, aboutP3En: v })), 'about-p3')}
                          </div>
                          <textarea
                            rows={3}
                            value={profileForm.aboutP3En || ''}
                            onChange={(e) => {
                              const val = e.target.value;
                              setProfileForm(p => ({ ...p, aboutP3En: val }));
                              triggerDebouncedTranslate(val, 'en', 'id', (v) => setProfileForm(p => ({ ...p, aboutP3Id: v })), 'about-p3');
                            }}
                            onBlur={() => handleAutoTranslate(profileForm.aboutP3En || '', 'en', 'id', profileForm.aboutP3Id || '', (v) => setProfileForm(p => ({ ...p, aboutP3Id: v })), 'about-p3')}
                            placeholder="Through academic projects and collaborative experiences..."
                            style={{ width: '100%', padding: '8px 12px', borderRadius: '4px', border: '1px solid #E8DED0', fontSize: '13px' }}
                          />
                        </div>
                        <div>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                            <label style={{ fontSize: '12px', fontWeight: 600, color: '#A88768', margin: 0 }}>
                              Paragraf 3 (Bahasa Indonesia)
                            </label>
                            {renderTranslateBtn(profileForm.aboutP3En || '', 'en', 'id', (v) => setProfileForm(p => ({ ...p, aboutP3Id: v })), 'about-p3')}
                          </div>
                          <textarea
                            rows={3}
                            value={profileForm.aboutP3Id || ''}
                            onChange={(e) => {
                              const val = e.target.value;
                              setProfileForm(p => ({ ...p, aboutP3Id: val }));
                              triggerDebouncedTranslate(val, 'id', 'en', (v) => setProfileForm(p => ({ ...p, aboutP3En: v })), 'about-p3');
                            }}
                            onBlur={() => handleAutoTranslate(profileForm.aboutP3Id || '', 'id', 'en', profileForm.aboutP3En || '', (v) => setProfileForm(p => ({ ...p, aboutP3En: v })), 'about-p3')}
                            placeholder="Melalui berbagai proyek akademik dan pengalaman kolaboratif..."
                            style={{ width: '100%', padding: '8px 12px', borderRadius: '4px', border: '1px solid #E8DED0', fontSize: '13px' }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Section 6: Kontak, Media Sosial & Berkas CV */}
                <div style={{ background: '#FFFFFF', padding: '24px', borderRadius: '8px', border: '1px solid #E8DED0' }}>
                  <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#49382D', margin: '0 0 8px' }}>
                    6. Kontak, Media Sosial &amp; Berkas CV
                  </h3>
                  <p style={{ fontSize: '12px', color: '#8C7B6D', margin: '0 0 16px' }}>
                    Tautan kontak dan akun media sosial yang tampil di footer kontak publik serta tombol unduh CV pada hero.
                  </p>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                    <div>
                      <label style={{ fontSize: '12px', fontWeight: 600, color: '#A88768', display: 'block', marginBottom: '4px' }}>
                        Email Publik
                      </label>
                      <input
                        type="email"
                        value={profileForm.email || ''}
                        onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                        placeholder="contoh: leticiaarinbi@gmail.com"
                        style={{ width: '100%', padding: '8px 12px', borderRadius: '4px', border: '1px solid #E8DED0', fontSize: '13px' }}
                      />
                    </div>

                    <div>
                      <label style={{ fontSize: '12px', fontWeight: 600, color: '#A88768', display: 'block', marginBottom: '4px' }}>
                        WhatsApp / Nomor Telepon
                      </label>
                      <input
                        type="text"
                        value={profileForm.whatsapp || ''}
                        onChange={(e) => setProfileForm({ ...profileForm, whatsapp: e.target.value })}
                        placeholder="contoh: https://wa.me/628123456789 atau +62 8..."
                        style={{ width: '100%', padding: '8px 12px', borderRadius: '4px', border: '1px solid #E8DED0', fontSize: '13px' }}
                      />
                    </div>

                    <div>
                      <label style={{ fontSize: '12px', fontWeight: 600, color: '#A88768', display: 'block', marginBottom: '4px' }}>
                        LinkedIn URL
                      </label>
                      <input
                        type="url"
                        value={profileForm.linkedin || ''}
                        onChange={(e) => setProfileForm({ ...profileForm, linkedin: e.target.value })}
                        placeholder="https://www.linkedin.com/in/leticiaarinbi/"
                        style={{ width: '100%', padding: '8px 12px', borderRadius: '4px', border: '1px solid #E8DED0', fontSize: '13px' }}
                      />
                    </div>

                    <div>
                      <label style={{ fontSize: '12px', fontWeight: 600, color: '#A88768', display: 'block', marginBottom: '4px' }}>
                        GitHub URL
                      </label>
                      <input
                        type="url"
                        value={profileForm.github || ''}
                        onChange={(e) => setProfileForm({ ...profileForm, github: e.target.value })}
                        placeholder="https://github.com/leticiaarinbi"
                        style={{ width: '100%', padding: '8px 12px', borderRadius: '4px', border: '1px solid #E8DED0', fontSize: '13px' }}
                      />
                    </div>

                    <div style={{ gridColumn: 'span 2' }}>
                      <label style={{ fontSize: '12px', fontWeight: 600, color: '#A88768', display: 'block', marginBottom: '4px' }}>
                        Instagram URL
                      </label>
                      <input
                        type="url"
                        value={profileForm.instagram || ''}
                        onChange={(e) => setProfileForm({ ...profileForm, instagram: e.target.value })}
                        placeholder="https://instagram.com/leticiaarinbi"
                        style={{ width: '100%', padding: '8px 12px', borderRadius: '4px', border: '1px solid #E8DED0', fontSize: '13px' }}
                      />
                    </div>

                    {/* Berkas CV / Resume PDF */}
                    <div style={{ gridColumn: 'span 2', paddingTop: '10px', borderTop: '1px dashed #E8DED0' }}>
                      <label style={{ fontSize: '13px', fontWeight: 600, color: '#49382D', display: 'block', marginBottom: '4px' }}>
                        Berkas CV / Resume (PDF)
                      </label>
                      <p style={{ fontSize: '11px', color: '#8C7B6D', margin: '0 0 10px' }}>
                        Unggah berkas CV Anda (PDF). Ketika diisi, tombol &quot;Download CV&quot; akan otomatis aktif dan dapat diunduh langsung oleh calon recruiter di halaman Hero.
                      </p>

                      <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                        <input
                          type="text"
                          value={profileForm.resumeUrl || ''}
                          onChange={(e) => setProfileForm({ ...profileForm, resumeUrl: e.target.value })}
                          placeholder="/uploads/cv-leticia.pdf atau URL file eksternal..."
                          style={{ flex: 1, padding: '8px 12px', borderRadius: '4px', border: '1px solid #E8DED0', fontSize: '13px' }}
                        />
                        <label
                          style={{
                            padding: '8px 16px',
                            background: '#49382D',
                            color: '#F7F3ED',
                            borderRadius: '4px',
                            cursor: 'pointer',
                            fontSize: '12px',
                            fontWeight: 500,
                            display: 'flex',
                            alignItems: 'center',
                            gap: '6px',
                            whiteSpace: 'nowrap',
                            opacity: uploading ? 0.7 : 1
                          }}
                        >
                          <Upload size={14} />
                          <span>{uploading ? 'Mengunggah...' : 'Upload Berkas CV'}</span>
                          <input
                            type="file"
                            onChange={(e) => handleFileUpload(e, 'resume')}
                            style={{ display: 'none' }}
                            accept=".pdf,.doc,.docx"
                          />
                        </label>

                        {profileForm.resumeUrl && (
                          <a
                            href={profileForm.resumeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                              padding: '8px 14px',
                              background: '#F7F3ED',
                              border: '1px solid #E8DED0',
                              color: '#A88768',
                              borderRadius: '4px',
                              fontSize: '12px',
                              fontWeight: 500,
                              textDecoration: 'none',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '6px'
                            }}
                          >
                            <FileText size={14} />
                            <span>Lihat CV</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Save Button */}
                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginBottom: '40px' }}>
                  <button
                    type="submit"
                    disabled={savingProfile}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '12px 28px',
                      background: '#49382D',
                      color: '#F7F3ED',
                      borderRadius: '4px',
                      border: 'none',
                      cursor: savingProfile ? 'not-allowed' : 'pointer',
                      fontSize: '14px',
                      fontWeight: 500,
                      opacity: savingProfile ? 0.7 : 1
                    }}
                  >
                    <Save size={16} />
                    <span>{savingProfile ? 'Menyimpan...' : 'Simpan Perubahan Profil'}</span>
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* TAB: SEO & OPENGRAPH SOCIAL SHARE (PILAR 1) */}
          {activeTab === 'seo' && (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px' }}>
                <div>
                  <h2 style={{ fontSize: '24px', fontWeight: 600, fontFamily: 'var(--font-heading)', color: '#49382D', margin: 0 }}>
                    Pengaturan SEO &amp; Pratinjau Berbagi Media Sosial (Pilar 1)
                  </h2>
                  <p style={{ color: '#8C7B6D', fontSize: '14px', margin: '4px 0 0' }}>
                    Kelola meta tags pencarian Google, kartu OpenGraph LinkedIn &amp; X (Twitter), serta pratinjau live saat tautan dibagikan.
                  </p>
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <span style={{ fontSize: '12px', background: '#E6F4EA', color: '#137333', padding: '6px 12px', borderRadius: '20px', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                    <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#137333', display: 'inline-block' }}></span>
                    JSON-LD &amp; OpenGraph Aktif
                  </span>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '28px', alignItems: 'flex-start' }}>
                {/* LEFT: SEO FORM */}
                <form
                  onSubmit={handleSaveSeo}
                  style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}
                >
                  {/* Card 1: Meta Titles */}
                  <div style={{ background: '#FFFFFF', padding: '24px', borderRadius: '8px', border: '1px solid #E8DED0' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                      <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#49382D', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Search size={17} color="#A88768" />
                        <span>1. Judul Meta Pencarian (Meta Title)</span>
                      </h3>
                      <span style={{ fontSize: '11px', color: '#8C7B6D' }}>Target: 50-60 Karakter</span>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                          <label style={{ fontSize: '12px', fontWeight: 600, color: '#A88768', margin: 0 }}>
                            Meta Title (English) *
                          </label>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span style={{ fontSize: '11px', color: (seoForm.metaTitleEn?.length || 0) > 60 ? '#DC3545' : '#28A745', fontWeight: 600 }}>
                              {seoForm.metaTitleEn?.length || 0} / 60 char
                            </span>
                            {renderTranslateBtn(seoForm.metaTitleId, 'id', 'en', (v) => setSeoForm(p => ({ ...p, metaTitleEn: v })), 'seo-title')}
                          </div>
                        </div>
                        <input
                          type="text"
                          required
                          value={seoForm.metaTitleEn}
                          onChange={(e) => {
                            const val = e.target.value;
                            setSeoForm(p => ({ ...p, metaTitleEn: val }));
                            triggerDebouncedTranslate(val, 'en', 'id', (v) => setSeoForm(p => ({ ...p, metaTitleId: v })), 'seo-title');
                          }}
                          onBlur={() => handleAutoTranslate(seoForm.metaTitleEn, 'en', 'id', seoForm.metaTitleId, (v) => setSeoForm(p => ({ ...p, metaTitleId: v })), 'seo-title')}
                          placeholder="Leticia Arinbi — Portfolio | Product Owner & UI/UX Designer"
                          style={{ width: '100%', padding: '9px 12px', borderRadius: '4px', border: '1px solid #E8DED0', fontSize: '13px' }}
                        />
                      </div>

                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                          <label style={{ fontSize: '12px', fontWeight: 600, color: '#A88768', margin: 0 }}>
                            Meta Title (Bahasa Indonesia) *
                          </label>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span style={{ fontSize: '11px', color: (seoForm.metaTitleId?.length || 0) > 60 ? '#DC3545' : '#28A745', fontWeight: 600 }}>
                              {seoForm.metaTitleId?.length || 0} / 60 char
                            </span>
                            {renderTranslateBtn(seoForm.metaTitleEn, 'en', 'id', (v) => setSeoForm(p => ({ ...p, metaTitleId: v })), 'seo-title')}
                          </div>
                        </div>
                        <input
                          type="text"
                          required
                          value={seoForm.metaTitleId}
                          onChange={(e) => {
                            const val = e.target.value;
                            setSeoForm(p => ({ ...p, metaTitleId: val }));
                            triggerDebouncedTranslate(val, 'id', 'en', (v) => setSeoForm(p => ({ ...p, metaTitleEn: v })), 'seo-title');
                          }}
                          onBlur={() => handleAutoTranslate(seoForm.metaTitleId, 'id', 'en', seoForm.metaTitleEn, (v) => setSeoForm(p => ({ ...p, metaTitleEn: v })), 'seo-title')}
                          placeholder="Leticia Arinbi — Portofolio | Product Owner & Desainer UI/UX"
                          style={{ width: '100%', padding: '9px 12px', borderRadius: '4px', border: '1px solid #E8DED0', fontSize: '13px' }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Card 2: Meta Descriptions */}
                  <div style={{ background: '#FFFFFF', padding: '24px', borderRadius: '8px', border: '1px solid #E8DED0' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                      <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#49382D', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <FileText size={17} color="#A88768" />
                        <span>2. Deskripsi Meta Pencarian (Meta Description)</span>
                      </h3>
                      <span style={{ fontSize: '11px', color: '#8C7B6D' }}>Target: 150-160 Karakter</span>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                          <label style={{ fontSize: '12px', fontWeight: 600, color: '#A88768', margin: 0 }}>
                            Meta Description (English) *
                          </label>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span style={{ fontSize: '11px', color: (seoForm.metaDescEn?.length || 0) > 160 ? '#DC3545' : '#28A745', fontWeight: 600 }}>
                              {seoForm.metaDescEn?.length || 0} / 160 char
                            </span>
                            {renderTranslateBtn(seoForm.metaDescId, 'id', 'en', (v) => setSeoForm(p => ({ ...p, metaDescEn: v })), 'seo-desc')}
                          </div>
                        </div>
                        <textarea
                          rows={3}
                          required
                          value={seoForm.metaDescEn}
                          onChange={(e) => {
                            const val = e.target.value;
                            setSeoForm(p => ({ ...p, metaDescEn: val }));
                            triggerDebouncedTranslate(val, 'en', 'id', (v) => setSeoForm(p => ({ ...p, metaDescId: v })), 'seo-desc');
                          }}
                          onBlur={() => handleAutoTranslate(seoForm.metaDescEn, 'en', 'id', seoForm.metaDescId, (v) => setSeoForm(p => ({ ...p, metaDescId: v })), 'seo-desc')}
                          placeholder="Explore the portfolio of Leticia Arinbi, an Information Management student, Product Owner, Data Analyst, and UI/UX Designer..."
                          style={{ width: '100%', padding: '9px 12px', borderRadius: '4px', border: '1px solid #E8DED0', fontSize: '13px', resize: 'vertical' }}
                        />
                      </div>

                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                          <label style={{ fontSize: '12px', fontWeight: 600, color: '#A88768', margin: 0 }}>
                            Meta Description (Bahasa Indonesia) *
                          </label>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span style={{ fontSize: '11px', color: (seoForm.metaDescId?.length || 0) > 160 ? '#DC3545' : '#28A745', fontWeight: 600 }}>
                              {seoForm.metaDescId?.length || 0} / 160 char
                            </span>
                            {renderTranslateBtn(seoForm.metaDescEn, 'en', 'id', (v) => setSeoForm(p => ({ ...p, metaDescId: v })), 'seo-desc')}
                          </div>
                        </div>
                        <textarea
                          rows={3}
                          required
                          value={seoForm.metaDescId}
                          onChange={(e) => {
                            const val = e.target.value;
                            setSeoForm(p => ({ ...p, metaDescId: val }));
                            triggerDebouncedTranslate(val, 'id', 'en', (v) => setSeoForm(p => ({ ...p, metaDescEn: v })), 'seo-desc');
                          }}
                          onBlur={() => handleAutoTranslate(seoForm.metaDescId, 'id', 'en', seoForm.metaDescEn, (v) => setSeoForm(p => ({ ...p, metaDescEn: v })), 'seo-desc')}
                          placeholder="Jelajahi portofolio Leticia Arinbi, mahasiswa Manajemen Informatika, Product Owner, Analis Data, dan Desainer UI/UX..."
                          style={{ width: '100%', padding: '9px 12px', borderRadius: '4px', border: '1px solid #E8DED0', fontSize: '13px', resize: 'vertical' }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Card 3: Keywords & Canonical */}
                  <div style={{ background: '#FFFFFF', padding: '24px', borderRadius: '8px', border: '1px solid #E8DED0' }}>
                    <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#49382D', margin: '0 0 16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <Globe size={17} color="#A88768" />
                      <span>3. Kata Kunci &amp; Identitas Entitas Web</span>
                    </h3>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                      <div>
                        <label style={{ fontSize: '12px', fontWeight: 600, color: '#A88768', display: 'block', marginBottom: '4px' }}>
                          Fokus Kata Kunci (Keywords, pisahkan dengan koma)
                        </label>
                        <input
                          type="text"
                          value={seoForm.keywords}
                          onChange={(e) => setSeoForm(p => ({ ...p, keywords: e.target.value }))}
                          placeholder="Leticia Arinbi, Product Owner, UI/UX Designer, Data Analyst, Portfolio"
                          style={{ width: '100%', padding: '9px 12px', borderRadius: '4px', border: '1px solid #E8DED0', fontSize: '13px' }}
                        />
                      </div>

                      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '12px' }}>
                        <div>
                          <label style={{ fontSize: '12px', fontWeight: 600, color: '#A88768', display: 'block', marginBottom: '4px' }}>
                            URL Kanonikal Resmi
                          </label>
                          <input
                            type="url"
                            value={seoForm.canonicalUrl}
                            onChange={(e) => setSeoForm(p => ({ ...p, canonicalUrl: e.target.value }))}
                            placeholder="https://leticiaarinbi.com"
                            style={{ width: '100%', padding: '9px 12px', borderRadius: '4px', border: '1px solid #E8DED0', fontSize: '13px' }}
                          />
                        </div>
                        <div>
                          <label style={{ fontSize: '12px', fontWeight: 600, color: '#A88768', display: 'block', marginBottom: '4px' }}>
                            Twitter / X Handle
                          </label>
                          <input
                            type="text"
                            value={seoForm.twitterHandle}
                            onChange={(e) => setSeoForm(p => ({ ...p, twitterHandle: e.target.value }))}
                            placeholder="@leticiaarinbi"
                            style={{ width: '100%', padding: '9px 12px', borderRadius: '4px', border: '1px solid #E8DED0', fontSize: '13px' }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Card 4: OpenGraph Social Banner */}
                  <div style={{ background: '#FFFFFF', padding: '24px', borderRadius: '8px', border: '1px solid #E8DED0' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                      <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#49382D', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Share2 size={17} color="#A88768" />
                        <span>4. Banner Berbagi Sosial (OpenGraph 1200×630)</span>
                      </h3>
                      <span style={{ fontSize: '11px', color: '#8C7B6D' }}>Rasio 1.91 : 1</span>
                    </div>

                    <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                      <div
                        style={{
                          width: '160px',
                          height: '84px',
                          borderRadius: '6px',
                          overflow: 'hidden',
                          background: '#F7F3ED',
                          border: '1px solid #E8DED0',
                          flexShrink: 0,
                          position: 'relative'
                        }}
                      >
                        <img
                          src={seoForm.ogImage || '/assets/images/profile.jpeg'}
                          alt="OpenGraph Preview Banner"
                          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                      </div>

                      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <input
                          type="text"
                          value={seoForm.ogImage}
                          onChange={(e) => setSeoForm(p => ({ ...p, ogImage: e.target.value }))}
                          placeholder="/assets/images/profile.jpeg atau URL banner..."
                          style={{ width: '100%', padding: '8px 12px', borderRadius: '4px', border: '1px solid #E8DED0', fontSize: '12px' }}
                        />
                        <div style={{ display: 'flex', gap: '8px' }}>
                          <label
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '6px',
                              padding: '6px 14px',
                              background: '#F7F3ED',
                              border: '1px solid #E8DED0',
                              borderRadius: '4px',
                              cursor: 'pointer',
                              fontSize: '12px',
                              fontWeight: 500,
                              color: '#49382D'
                            }}
                          >
                            <Upload size={13} />
                            <span>Unggah Banner Baru</span>
                            <input
                              type="file"
                              accept="image/*"
                              onChange={(e) => handleFileUpload(e, 'seo')}
                              style={{ display: 'none' }}
                            />
                          </label>
                          <button
                            type="button"
                            onClick={() => setSeoForm(p => ({ ...p, ogImage: profileForm.avatar || '/assets/images/profile.jpeg' }))}
                            style={{
                              padding: '6px 12px',
                              background: '#FFFFFF',
                              border: '1px solid #E8DED0',
                              borderRadius: '4px',
                              cursor: 'pointer',
                              fontSize: '12px',
                              color: '#8C7B6D'
                            }}
                          >
                            Gunakan Foto Profil
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <div>
                    <button
                      type="submit"
                      disabled={savingSeo}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        padding: '12px 28px',
                        background: '#49382D',
                        color: '#F7F3ED',
                        borderRadius: '4px',
                        border: 'none',
                        cursor: savingSeo ? 'not-allowed' : 'pointer',
                        fontSize: '14px',
                        fontWeight: 600,
                        opacity: savingSeo ? 0.7 : 1
                      }}
                    >
                      <Save size={16} />
                      <span>{savingSeo ? 'Menyimpan...' : 'Simpan Pengaturan SEO & OpenGraph'}</span>
                    </button>
                  </div>
                </form>

                {/* RIGHT: INTERACTIVE LIVE SIMULATOR */}
                <div style={{ position: 'sticky', top: '24px', background: '#FFFFFF', borderRadius: '8px', border: '1px solid #E8DED0', padding: '24px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <Eye size={18} color="#A88768" />
                      <h3 style={{ fontSize: '15px', fontWeight: 600, color: '#49382D', margin: 0 }}>
                        Simulator Pratinjau Interaktif
                      </h3>
                    </div>
                    {/* Switch language for preview */}
                    <div style={{ display: 'flex', background: '#F7F3ED', padding: '2px', borderRadius: '4px', border: '1px solid #E8DED0' }}>
                      <button
                        type="button"
                        onClick={() => setSimulatorLang('en')}
                        style={{
                          padding: '3px 8px',
                          fontSize: '11px',
                          fontWeight: 600,
                          borderRadius: '3px',
                          border: 'none',
                          cursor: 'pointer',
                          background: simulatorLang === 'en' ? '#49382D' : 'transparent',
                          color: simulatorLang === 'en' ? '#F7F3ED' : '#8C7B6D'
                        }}
                      >
                        EN
                      </button>
                      <button
                        type="button"
                        onClick={() => setSimulatorLang('id')}
                        style={{
                          padding: '3px 8px',
                          fontSize: '11px',
                          fontWeight: 600,
                          borderRadius: '3px',
                          border: 'none',
                          cursor: 'pointer',
                          background: simulatorLang === 'id' ? '#49382D' : 'transparent',
                          color: simulatorLang === 'id' ? '#F7F3ED' : '#8C7B6D'
                        }}
                      >
                        ID
                      </button>
                    </div>
                  </div>

                  <p style={{ fontSize: '12px', color: '#8C7B6D', margin: '0 0 16px' }}>
                    Tampilan nyata secara real-time saat portofolio Anda muncul di mesin pencari atau dibagikan ke media sosial.
                  </p>

                  {/* Platform Selector Tabs */}
                  <div style={{ display: 'flex', gap: '6px', marginBottom: '18px', borderBottom: '1px solid #E8DED0', paddingBottom: '10px' }}>
                    <button
                      type="button"
                      onClick={() => setSimulatorPlatform('google')}
                      style={{
                        padding: '6px 12px',
                        fontSize: '12px',
                        fontWeight: simulatorPlatform === 'google' ? 600 : 500,
                        borderRadius: '4px',
                        border: 'none',
                        cursor: 'pointer',
                        background: simulatorPlatform === 'google' ? '#E8DED0' : 'transparent',
                        color: simulatorPlatform === 'google' ? '#49382D' : '#8C7B6D'
                      }}
                    >
                      Google Search
                    </button>
                    <button
                      type="button"
                      onClick={() => setSimulatorPlatform('linkedin')}
                      style={{
                        padding: '6px 12px',
                        fontSize: '12px',
                        fontWeight: simulatorPlatform === 'linkedin' ? 600 : 500,
                        borderRadius: '4px',
                        border: 'none',
                        cursor: 'pointer',
                        background: simulatorPlatform === 'linkedin' ? '#E8DED0' : 'transparent',
                        color: simulatorPlatform === 'linkedin' ? '#49382D' : '#8C7B6D'
                      }}
                    >
                      LinkedIn Post
                    </button>
                    <button
                      type="button"
                      onClick={() => setSimulatorPlatform('twitter')}
                      style={{
                        padding: '6px 12px',
                        fontSize: '12px',
                        fontWeight: simulatorPlatform === 'twitter' ? 600 : 500,
                        borderRadius: '4px',
                        border: 'none',
                        cursor: 'pointer',
                        background: simulatorPlatform === 'twitter' ? '#E8DED0' : 'transparent',
                        color: simulatorPlatform === 'twitter' ? '#49382D' : '#8C7B6D'
                      }}
                    >
                      Twitter / X Card
                    </button>
                  </div>

                  {/* 1. GOOGLE SERP SIMULATOR */}
                  {simulatorPlatform === 'google' && (
                    <div style={{ background: '#FFFFFF', padding: '16px', borderRadius: '8px', border: '1px solid #DFE1E5', boxShadow: '0 1px 6px rgba(32,33,36,0.1)' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                        <div style={{ width: '24px', height: '24px', borderRadius: '50%', background: '#F1F3F4', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', fontWeight: 700, color: '#49382D' }}>
                          LA
                        </div>
                        <div>
                          <p style={{ margin: 0, fontSize: '13px', color: '#202124', fontWeight: 500, lineHeight: 1.2 }}>Leticia Arinbi</p>
                          <p style={{ margin: 0, fontSize: '11px', color: '#4D5156', lineHeight: 1.2 }}>https://leticiaarinbi.com › portfolio</p>
                        </div>
                      </div>
                      <h4 style={{ margin: '6px 0 4px', fontSize: '18px', color: '#1A0DAB', fontWeight: 400, cursor: 'pointer', lineHeight: 1.3 }}>
                        {simulatorLang === 'en' ? (seoForm.metaTitleEn || 'Leticia Arinbi — Portfolio | Product Owner & UI/UX Designer') : (seoForm.metaTitleId || 'Leticia Arinbi — Portofolio | Product Owner & Desainer UI/UX')}
                      </h4>
                      <p style={{ margin: 0, fontSize: '13px', color: '#4D5156', lineHeight: 1.45 }}>
                        {simulatorLang === 'en' ? (seoForm.metaDescEn || 'Explore the portfolio of Leticia Arinbi...') : (seoForm.metaDescId || 'Jelajahi portofolio Leticia Arinbi...')}
                      </p>
                    </div>
                  )}

                  {/* 2. LINKEDIN SHARE CARD SIMULATOR */}
                  {simulatorPlatform === 'linkedin' && (
                    <div style={{ background: '#FFFFFF', borderRadius: '8px', border: '1px solid #E0E0E0', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
                      <div style={{ padding: '12px 14px', display: 'flex', alignItems: 'center', gap: '10px', borderBottom: '1px solid #F0F0F0' }}>
                        <div style={{ width: '36px', height: '36px', borderRadius: '50%', overflow: 'hidden', background: '#F7F3ED' }}>
                          <img src={profileForm.avatar || '/assets/images/profile.jpeg'} alt="Author" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        </div>
                        <div>
                          <p style={{ margin: 0, fontSize: '13px', fontWeight: 600, color: '#191919' }}>Leticia Arinbi</p>
                          <p style={{ margin: 0, fontSize: '11px', color: '#666666' }}>Product Owner &amp; UI/UX Designer • Baru saja</p>
                        </div>
                      </div>
                      <div style={{ height: '160px', width: '100%', background: '#F7F3ED', position: 'relative', overflow: 'hidden' }}>
                        <img
                          src={seoForm.ogImage || '/assets/images/profile.jpeg'}
                          alt="OpenGraph banner"
                          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                      </div>
                      <div style={{ padding: '12px 14px', background: '#F9FAFB' }}>
                        <p style={{ margin: '0 0 2px', fontSize: '11px', color: '#666666', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                          LETICIAARINBI.COM
                        </p>
                        <h4 style={{ margin: '0 0 4px', fontSize: '14px', fontWeight: 600, color: '#191919', lineHeight: 1.3 }}>
                          {simulatorLang === 'en' ? (seoForm.metaTitleEn || 'Leticia Arinbi — Portfolio') : (seoForm.metaTitleId || 'Leticia Arinbi — Portofolio')}
                        </h4>
                        <p style={{ margin: 0, fontSize: '12px', color: '#666666', lineHeight: 1.35, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                          {simulatorLang === 'en' ? seoForm.metaDescEn : seoForm.metaDescId}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* 3. TWITTER / X CARD SIMULATOR */}
                  {simulatorPlatform === 'twitter' && (
                    <div style={{ background: '#FFFFFF', borderRadius: '12px', border: '1px solid #CFD9DE', overflow: 'hidden' }}>
                      <div style={{ height: '160px', width: '100%', background: '#F7F3ED', position: 'relative' }}>
                        <img
                          src={seoForm.ogImage || '/assets/images/profile.jpeg'}
                          alt="Twitter card banner"
                          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                        <div style={{ position: 'absolute', bottom: '8px', left: '8px', background: 'rgba(0,0,0,0.7)', color: '#FFFFFF', fontSize: '10px', padding: '2px 8px', borderRadius: '4px' }}>
                          leticiaarinbi.com
                        </div>
                      </div>
                      <div style={{ padding: '12px 14px' }}>
                        <h4 style={{ margin: '0 0 4px', fontSize: '13px', fontWeight: 600, color: '#0F1419', lineHeight: 1.3 }}>
                          {simulatorLang === 'en' ? seoForm.metaTitleEn : seoForm.metaTitleId}
                        </h4>
                        <p style={{ margin: 0, fontSize: '12px', color: '#536471', lineHeight: 1.35, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                          {simulatorLang === 'en' ? seoForm.metaDescEn : seoForm.metaDescId}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* TAB 7: SECURITY & ACCOUNT SETTINGS */}
          {activeTab === 'security' && (
            <div>
              <div style={{ marginBottom: '24px' }}>
                <h2 style={{ fontSize: '24px', fontWeight: 600, fontFamily: 'var(--font-heading)', color: '#49382D' }}>
                  Keamanan Akun &amp; Kredensial Admin
                </h2>
                <p style={{ color: '#8C7B6D', fontSize: '14px' }}>
                  Perbarui alamat email login CMS dan ganti kata sandi administrator untuk menjaga keamanan website Anda.
                </p>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '24px', alignItems: 'flex-start' }}>
                <form
                  onSubmit={handleSaveSecurity}
                  style={{
                    background: '#FFFFFF',
                    padding: '28px',
                    borderRadius: '8px',
                    border: '1px solid #E8DED0',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '20px'
                  }}
                >
                  <div>
                    <label style={{ fontSize: '13px', fontWeight: 600, color: '#49382D', display: 'block', marginBottom: '6px' }}>
                      Email Login CMS Saat Ini
                    </label>
                    <input
                      type="email"
                      value={securityForm.newEmail || currentUser?.email || ''}
                      onChange={(e) => setSecurityForm({ ...securityForm, newEmail: e.target.value })}
                      placeholder="admin@leticiaarinbi.com"
                      style={{ width: '100%', padding: '10px 14px', borderRadius: '4px', border: '1px solid #E8DED0', fontSize: '13px' }}
                    />
                    <p style={{ fontSize: '11px', color: '#8C7B6D', margin: '4px 0 0' }}>
                      Email ini digunakan untuk masuk ke dashboard CMS admin.
                    </p>
                  </div>

                  <div style={{ borderTop: '1px solid #F0EAE1', paddingTop: '16px' }}>
                    <label style={{ fontSize: '13px', fontWeight: 600, color: '#49382D', display: 'block', marginBottom: '6px' }}>
                      Password Baru (Opsional)
                    </label>
                    <input
                      type="password"
                      value={securityForm.newPassword}
                      onChange={(e) => setSecurityForm({ ...securityForm, newPassword: e.target.value })}
                      placeholder="Minimal 6 karakter (kosongkan jika tidak ingin mengubah)"
                      style={{ width: '100%', padding: '10px 14px', borderRadius: '4px', border: '1px solid #E8DED0', fontSize: '13px' }}
                    />
                  </div>

                  <div>
                    <label style={{ fontSize: '13px', fontWeight: 600, color: '#49382D', display: 'block', marginBottom: '6px' }}>
                      Konfirmasi Password Baru
                    </label>
                    <input
                      type="password"
                      value={securityForm.confirmPassword}
                      onChange={(e) => setSecurityForm({ ...securityForm, confirmPassword: e.target.value })}
                      placeholder="Ulangi password baru Anda"
                      style={{ width: '100%', padding: '10px 14px', borderRadius: '4px', border: '1px solid #E8DED0', fontSize: '13px' }}
                    />
                  </div>

                  <div style={{ borderTop: '1px solid #F0EAE1', paddingTop: '16px' }}>
                    <label style={{ fontSize: '13px', fontWeight: 700, color: '#DC3545', display: 'block', marginBottom: '6px' }}>
                      Password Saat Ini (Wajib Untuk Konfirmasi) *
                    </label>
                    <input
                      type="password"
                      required
                      value={securityForm.currentPassword}
                      onChange={(e) => setSecurityForm({ ...securityForm, currentPassword: e.target.value })}
                      placeholder="Masukkan password admin saat ini"
                      style={{ width: '100%', padding: '10px 14px', borderRadius: '4px', border: '1px solid #DC3545', fontSize: '13px' }}
                    />
                    <p style={{ fontSize: '11px', color: '#8C7B6D', margin: '4px 0 0' }}>
                      Demi keamanan, Anda wajib memasukkan password lama sebelum perubahan dapat disimpan.
                    </p>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '10px' }}>
                    <button
                      type="submit"
                      disabled={savingSecurity}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        padding: '12px 28px',
                        background: '#49382D',
                        color: '#F7F3ED',
                        borderRadius: '4px',
                        border: 'none',
                        cursor: savingSecurity ? 'not-allowed' : 'pointer',
                        fontSize: '14px',
                        fontWeight: 600,
                        opacity: savingSecurity ? 0.7 : 1
                      }}
                    >
                      <Lock size={16} />
                      <span>{savingSecurity ? 'Menyimpan...' : 'Perbarui Kredensial Keamanan'}</span>
                    </button>
                  </div>
                </form>

                {/* Security Tips Card */}
                <div style={{ background: '#FFFFFF', padding: '24px', borderRadius: '8px', border: '1px solid #E8DED0', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#A88768' }}>
                    <ShieldCheck size={20} />
                    <h4 style={{ fontSize: '14px', fontWeight: 600, margin: 0, color: '#49382D' }}>
                      Standar Keamanan
                    </h4>
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '12px', color: '#8C7B6D', lineHeight: 1.6, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <li>
                      Password disimpan secara aman dengan hashing <b>SHA-256 + Salted cryptographic hash</b>.
                    </li>
                    <li>
                      Sesi terproteksi dengan <b>HTTP-only Secure Cookie</b>.
                    </li>
                    <li>
                      Gunakan kombinasi huruf besar, kecil, angka, dan simbol untuk keamanan maksimal saat online.
                    </li>
                    <li>
                      Jika email diubah, token sesi akan otomatis diperbarui tanpa perlu login ulang.
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* MODAL: Tambah / Edit Pengalaman */}
      {showExpModal && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(73, 56, 45, 0.6)',
            backdropFilter: 'blur(4px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: '24px'
          }}
        >
          <div
            style={{
              background: '#FFFFFF',
              borderRadius: '8px',
              maxWidth: '600px',
              width: '100%',
              maxHeight: '90vh',
              overflowY: 'auto',
              padding: '32px',
              boxShadow: '0 20px 48px rgba(0,0,0,0.2)'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h3 style={{ fontSize: '20px', fontWeight: 600, fontFamily: 'var(--font-heading)', color: '#49382D', margin: 0 }}>
                {editingExp ? 'Edit Pengalaman' : 'Tambah Pengalaman Baru'}
              </h3>
              <button
                onClick={() => setShowExpModal(false)}
                style={{ background: 'none', border: 'none', fontSize: '22px', cursor: 'pointer', color: '#8C7B6D' }}
              >
                ×
              </button>
            </div>

            <form onSubmit={handleSaveExp} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                    <label style={{ fontSize: '12px', fontWeight: 600, color: '#A88768', margin: 0 }}>
                      Posisi / Peran (EN) *
                    </label>
                    {renderTranslateBtn(expForm.roleId, 'id', 'en', (v) => setExpForm(p => ({ ...p, roleEn: v })), 'exp-role')}
                  </div>
                  <input
                    type="text"
                    required
                    placeholder="Staff of Public Relations"
                    value={expForm.roleEn}
                    onChange={(e) => {
                      const val = e.target.value;
                      setExpForm(p => ({ ...p, roleEn: val }));
                      triggerDebouncedTranslate(val, 'en', 'id', (v) => setExpForm(p => ({ ...p, roleId: v })), 'exp-role');
                    }}
                    onBlur={() => handleAutoTranslate(expForm.roleEn, 'en', 'id', expForm.roleId, (v) => setExpForm(p => ({ ...p, roleId: v })), 'exp-role')}
                    style={{ width: '100%', padding: '8px 12px', borderRadius: '4px', border: '1px solid #E8DED0', fontSize: '13px' }}
                  />
                </div>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                    <label style={{ fontSize: '12px', fontWeight: 600, color: '#A88768', margin: 0 }}>
                      Posisi / Peran (ID) *
                    </label>
                    {renderTranslateBtn(expForm.roleEn, 'en', 'id', (v) => setExpForm(p => ({ ...p, roleId: v })), 'exp-role')}
                  </div>
                  <input
                    type="text"
                    required
                    placeholder="Staff Hubungan Masyarakat"
                    value={expForm.roleId}
                    onChange={(e) => {
                      const val = e.target.value;
                      setExpForm(p => ({ ...p, roleId: val }));
                      triggerDebouncedTranslate(val, 'id', 'en', (v) => setExpForm(p => ({ ...p, roleEn: v })), 'exp-role');
                    }}
                    onBlur={() => handleAutoTranslate(expForm.roleId, 'id', 'en', expForm.roleEn, (v) => setExpForm(p => ({ ...p, roleEn: v })), 'exp-role')}
                    style={{ width: '100%', padding: '8px 12px', borderRadius: '4px', border: '1px solid #E8DED0', fontSize: '13px' }}
                  />
                </div>
              </div>

              <div>
                <label style={{ fontSize: '12px', fontWeight: 600, color: '#A88768', display: 'block', marginBottom: '4px' }}>
                  Organisasi / Perusahaan *
                </label>
                <input
                  type="text"
                  required
                  placeholder="HMJ Teknologi Informasi — Politeknik Negeri Padang"
                  value={expForm.org}
                  onChange={(e) => setExpForm({ ...expForm, org: e.target.value })}
                  style={{ width: '100%', padding: '8px 12px', borderRadius: '4px', border: '1px solid #E8DED0', fontSize: '13px' }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                    <label style={{ fontSize: '12px', fontWeight: 600, color: '#A88768', margin: 0 }}>
                      Periode Waktu (EN) *
                    </label>
                    {renderTranslateBtn(expForm.periodId, 'id', 'en', (v) => setExpForm(p => ({ ...p, periodEn: v })), 'exp-period')}
                  </div>
                  <input
                    type="text"
                    required
                    placeholder="2026 — Present"
                    value={expForm.periodEn}
                    onChange={(e) => {
                      const val = e.target.value;
                      setExpForm(p => ({ ...p, periodEn: val }));
                      triggerDebouncedTranslate(val, 'en', 'id', (v) => setExpForm(p => ({ ...p, periodId: v })), 'exp-period');
                    }}
                    onBlur={() => handleAutoTranslate(expForm.periodEn, 'en', 'id', expForm.periodId, (v) => setExpForm(p => ({ ...p, periodId: v })), 'exp-period')}
                    style={{ width: '100%', padding: '8px 12px', borderRadius: '4px', border: '1px solid #E8DED0', fontSize: '13px' }}
                  />
                </div>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                    <label style={{ fontSize: '12px', fontWeight: 600, color: '#A88768', margin: 0 }}>
                      Periode Waktu (ID) *
                    </label>
                    {renderTranslateBtn(expForm.periodEn, 'en', 'id', (v) => setExpForm(p => ({ ...p, periodId: v })), 'exp-period')}
                  </div>
                  <input
                    type="text"
                    required
                    placeholder="2026 — Sekarang"
                    value={expForm.periodId}
                    onChange={(e) => {
                      const val = e.target.value;
                      setExpForm(p => ({ ...p, periodId: val }));
                      triggerDebouncedTranslate(val, 'id', 'en', (v) => setExpForm(p => ({ ...p, periodEn: v })), 'exp-period');
                    }}
                    onBlur={() => handleAutoTranslate(expForm.periodId, 'id', 'en', expForm.periodEn, (v) => setExpForm(p => ({ ...p, periodEn: v })), 'exp-period')}
                    style={{ width: '100%', padding: '8px 12px', borderRadius: '4px', border: '1px solid #E8DED0', fontSize: '13px' }}
                  />
                </div>
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                  <label style={{ fontSize: '12px', fontWeight: 600, color: '#A88768', margin: 0 }}>
                    Deskripsi Tanggung Jawab / Pencapaian (English)
                  </label>
                  {renderTranslateBtn(expForm.descId, 'id', 'en', (v) => setExpForm(p => ({ ...p, descEn: v })), 'exp-desc')}
                </div>
                <textarea
                  rows={3}
                  value={expForm.descEn}
                  onChange={(e) => {
                    const val = e.target.value;
                    setExpForm(p => ({ ...p, descEn: val }));
                    triggerDebouncedTranslate(val, 'en', 'id', (v) => setExpForm(p => ({ ...p, descId: v })), 'exp-desc');
                  }}
                  onBlur={() => handleAutoTranslate(expForm.descEn, 'en', 'id', expForm.descId, (v) => setExpForm(p => ({ ...p, descId: v })), 'exp-desc')}
                  style={{ width: '100%', padding: '8px 12px', borderRadius: '4px', border: '1px solid #E8DED0', fontSize: '13px' }}
                />
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                  <label style={{ fontSize: '12px', fontWeight: 600, color: '#A88768', margin: 0 }}>
                    Deskripsi Tanggung Jawab / Pencapaian (Bahasa Indonesia)
                  </label>
                  {renderTranslateBtn(expForm.descEn, 'en', 'id', (v) => setExpForm(p => ({ ...p, descId: v })), 'exp-desc')}
                </div>
                <textarea
                  rows={3}
                  value={expForm.descId}
                  onChange={(e) => {
                    const val = e.target.value;
                    setExpForm(p => ({ ...p, descId: val }));
                    triggerDebouncedTranslate(val, 'id', 'en', (v) => setExpForm(p => ({ ...p, descEn: v })), 'exp-desc');
                  }}
                  onBlur={() => handleAutoTranslate(expForm.descId, 'id', 'en', expForm.descEn, (v) => setExpForm(p => ({ ...p, descEn: v })), 'exp-desc')}
                  style={{ width: '100%', padding: '8px 12px', borderRadius: '4px', border: '1px solid #E8DED0', fontSize: '13px' }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <label style={{ fontSize: '12px', fontWeight: 600, color: '#A88768', display: 'block', marginBottom: '4px' }}>
                    Urutan Tampilan
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={expForm.order}
                    onChange={(e) => setExpForm({ ...expForm, order: Number(e.target.value) })}
                    style={{ width: '100%', padding: '8px 12px', borderRadius: '4px', border: '1px solid #E8DED0', fontSize: '13px' }}
                  />
                </div>
                <div>
                  <label style={{ fontSize: '12px', fontWeight: 600, color: '#A88768', display: 'block', marginBottom: '4px' }}>
                    Status
                  </label>
                  <select
                    value={expForm.published ? 'true' : 'false'}
                    onChange={(e) => setExpForm({ ...expForm, published: e.target.value === 'true' })}
                    style={{ width: '100%', padding: '8px 12px', borderRadius: '4px', border: '1px solid #E8DED0', fontSize: '13px', background: '#FFFFFF' }}
                  >
                    <option value="true">Publikasikan (Aktif)</option>
                    <option value="false">Draf (Sembunyikan)</option>
                  </select>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '12px' }}>
                <button
                  type="button"
                  onClick={() => setShowExpModal(false)}
                  style={{ padding: '10px 18px', background: '#F7F3ED', border: '1px solid #E8DED0', borderRadius: '4px', cursor: 'pointer', fontSize: '13px' }}
                >
                  Batal
                </button>
                <button
                  type="submit"
                  style={{ padding: '10px 24px', background: '#49382D', color: '#F7F3ED', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 500, fontSize: '13px' }}
                >
                  {editingExp ? 'Simpan Perubahan' : 'Buat Pengalaman'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: Tambah / Edit Sertifikat */}
      {showCertModal && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(73, 56, 45, 0.6)',
            backdropFilter: 'blur(4px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: '24px'
          }}
        >
          <div
            style={{
              background: '#FFFFFF',
              borderRadius: '8px',
              maxWidth: '560px',
              width: '100%',
              maxHeight: '90vh',
              overflowY: 'auto',
              padding: '32px',
              boxShadow: '0 20px 48px rgba(0,0,0,0.2)'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h3 style={{ fontSize: '20px', fontWeight: 600, fontFamily: 'var(--font-heading)', color: '#49382D', margin: 0 }}>
                {editingCert 
                  ? (certForm.type === 'EDUCATION' ? 'Edit Riwayat Pendidikan' : 'Edit Sertifikat / Lisensi')
                  : (certForm.type === 'EDUCATION' ? 'Tambah Riwayat Pendidikan Baru' : 'Tambah Sertifikat Baru')}
              </h3>
              <button
                onClick={() => setShowCertModal(false)}
                style={{ background: 'none', border: 'none', fontSize: '22px', cursor: 'pointer', color: '#8C7B6D' }}
              >
                ×
              </button>
            </div>

            <form onSubmit={handleSaveCert} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {/* Type Switcher */}
              <div style={{ display: 'flex', gap: '8px', padding: '4px', background: '#F7F3ED', borderRadius: '6px' }}>
                <button
                  type="button"
                  onClick={() => setCertForm(p => ({ ...p, type: 'EDUCATION' }))}
                  style={{
                    flex: 1,
                    padding: '8px 12px',
                    borderRadius: '4px',
                    border: 'none',
                    fontSize: '12px',
                    fontWeight: 600,
                    cursor: 'pointer',
                    background: certForm.type === 'EDUCATION' ? '#49382D' : 'transparent',
                    color: certForm.type === 'EDUCATION' ? '#FFFFFF' : '#8C7B6D',
                    transition: 'all 0.2s ease'
                  }}
                >
                  🎓 Pendidikan Formal (Education)
                </button>
                <button
                  type="button"
                  onClick={() => setCertForm(p => ({ ...p, type: 'CERTIFICATION' }))}
                  style={{
                    flex: 1,
                    padding: '8px 12px',
                    borderRadius: '4px',
                    border: 'none',
                    fontSize: '12px',
                    fontWeight: 600,
                    cursor: 'pointer',
                    background: certForm.type === 'CERTIFICATION' ? '#49382D' : 'transparent',
                    color: certForm.type === 'CERTIFICATION' ? '#FFFFFF' : '#8C7B6D',
                    transition: 'all 0.2s ease'
                  }}
                >
                  📜 Sertifikat & Lisensi (Certification)
                </button>
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                  <label style={{ fontSize: '12px', fontWeight: 600, color: '#A88768', margin: 0 }}>
                    {certForm.type === 'EDUCATION' ? 'Nama Institusi / Kampus (English) *' : 'Judul Sertifikat (English) *'}
                  </label>
                  {renderTranslateBtn(certForm.titleId, 'id', 'en', (v) => setCertForm(p => ({ ...p, titleEn: v })), 'cert-title')}
                </div>
                <input
                  type="text"
                  required
                  placeholder={certForm.type === 'EDUCATION' ? 'Politeknik Negeri Padang' : 'AWS Academy Cloud Foundations'}
                  value={certForm.titleEn}
                  onChange={(e) => {
                    const val = e.target.value;
                    setCertForm(p => ({ ...p, titleEn: val }));
                    triggerDebouncedTranslate(val, 'en', 'id', (v) => setCertForm(p => ({ ...p, titleId: v })), 'cert-title');
                  }}
                  onBlur={() => handleAutoTranslate(certForm.titleEn, 'en', 'id', certForm.titleId, (v) => setCertForm(p => ({ ...p, titleId: v })), 'cert-title')}
                  style={{ width: '100%', padding: '8px 12px', borderRadius: '4px', border: '1px solid #E8DED0', fontSize: '13px' }}
                />
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                  <label style={{ fontSize: '12px', fontWeight: 600, color: '#A88768', margin: 0 }}>
                    {certForm.type === 'EDUCATION' ? 'Nama Institusi / Kampus (Bahasa Indonesia)' : 'Judul Sertifikat (Bahasa Indonesia)'}
                  </label>
                  {renderTranslateBtn(certForm.titleEn, 'en', 'id', (v) => setCertForm(p => ({ ...p, titleId: v })), 'cert-title')}
                </div>
                <input
                  type="text"
                  placeholder={certForm.type === 'EDUCATION' ? 'Politeknik Negeri Padang' : 'AWS Academy Cloud Foundations'}
                  value={certForm.titleId}
                  onChange={(e) => {
                    const val = e.target.value;
                    setCertForm(p => ({ ...p, titleId: val }));
                    triggerDebouncedTranslate(val, 'id', 'en', (v) => setCertForm(p => ({ ...p, titleEn: v })), 'cert-title');
                  }}
                  onBlur={() => handleAutoTranslate(certForm.titleId, 'id', 'en', certForm.titleEn, (v) => setCertForm(p => ({ ...p, titleEn: v })), 'cert-title')}
                  style={{ width: '100%', padding: '8px 12px', borderRadius: '4px', border: '1px solid #E8DED0', fontSize: '13px' }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                    <label style={{ fontSize: '12px', fontWeight: 600, color: '#A88768', margin: 0 }}>
                      {certForm.type === 'EDUCATION' ? 'Jurusan / Prodi (EN)' : 'Penerbit / Organisasi (EN)'}
                    </label>
                    {renderTranslateBtn(certForm.subtitleId, 'id', 'en', (v) => setCertForm(p => ({ ...p, subtitleEn: v })), 'cert-sub')}
                  </div>
                  <input
                    type="text"
                    placeholder={certForm.type === 'EDUCATION' ? 'Information Management Study Program' : 'Amazon Web Services'}
                    value={certForm.subtitleEn}
                    onChange={(e) => {
                      const val = e.target.value;
                      setCertForm(p => ({ ...p, subtitleEn: val }));
                      triggerDebouncedTranslate(val, 'en', 'id', (v) => setCertForm(p => ({ ...p, subtitleId: v })), 'cert-sub');
                    }}
                    onBlur={() => handleAutoTranslate(certForm.subtitleEn, 'en', 'id', certForm.subtitleId, (v) => setCertForm(p => ({ ...p, subtitleId: v })), 'cert-sub')}
                    style={{ width: '100%', padding: '8px 12px', borderRadius: '4px', border: '1px solid #E8DED0', fontSize: '13px' }}
                  />
                </div>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                    <label style={{ fontSize: '12px', fontWeight: 600, color: '#A88768', margin: 0 }}>
                      {certForm.type === 'EDUCATION' ? 'Jurusan / Prodi (ID)' : 'Penerbit / Organisasi (ID)'}
                    </label>
                    {renderTranslateBtn(certForm.subtitleEn, 'en', 'id', (v) => setCertForm(p => ({ ...p, subtitleId: v })), 'cert-sub')}
                  </div>
                  <input
                    type="text"
                    placeholder={certForm.type === 'EDUCATION' ? 'Program Studi Manajemen Informatika' : 'Amazon Web Services'}
                    value={certForm.subtitleId}
                    onChange={(e) => {
                      const val = e.target.value;
                      setCertForm(p => ({ ...p, subtitleId: val }));
                      triggerDebouncedTranslate(val, 'id', 'en', (v) => setCertForm(p => ({ ...p, subtitleEn: v })), 'cert-sub');
                    }}
                    onBlur={() => handleAutoTranslate(certForm.subtitleId, 'id', 'en', certForm.subtitleEn, (v) => setCertForm(p => ({ ...p, subtitleEn: v })), 'cert-sub')}
                    style={{ width: '100%', padding: '8px 12px', borderRadius: '4px', border: '1px solid #E8DED0', fontSize: '13px' }}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                    <label style={{ fontSize: '12px', fontWeight: 600, color: '#A88768', margin: 0 }}>
                      Label Badge (EN)
                    </label>
                    {renderTranslateBtn(certForm.badgeTextId, 'id', 'en', (v) => setCertForm(p => ({ ...p, badgeTextEn: v })), 'cert-badge')}
                  </div>
                  <input
                    type="text"
                    placeholder="Certified"
                    value={certForm.badgeTextEn}
                    onChange={(e) => {
                      const val = e.target.value;
                      setCertForm(p => ({ ...p, badgeTextEn: val }));
                      triggerDebouncedTranslate(val, 'en', 'id', (v) => setCertForm(p => ({ ...p, badgeTextId: v })), 'cert-badge');
                    }}
                    onBlur={() => handleAutoTranslate(certForm.badgeTextEn, 'en', 'id', certForm.badgeTextId, (v) => setCertForm(p => ({ ...p, badgeTextId: v })), 'cert-badge')}
                    style={{ width: '100%', padding: '8px 12px', borderRadius: '4px', border: '1px solid #E8DED0', fontSize: '13px' }}
                  />
                </div>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                    <label style={{ fontSize: '12px', fontWeight: 600, color: '#A88768', margin: 0 }}>
                      Label Badge (ID)
                    </label>
                    {renderTranslateBtn(certForm.badgeTextEn, 'en', 'id', (v) => setCertForm(p => ({ ...p, badgeTextId: v })), 'cert-badge')}
                  </div>
                  <input
                    type="text"
                    placeholder="Tersertifikasi"
                    value={certForm.badgeTextId}
                    onChange={(e) => {
                      const val = e.target.value;
                      setCertForm(p => ({ ...p, badgeTextId: val }));
                      triggerDebouncedTranslate(val, 'id', 'en', (v) => setCertForm(p => ({ ...p, badgeTextEn: v })), 'cert-badge');
                    }}
                    onBlur={() => handleAutoTranslate(certForm.badgeTextId, 'id', 'en', certForm.badgeTextEn, (v) => setCertForm(p => ({ ...p, badgeTextEn: v })), 'cert-badge')}
                    style={{ width: '100%', padding: '8px 12px', borderRadius: '4px', border: '1px solid #E8DED0', fontSize: '13px' }}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                    <label style={{ fontSize: '12px', fontWeight: 600, color: '#A88768', margin: 0 }}>
                      Periode / Tahun (EN)
                    </label>
                    {renderTranslateBtn(certForm.periodId, 'id', 'en', (v) => setCertForm(p => ({ ...p, periodEn: v })), 'cert-period')}
                  </div>
                  <input
                    type="text"
                    placeholder="2024 · Active"
                    value={certForm.periodEn}
                    onChange={(e) => {
                      const val = e.target.value;
                      setCertForm(p => ({ ...p, periodEn: val }));
                      triggerDebouncedTranslate(val, 'en', 'id', (v) => setCertForm(p => ({ ...p, periodId: v })), 'cert-period');
                    }}
                    onBlur={() => handleAutoTranslate(certForm.periodEn, 'en', 'id', certForm.periodId, (v) => setCertForm(p => ({ ...p, periodId: v })), 'cert-period')}
                    style={{ width: '100%', padding: '8px 12px', borderRadius: '4px', border: '1px solid #E8DED0', fontSize: '13px' }}
                  />
                </div>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                    <label style={{ fontSize: '12px', fontWeight: 600, color: '#A88768', margin: 0 }}>
                      Periode / Tahun (ID)
                    </label>
                    {renderTranslateBtn(certForm.periodEn, 'en', 'id', (v) => setCertForm(p => ({ ...p, periodId: v })), 'cert-period')}
                  </div>
                  <input
                    type="text"
                    placeholder="2024 · Aktif"
                    value={certForm.periodId}
                    onChange={(e) => {
                      const val = e.target.value;
                      setCertForm(p => ({ ...p, periodId: val }));
                      triggerDebouncedTranslate(val, 'id', 'en', (v) => setCertForm(p => ({ ...p, periodEn: v })), 'cert-period');
                    }}
                    onBlur={() => handleAutoTranslate(certForm.periodId, 'id', 'en', certForm.periodEn, (v) => setCertForm(p => ({ ...p, periodEn: v })), 'cert-period')}
                    style={{ width: '100%', padding: '8px 12px', borderRadius: '4px', border: '1px solid #E8DED0', fontSize: '13px' }}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <label style={{ fontSize: '12px', fontWeight: 600, color: '#A88768', display: 'block', marginBottom: '4px' }}>
                    Urutan Tampilan
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={certForm.order}
                    onChange={(e) => setCertForm({ ...certForm, order: Number(e.target.value) })}
                    style={{ width: '100%', padding: '8px 12px', borderRadius: '4px', border: '1px solid #E8DED0', fontSize: '13px' }}
                  />
                </div>
                <div>
                  <label style={{ fontSize: '12px', fontWeight: 600, color: '#A88768', display: 'block', marginBottom: '4px' }}>
                    Status
                  </label>
                  <select
                    value={certForm.published ? 'true' : 'false'}
                    onChange={(e) => setCertForm({ ...certForm, published: e.target.value === 'true' })}
                    style={{ width: '100%', padding: '8px 12px', borderRadius: '4px', border: '1px solid #E8DED0', fontSize: '13px', background: '#FFFFFF' }}
                  >
                    <option value="true">Publikasikan (Aktif)</option>
                    <option value="false">Draf (Sembunyikan)</option>
                  </select>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '12px' }}>
                <button
                  type="button"
                  onClick={() => setShowCertModal(false)}
                  style={{ padding: '10px 18px', background: '#F7F3ED', border: '1px solid #E8DED0', borderRadius: '4px', cursor: 'pointer', fontSize: '13px' }}
                >
                  Batal
                </button>
                <button
                  type="submit"
                  style={{ padding: '10px 24px', background: '#49382D', color: '#F7F3ED', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 500, fontSize: '13px' }}
                >
                  {editingCert 
                    ? 'Simpan Perubahan' 
                    : (certForm.type === 'EDUCATION' ? 'Simpan Data Pendidikan' : 'Buat Sertifikat')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: Tambah / Edit Proyek */}
      {showProjectModal && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(73, 56, 45, 0.6)',
            backdropFilter: 'blur(4px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: '24px'
          }}
        >
          <div
            style={{
              background: '#FFFFFF',
              borderRadius: '8px',
              maxWidth: '680px',
              width: '100%',
              maxHeight: '90vh',
              overflowY: 'auto',
              padding: '32px',
              boxShadow: '0 20px 48px rgba(0,0,0,0.2)'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h3 style={{ fontSize: '20px', fontWeight: 600, fontFamily: 'var(--font-heading)', color: '#49382D', margin: 0 }}>
                {editingProject ? 'Edit Proyek' : 'Tambah Proyek Baru'}
              </h3>
              <button
                onClick={() => setShowProjectModal(false)}
                style={{ background: 'none', border: 'none', fontSize: '22px', cursor: 'pointer', color: '#8C7B6D' }}
              >
                ×
              </button>
            </div>

            <form onSubmit={handleSaveProject} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <label style={{ fontSize: '12px', fontWeight: 600, color: '#A88768', display: 'block', marginBottom: '4px' }}>
                    Kode Proyek *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="PROJECT 01 — SEROJA"
                    value={projectForm.code}
                    onChange={(e) => setProjectForm({ ...projectForm, code: e.target.value })}
                    style={{ width: '100%', padding: '8px 12px', borderRadius: '4px', border: '1px solid #E8DED0', fontSize: '13px' }}
                  />
                </div>
                <div>
                  <label style={{ fontSize: '12px', fontWeight: 600, color: '#A88768', display: 'block', marginBottom: '4px' }}>
                    Tahun *
                  </label>
                  <input
                    type="text"
                    required
                    value={projectForm.year}
                    onChange={(e) => setProjectForm({ ...projectForm, year: e.target.value })}
                    style={{ width: '100%', padding: '8px 12px', borderRadius: '4px', border: '1px solid #E8DED0', fontSize: '13px' }}
                  />
                </div>
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                  <label style={{ fontSize: '12px', fontWeight: 600, color: '#A88768', margin: 0 }}>
                    Judul Proyek (English) *
                  </label>
                  {renderTranslateBtn(projectForm.titleId, 'id', 'en', (v) => setProjectForm(p => ({ ...p, titleEn: v })), 'proj-title')}
                </div>
                <input
                  type="text"
                  required
                  placeholder="Coffee Bean Distribution E-Commerce Website"
                  value={projectForm.titleEn}
                  onChange={(e) => {
                    const val = e.target.value;
                    setProjectForm(p => ({ ...p, titleEn: val }));
                    triggerDebouncedTranslate(val, 'en', 'id', (v) => setProjectForm(p => ({ ...p, titleId: v })), 'proj-title');
                  }}
                  onBlur={() => handleAutoTranslate(projectForm.titleEn, 'en', 'id', projectForm.titleId, (v) => setProjectForm(p => ({ ...p, titleId: v })), 'proj-title')}
                  style={{ width: '100%', padding: '8px 12px', borderRadius: '4px', border: '1px solid #E8DED0', fontSize: '13px' }}
                />
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                  <label style={{ fontSize: '12px', fontWeight: 600, color: '#A88768', margin: 0 }}>
                    Judul Proyek (Bahasa Indonesia) *
                  </label>
                  {renderTranslateBtn(projectForm.titleEn, 'en', 'id', (v) => setProjectForm(p => ({ ...p, titleId: v })), 'proj-title')}
                </div>
                <input
                  type="text"
                  required
                  placeholder="Website E-Commerce Distribusi Biji Kopi"
                  value={projectForm.titleId}
                  onChange={(e) => {
                    const val = e.target.value;
                    setProjectForm(p => ({ ...p, titleId: val }));
                    triggerDebouncedTranslate(val, 'id', 'en', (v) => setProjectForm(p => ({ ...p, titleEn: v })), 'proj-title');
                  }}
                  onBlur={() => handleAutoTranslate(projectForm.titleId, 'id', 'en', projectForm.titleEn, (v) => setProjectForm(p => ({ ...p, titleEn: v })), 'proj-title')}
                  style={{ width: '100%', padding: '8px 12px', borderRadius: '4px', border: '1px solid #E8DED0', fontSize: '13px' }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                    <label style={{ fontSize: '12px', fontWeight: 600, color: '#A88768', margin: 0 }}>
                      Role (EN)
                    </label>
                    {renderTranslateBtn(projectForm.roleId, 'id', 'en', (v) => setProjectForm(p => ({ ...p, roleEn: v })), 'proj-role')}
                  </div>
                  <input
                    type="text"
                    placeholder="Product Owner, UI/UX Designer"
                    value={projectForm.roleEn}
                    onChange={(e) => {
                      const val = e.target.value;
                      setProjectForm(p => ({ ...p, roleEn: val }));
                      triggerDebouncedTranslate(val, 'en', 'id', (v) => setProjectForm(p => ({ ...p, roleId: v })), 'proj-role');
                    }}
                    onBlur={() => handleAutoTranslate(projectForm.roleEn, 'en', 'id', projectForm.roleId, (v) => setProjectForm(p => ({ ...p, roleId: v })), 'proj-role')}
                    style={{ width: '100%', padding: '8px 12px', borderRadius: '4px', border: '1px solid #E8DED0', fontSize: '13px' }}
                  />
                </div>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                    <label style={{ fontSize: '12px', fontWeight: 600, color: '#A88768', margin: 0 }}>
                      Role (ID)
                    </label>
                    {renderTranslateBtn(projectForm.roleEn, 'en', 'id', (v) => setProjectForm(p => ({ ...p, roleId: v })), 'proj-role')}
                  </div>
                  <input
                    type="text"
                    placeholder="Product Owner, UI/UX Designer"
                    value={projectForm.roleId}
                    onChange={(e) => {
                      const val = e.target.value;
                      setProjectForm(p => ({ ...p, roleId: val }));
                      triggerDebouncedTranslate(val, 'id', 'en', (v) => setProjectForm(p => ({ ...p, roleEn: v })), 'proj-role');
                    }}
                    onBlur={() => handleAutoTranslate(projectForm.roleId, 'id', 'en', projectForm.roleEn, (v) => setProjectForm(p => ({ ...p, roleEn: v })), 'proj-role')}
                    style={{ width: '100%', padding: '8px 12px', borderRadius: '4px', border: '1px solid #E8DED0', fontSize: '13px' }}
                  />
                </div>
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                  <label style={{ fontSize: '12px', fontWeight: 600, color: '#A88768', margin: 0 }}>
                    Deskripsi (English)
                  </label>
                  {renderTranslateBtn(projectForm.descId, 'id', 'en', (v) => setProjectForm(p => ({ ...p, descEn: v })), 'proj-desc')}
                </div>
                <textarea
                  rows={3}
                  value={projectForm.descEn}
                  onChange={(e) => {
                    const val = e.target.value;
                    setProjectForm(p => ({ ...p, descEn: val }));
                    triggerDebouncedTranslate(val, 'en', 'id', (v) => setProjectForm(p => ({ ...p, descId: v })), 'proj-desc');
                  }}
                  onBlur={() => handleAutoTranslate(projectForm.descEn, 'en', 'id', projectForm.descId, (v) => setProjectForm(p => ({ ...p, descId: v })), 'proj-desc')}
                  style={{ width: '100%', padding: '8px 12px', borderRadius: '4px', border: '1px solid #E8DED0', fontSize: '13px' }}
                />
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                  <label style={{ fontSize: '12px', fontWeight: 600, color: '#A88768', margin: 0 }}>
                    Deskripsi (Bahasa Indonesia)
                  </label>
                  {renderTranslateBtn(projectForm.descEn, 'en', 'id', (v) => setProjectForm(p => ({ ...p, descId: v })), 'proj-desc')}
                </div>
                <textarea
                  rows={3}
                  value={projectForm.descId}
                  onChange={(e) => {
                    const val = e.target.value;
                    setProjectForm(p => ({ ...p, descId: val }));
                    triggerDebouncedTranslate(val, 'id', 'en', (v) => setProjectForm(p => ({ ...p, descEn: v })), 'proj-desc');
                  }}
                  onBlur={() => handleAutoTranslate(projectForm.descId, 'id', 'en', projectForm.descEn, (v) => setProjectForm(p => ({ ...p, descEn: v })), 'proj-desc')}
                  style={{ width: '100%', padding: '8px 12px', borderRadius: '4px', border: '1px solid #E8DED0', fontSize: '13px' }}
                />
              </div>

              {/* Image URL & Direct Upload */}
              <div>
                <label style={{ fontSize: '12px', fontWeight: 600, color: '#A88768', display: 'block', marginBottom: '4px' }}>
                  URL Gambar Proyek *
                </label>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <input
                    type="text"
                    required
                    placeholder="/assets/images/project-seroja.png atau /uploads/..."
                    value={projectForm.image}
                    onChange={(e) => setProjectForm({ ...projectForm, image: e.target.value })}
                    style={{ flex: 1, padding: '8px 12px', borderRadius: '4px', border: '1px solid #E8DED0', fontSize: '13px' }}
                  />
                  <label
                    style={{
                      padding: '8px 14px',
                      background: '#E8DED0',
                      color: '#49382D',
                      borderRadius: '4px',
                      cursor: 'pointer',
                      fontSize: '12px',
                      fontWeight: 500,
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px'
                    }}
                  >
                    <Upload size={14} />
                    <span>{uploading ? 'Upload...' : 'Pilih File'}</span>
                    <input type="file" onChange={(e) => handleFileUpload(e, true)} style={{ display: 'none' }} accept="image/*" />
                  </label>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '12px' }}>
                <button
                  type="button"
                  onClick={() => setShowProjectModal(false)}
                  style={{ padding: '10px 18px', background: '#F7F3ED', border: '1px solid #E8DED0', borderRadius: '4px', cursor: 'pointer', fontSize: '13px' }}
                >
                  Batal
                </button>
                <button
                  type="submit"
                  style={{ padding: '10px 24px', background: '#49382D', color: '#F7F3ED', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 500, fontSize: '13px' }}
                >
                  {editingProject ? 'Simpan Perubahan' : 'Buat Proyek'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: Tambah / Edit Testimonial */}
      {showTestimonialModal && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(73, 56, 45, 0.6)',
            backdropFilter: 'blur(4px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: '24px'
          }}
        >
          <div
            style={{
              background: '#FFFFFF',
              borderRadius: '8px',
              maxWidth: '650px',
              width: '100%',
              maxHeight: '90vh',
              overflowY: 'auto',
              padding: '32px',
              boxShadow: '0 20px 48px rgba(0,0,0,0.2)'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h3 style={{ fontSize: '20px', fontWeight: 600, fontFamily: 'var(--font-heading)', color: '#49382D', margin: 0 }}>
                {editingTestimonial ? 'Edit Testimonial / Rekomendasi' : 'Tambah Testimonial Baru'}
              </h3>
              <button
                onClick={() => setShowTestimonialModal(false)}
                style={{ background: 'none', border: 'none', fontSize: '22px', cursor: 'pointer', color: '#8C7B6D' }}
              >
                ×
              </button>
            </div>

            <form onSubmit={handleSaveTestimonial} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <label style={{ fontSize: '12px', fontWeight: 600, color: '#A88768', display: 'block', marginBottom: '4px' }}>
                    Nama Pemberi Rekomendasi *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="cth: Farhan Mahendra"
                    value={testimonialForm.name}
                    onChange={(e) => setTestimonialForm({ ...testimonialForm, name: e.target.value })}
                    style={{ width: '100%', padding: '8px 12px', borderRadius: '4px', border: '1px solid #E8DED0', fontSize: '13px' }}
                  />
                </div>
                <div>
                  <label style={{ fontSize: '12px', fontWeight: 600, color: '#A88768', display: 'block', marginBottom: '4px' }}>
                    Instansi / Perusahaan
                  </label>
                  <input
                    type="text"
                    placeholder="cth: Nusantara Digital Tech"
                    value={testimonialForm.company}
                    onChange={(e) => setTestimonialForm({ ...testimonialForm, company: e.target.value })}
                    style={{ width: '100%', padding: '8px 12px', borderRadius: '4px', border: '1px solid #E8DED0', fontSize: '13px' }}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <label style={{ fontSize: '12px', fontWeight: 600, color: '#A88768', display: 'block', marginBottom: '4px' }}>
                    Rating Bintang
                  </label>
                  <select
                    value={testimonialForm.rating}
                    onChange={(e) => setTestimonialForm({ ...testimonialForm, rating: Number(e.target.value) })}
                    style={{ width: '100%', padding: '8px 12px', borderRadius: '4px', border: '1px solid #E8DED0', fontSize: '13px' }}
                  >
                    <option value={5}>⭐⭐⭐⭐⭐ (5 Bintang - Sangat Puas)</option>
                    <option value={4}>⭐⭐⭐⭐ (4 Bintang - Bagus)</option>
                    <option value={3}>⭐⭐⭐ (3 Bintang - Cukup)</option>
                  </select>
                </div>
                <div>
                  <label style={{ fontSize: '12px', fontWeight: 600, color: '#A88768', display: 'block', marginBottom: '4px' }}>
                    Urutan Tampilan
                  </label>
                  <input
                    type="number"
                    value={testimonialForm.order}
                    onChange={(e) => setTestimonialForm({ ...testimonialForm, order: Number(e.target.value) })}
                    style={{ width: '100%', padding: '8px 12px', borderRadius: '4px', border: '1px solid #E8DED0', fontSize: '13px' }}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                    <label style={{ fontSize: '12px', fontWeight: 600, color: '#A88768', margin: 0 }}>
                      Jabatan / Peran (EN)
                    </label>
                    {renderTranslateBtn(testimonialForm.roleId, 'id', 'en', (v) => setTestimonialForm(p => ({ ...p, roleEn: v })), 'test-role')}
                  </div>
                  <input
                    type="text"
                    placeholder="Senior Product Manager"
                    value={testimonialForm.roleEn}
                    onChange={(e) => {
                      const val = e.target.value;
                      setTestimonialForm(p => ({ ...p, roleEn: val }));
                      triggerDebouncedTranslate(val, 'en', 'id', (v) => setTestimonialForm(p => ({ ...p, roleId: v })), 'test-role');
                    }}
                    onBlur={() => handleAutoTranslate(testimonialForm.roleEn, 'en', 'id', testimonialForm.roleId, (v) => setTestimonialForm(p => ({ ...p, roleId: v })), 'test-role')}
                    style={{ width: '100%', padding: '8px 12px', borderRadius: '4px', border: '1px solid #E8DED0', fontSize: '13px' }}
                  />
                </div>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                    <label style={{ fontSize: '12px', fontWeight: 600, color: '#A88768', margin: 0 }}>
                      Jabatan / Peran (ID)
                    </label>
                    {renderTranslateBtn(testimonialForm.roleEn, 'en', 'id', (v) => setTestimonialForm(p => ({ ...p, roleId: v })), 'test-role')}
                  </div>
                  <input
                    type="text"
                    placeholder="Manajer Produk Senior"
                    value={testimonialForm.roleId}
                    onChange={(e) => {
                      const val = e.target.value;
                      setTestimonialForm(p => ({ ...p, roleId: val }));
                      triggerDebouncedTranslate(val, 'id', 'en', (v) => setTestimonialForm(p => ({ ...p, roleEn: v })), 'test-role');
                    }}
                    onBlur={() => handleAutoTranslate(testimonialForm.roleId, 'id', 'en', testimonialForm.roleEn, (v) => setTestimonialForm(p => ({ ...p, roleEn: v })), 'test-role')}
                    style={{ width: '100%', padding: '8px 12px', borderRadius: '4px', border: '1px solid #E8DED0', fontSize: '13px' }}
                  />
                </div>
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                  <label style={{ fontSize: '12px', fontWeight: 600, color: '#A88768', margin: 0 }}>
                    Kutipan Rekomendasi (English) *
                  </label>
                  {renderTranslateBtn(testimonialForm.contentId, 'id', 'en', (v) => setTestimonialForm(p => ({ ...p, contentEn: v })), 'test-content')}
                </div>
                <textarea
                  rows={3}
                  required
                  placeholder="What did they say about Leticia's collaboration, skills, or work ethic..."
                  value={testimonialForm.contentEn}
                  onChange={(e) => {
                    const val = e.target.value;
                    setTestimonialForm(p => ({ ...p, contentEn: val }));
                    triggerDebouncedTranslate(val, 'en', 'id', (v) => setTestimonialForm(p => ({ ...p, contentId: v })), 'test-content');
                  }}
                  onBlur={() => handleAutoTranslate(testimonialForm.contentEn, 'en', 'id', testimonialForm.contentId, (v) => setTestimonialForm(p => ({ ...p, contentId: v })), 'test-content')}
                  style={{ width: '100%', padding: '8px 12px', borderRadius: '4px', border: '1px solid #E8DED0', fontSize: '13px' }}
                />
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                  <label style={{ fontSize: '12px', fontWeight: 600, color: '#A88768', margin: 0 }}>
                    Kutipan Rekomendasi (Bahasa Indonesia)
                  </label>
                  {renderTranslateBtn(testimonialForm.contentEn, 'en', 'id', (v) => setTestimonialForm(p => ({ ...p, contentId: v })), 'test-content')}
                </div>
                <textarea
                  rows={3}
                  placeholder="Ulasan pengalaman bekerja sama dengan Leticia..."
                  value={testimonialForm.contentId}
                  onChange={(e) => {
                    const val = e.target.value;
                    setTestimonialForm(p => ({ ...p, contentId: val }));
                    triggerDebouncedTranslate(val, 'id', 'en', (v) => setTestimonialForm(p => ({ ...p, contentEn: v })), 'test-content');
                  }}
                  onBlur={() => handleAutoTranslate(testimonialForm.contentId, 'id', 'en', testimonialForm.contentEn, (v) => setTestimonialForm(p => ({ ...p, contentEn: v })), 'test-content')}
                  style={{ width: '100%', padding: '8px 12px', borderRadius: '4px', border: '1px solid #E8DED0', fontSize: '13px' }}
                />
              </div>

              {/* Avatar Photo & Upload */}
              <div>
                <label style={{ fontSize: '12px', fontWeight: 600, color: '#A88768', display: 'block', marginBottom: '4px' }}>
                  Foto Profil / Avatar (Opsional)
                </label>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <input
                    type="text"
                    placeholder="/uploads/avatar.jpg atau URL eksternal..."
                    value={testimonialForm.avatar}
                    onChange={(e) => setTestimonialForm({ ...testimonialForm, avatar: e.target.value })}
                    style={{ flex: 1, padding: '8px 12px', borderRadius: '4px', border: '1px solid #E8DED0', fontSize: '13px' }}
                  />
                  <label
                    style={{
                      padding: '8px 14px',
                      background: '#E8DED0',
                      color: '#49382D',
                      borderRadius: '4px',
                      cursor: 'pointer',
                      fontSize: '12px',
                      fontWeight: 500,
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px'
                    }}
                  >
                    <Upload size={14} />
                    <span>{uploading ? 'Upload...' : 'Pilih Foto'}</span>
                    <input type="file" onChange={(e) => handleFileUpload(e, 'testimonial')} style={{ display: 'none' }} accept="image/*" />
                  </label>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '4px' }}>
                <input
                  type="checkbox"
                  id="testi-published"
                  checked={testimonialForm.published}
                  onChange={(e) => setTestimonialForm({ ...testimonialForm, published: e.target.checked })}
                  style={{ width: '16px', height: '16px', cursor: 'pointer' }}
                />
                <label htmlFor="testi-published" style={{ fontSize: '13px', cursor: 'pointer', color: '#49382D', fontWeight: 500 }}>
                  Publikasikan di website portofolio
                </label>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '12px' }}>
                <button
                  type="button"
                  onClick={() => setShowTestimonialModal(false)}
                  style={{ padding: '10px 18px', background: '#F7F3ED', border: '1px solid #E8DED0', borderRadius: '4px', cursor: 'pointer', fontSize: '13px' }}
                >
                  Batal
                </button>
                <button
                  type="submit"
                  style={{ padding: '10px 24px', background: '#49382D', color: '#F7F3ED', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 500, fontSize: '13px' }}
                >
                  {editingTestimonial ? 'Simpan Perubahan' : 'Buat Testimonial'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
