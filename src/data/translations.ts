export type Language = 'en' | 'id';

export interface ProjectData {
  code: string;
  title: string;
  desc: string;
  role: string;
  year: string;
  image: string;
  alt: string;
}

export interface TranslationContent {
  /* NAV */
  nav_home: string;
  nav_about: string;
  nav_experience: string;
  nav_projects: string;
  nav_skills: string;
  nav_testimonials: string;
  nav_contact: string;

  /* HERO */
  hero_eyebrow: string;
  hero_headline: string;
  hero_roles: string[];
  hero_desc: string;
  hero_btn_primary: string;
  hero_btn_secondary: string;
  hero_location: string;

  /* ABOUT */
  about_label: string;
  about_title: string;
  about_quote: string;
  about_meta_edu_label: string;
  about_meta_edu_value: string;
  about_meta_prog_label: string;
  about_meta_prog_value: string;
  about_meta_loc_label: string;
  about_meta_loc_value: string;
  about_p1: string;
  about_p2: string;
  about_p3: string;

  /* EXPERIENCE */
  exp_label: string;
  exp_title: string;
  exp_org: string;
  exp_role: string;
  exp_period: string;
  exp_desc: string;

  /* PROJECTS */
  proj_label: string;
  proj_title: string;
  proj_role_label: string;
  proj_year_label: string;
  projects: ProjectData[];

  /* SKILLS */
  skills_label: string;
  skills_title: string;
  skills_technical: string;
  skills_design: string;
  skills_analysis: string;
  skills_tools: string;

  /* EDUCATION */
  edu_label: string;
  edu_title: string;
  edu_col_edu: string;
  edu_col_cert: string;
  edu_school: string;
  edu_prog: string;
  edu_period: string;
  cert_name: string;
  cert_org: string;
  cert_badge: string;

  /* TESTIMONIALS / RECOMMENDATIONS */
  testimonials_label: string;
  testimonials_title: string;
  testimonials_subtitle: string;

  /* CONTACT */
  contact_label: string;
  contact_heading: string;
  contact_desc: string;
  contact_email_cta: string;
  contact_lbl_email: string;
  contact_lbl_linkedin: string;
  contact_lbl_github: string;
  contact_lbl_location: string;
  contact_val_location: string;

  /* FOOTER */
  footer_copy: string;
  footer_tagline: string;

  /* SCROLL */
  scroll_text: string;
}

export const translations: Record<Language, TranslationContent> = {
  en: {
    nav_home: 'Home',
    nav_about: 'About',
    nav_experience: 'Experience',
    nav_projects: 'Projects',
    nav_skills: 'Skills',
    nav_testimonials: 'Recommendations',
    nav_contact: 'Contact',

    hero_eyebrow: 'Portfolio · 2026',
    hero_headline: 'Turning Ideas Into Meaningful Digital Experiences.',
    hero_roles: ['Information Management Student', 'Product Owner', 'Data Analyst', 'UI/UX Designer'],
    hero_desc: 'I am passionate about understanding people, exploring ideas, and transforming complex needs into thoughtful digital experiences.',
    hero_btn_primary: 'Explore My Work',
    hero_btn_secondary: 'Get In Touch',
    hero_location: 'Padang, West Sumatra, Indonesia',

    about_label: 'About Me',
    about_title: 'A Little <em>About</em> Me',
    about_quote: '"Bridging business needs, user insights, and technology."',
    about_meta_edu_label: 'Education',
    about_meta_edu_value: 'Politeknik Negeri Padang',
    about_meta_prog_label: 'Programme',
    about_meta_prog_value: 'Information Management · Semester 5',
    about_meta_loc_label: 'Location',
    about_meta_loc_value: 'Padang, West Sumatra',
    about_p1: 'I am an <span class="about-highlight">Information Management student</span> at Politeknik Negeri Padang with an interest in digital product development, business analysis, and user experience design.',
    about_p2: 'I enjoy understanding problems, exploring user needs, and transforming ideas into structured and <span class="about-highlight">meaningful digital solutions</span>.',
    about_p3: 'Through academic projects and collaborative experiences, I continue to develop my ability to connect business perspectives, user needs, and technology.',

    exp_label: 'Experience',
    exp_title: 'Where I\'ve <em>Contributed</em>',
    exp_org: 'HMJ Teknologi Informasi — Politeknik Negeri Padang',
    exp_role: 'Staff of Public Relations',
    exp_period: '2026 — Present',
    exp_desc: 'Contributing to organizational communication, information distribution, and public relations activities within the student association.',

    proj_label: 'Selected Work',
    proj_title: 'Projects I\'ve <em>Shaped</em>',
    proj_role_label: 'Role',
    proj_year_label: 'Year',
    projects: [
      {
        code: 'PROJECT 01 — SEROJA COFFEE ESTATE',
        title: 'Coffee Bean Distribution E-Commerce Website',
        desc: 'Contributed to understanding business needs through client interviews, analyzing products and target markets, and designing user flows and website interfaces.',
        role: 'Product Owner, Data Analyst, UI/UX Designer',
        year: '2026',
        image: '/assets/images/project-seroja.png',
        alt: 'Seroja Coffee Estate — E-Commerce Website'
      },
      {
        code: 'PROJECT 02 — SIGAP',
        title: 'Campus Facility Complaint and Aspiration Information System',
        desc: 'Developed a campus facility complaint management system using Laravel, PHP, HTML, CSS, and MySQL. The system includes authentication, complaint management, photo uploads, status tracking, and an administrative dashboard.',
        role: 'Full Stack Developer',
        year: '2026',
        image: '/assets/images/project-sigap.png',
        alt: 'SIGAP — Campus Complaint System'
      },
      {
        code: 'PROJECT 03 — PG CREATIVE',
        title: 'Custom Printing & Merchandise E-Commerce Website',
        desc: 'Analyzed user and business requirements and designed the product catalog and ordering experience for a custom printing and merchandise e-commerce website.',
        role: 'Data Analyst, UI/UX Designer',
        year: '2026',
        image: '/assets/images/project-pgcreative.png',
        alt: 'PG Creative — E-Commerce Website'
      },
      {
        code: 'PROJECT 04 — MARANTAU',
        title: 'Integrated Internship Administration and Monitoring Website',
        desc: 'Analyzed administrative and internship monitoring requirements and contributed to designing user flows and interface layouts.',
        role: 'Data Analyst, UI/UX Designer',
        year: '2025',
        image: '/assets/images/project-marantau.png',
        alt: 'Marantau — Internship Management System'
      },
      {
        code: 'PROJECT 05 — UNILEARN',
        title: 'Campus Academic Information System',
        desc: 'Designed user flows, layouts, and interface concepts for a campus academic information system.',
        role: 'UI/UX Designer',
        year: '2025',
        image: '/assets/images/project-unilearn.png',
        alt: 'UniLearn — Campus Academic System'
      }
    ],

    skills_label: 'Skills',
    skills_title: 'Capabilities & <em>Expertise</em>',
    skills_technical: 'Technical',
    skills_design: 'Design',
    skills_analysis: 'Analysis',
    skills_tools: 'Tools',

    edu_label: 'Education & Certification',
    edu_title: 'Academic <em>Background</em>',
    edu_col_edu: 'Education',
    edu_col_cert: 'Certification',
    edu_school: 'Politeknik Negeri Padang',
    edu_prog: 'Information Management Study Program',
    edu_period: 'Semester 5 · Active',
    cert_name: 'AWS Academy Cloud Foundations',
    cert_org: 'Amazon Web Services',
    cert_badge: 'Certified',

    testimonials_label: 'RECOMMENDATIONS',
    testimonials_title: 'Words From Colleagues & Mentors',
    testimonials_subtitle: 'What teams, collaborators, and mentors say about working with Leticia.',

    contact_label: 'Contact',
    contact_heading: 'Let\'s Create Something <em>Meaningful.</em>',
    contact_desc: 'Have an opportunity, project, or idea in mind? I\'d love to hear from you.',
    contact_email_cta: 'leticiaarinbi@gmail.com',
    contact_lbl_email: 'Email',
    contact_lbl_linkedin: 'LinkedIn',
    contact_lbl_github: 'GitHub',
    contact_lbl_location: 'Location',
    contact_val_location: 'Padang, West Sumatra, Indonesia',

    footer_copy: '© 2026 Leticia Arinbi. All rights reserved.',
    footer_tagline: 'Designed & built with intention.',

    scroll_text: 'Scroll'
  },

  id: {
    nav_home: 'Beranda',
    nav_about: 'Tentang',
    nav_experience: 'Pengalaman',
    nav_projects: 'Proyek',
    nav_skills: 'Keahlian',
    nav_testimonials: 'Rekomendasi',
    nav_contact: 'Kontak',

    hero_eyebrow: 'Portofolio · 2026',
    hero_headline: 'Merangkai Ide, Mewujudkan Pengalaman Digital yang Bermakna.',
    hero_roles: ['Mahasiswa Manajemen Informatika', 'Product Owner', 'Analis Data', 'UI/UX Designer'],
    hero_desc: 'Saya tertarik memahami kebutuhan, mengeksplorasi ide, dan mengubah berbagai permasalahan menjadi solusi digital yang terstruktur, fungsional, dan bermakna.',
    hero_btn_primary: 'Lihat Proyek Saya',
    hero_btn_secondary: 'Hubungi Saya',
    hero_location: 'Padang, Sumatera Barat, Indonesia',

    about_label: 'Tentang Saya',
    about_title: 'Sedikit <em>Tentang</em> Saya',
    about_quote: '"Menghubungkan kebutuhan bisnis, wawasan pengguna, dan teknologi."',
    about_meta_edu_label: 'Pendidikan',
    about_meta_edu_value: 'Politeknik Negeri Padang',
    about_meta_prog_label: 'Program Studi',
    about_meta_prog_value: 'Manajemen Informatika · Semester 5',
    about_meta_loc_label: 'Lokasi',
    about_meta_loc_value: 'Padang, Sumatera Barat',
    about_p1: 'Saya merupakan <span class="about-highlight">mahasiswa Program Studi Manajemen Informatika</span> di Politeknik Negeri Padang yang memiliki ketertarikan pada pengembangan produk digital, analisis bisnis, dan perancangan pengalaman pengguna.',
    about_p2: 'Saya senang memahami suatu permasalahan, menggali kebutuhan pengguna, serta mengembangkan ide menjadi <span class="about-highlight">solusi digital yang terstruktur dan memiliki tujuan</span>.',
    about_p3: 'Melalui berbagai proyek akademik dan pengalaman kolaboratif, saya terus mengembangkan kemampuan untuk menghubungkan perspektif bisnis, kebutuhan pengguna, dan teknologi.',

    exp_label: 'Pengalaman',
    exp_title: 'Tempat Saya <em>Berkontribusi</em>',
    exp_org: 'HMJ Teknologi Informasi — Politeknik Negeri Padang',
    exp_role: 'Staff Humas',
    exp_period: '2026 — Sekarang',
    exp_desc: 'Berkontribusi dalam kegiatan komunikasi organisasi, penyampaian informasi, dan hubungan masyarakat dalam lingkup himpunan mahasiswa jurusan.',

    proj_label: 'Karya Pilihan',
    proj_title: 'Proyek yang Pernah Saya <em>Kerjakan</em>',
    proj_role_label: 'Peran',
    proj_year_label: 'Tahun',
    projects: [
      {
        code: 'PROYEK 01 — SEROJA COFFEE ESTATE',
        title: 'Website E-Commerce Distribusi Biji Kopi',
        desc: 'Berkontribusi dalam memahami kebutuhan bisnis melalui wawancara dengan klien, menganalisis produk dan target pasar, serta merancang alur pengguna dan antarmuka website.',
        role: 'Product Owner, Analis Data, UI/UX Designer',
        year: '2026',
        image: '/assets/images/project-seroja.png',
        alt: 'Seroja Coffee Estate — Website E-Commerce'
      },
      {
        code: 'PROYEK 02 — SIGAP',
        title: 'Sistem Informasi Pengaduan dan Aspirasi Fasilitas Kampus',
        desc: 'Mengembangkan sistem pengelolaan pengaduan fasilitas kampus menggunakan Laravel, PHP, HTML, CSS, dan MySQL. Sistem ini memiliki fitur autentikasi, pengelolaan pengaduan, unggah foto, pemantauan status, dan dashboard administrator.',
        role: 'Full Stack Developer',
        year: '2026',
        image: '/assets/images/project-sigap.png',
        alt: 'SIGAP — Sistem Informasi Pengaduan Kampus'
      },
      {
        code: 'PROYEK 03 — PG CREATIVE',
        title: 'Website E-Commerce Custom Printing & Merchandise',
        desc: 'Menganalisis kebutuhan pengguna dan bisnis serta merancang alur katalog produk dan pemesanan untuk website e-commerce produk custom printing dan merchandise.',
        role: 'Analis Data, UI/UX Designer',
        year: '2026',
        image: '/assets/images/project-pgcreative.png',
        alt: 'PG Creative — Website E-Commerce'
      },
      {
        code: 'PROYEK 04 — MARANTAU',
        title: 'Website Manajemen Administrasi Real-Time dan Pemantauan Magang Terpadu',
        desc: 'Menganalisis kebutuhan administrasi dan pemantauan kegiatan magang serta berkontribusi dalam perancangan alur pengguna dan tampilan antarmuka.',
        role: 'Analis Data, UI/UX Designer',
        year: '2025',
        image: '/assets/images/project-marantau.png',
        alt: 'Marantau — Sistem Manajemen Magang'
      },
      {
        code: 'PROYEK 05 — UNILEARN',
        title: 'Sistem Akademik Kampus',
        desc: 'Merancang alur pengguna, struktur halaman, dan konsep antarmuka untuk sistem informasi akademik kampus.',
        role: 'UI/UX Designer',
        year: '2025',
        image: '/assets/images/project-unilearn.png',
        alt: 'UniLearn — Sistem Akademik Kampus'
      }
    ],

    skills_label: 'Keahlian',
    skills_title: 'Kemampuan & <em>Keahlian</em>',
    skills_technical: 'Teknis',
    skills_design: 'Desain',
    skills_analysis: 'Analisis',
    skills_tools: 'Alat',

    edu_label: 'Pendidikan & Sertifikasi',
    edu_title: 'Latar Belakang <em>Akademik</em>',
    edu_col_edu: 'Pendidikan',
    edu_col_cert: 'Sertifikasi',
    edu_school: 'Politeknik Negeri Padang',
    edu_prog: 'Program Studi Manajemen Informatika',
    edu_period: 'Semester 5 · Aktif',
    cert_name: 'AWS Academy Cloud Foundations',
    cert_org: 'Amazon Web Services',
    cert_badge: 'Tersertifikasi',

    testimonials_label: 'REKOMENDASI',
    testimonials_title: 'Kata Rekan Kerja & Mentor',
    testimonials_subtitle: 'Pengalaman dan testimoni dari tim, kolaborator, dan mentor yang pernah bekerja bersama Leticia.',

    contact_label: 'Kontak',
    contact_heading: 'Mari Wujudkan Sesuatu yang <em>Bermakna.</em>',
    contact_desc: 'Terbuka untuk kesempatan, kolaborasi, maupun ide baru. Saya akan senang untuk berdiskusi dan mengenal lebih jauh.',
    contact_email_cta: 'leticiaarinbi@gmail.com',
    contact_lbl_email: 'Email',
    contact_lbl_linkedin: 'LinkedIn',
    contact_lbl_github: 'GitHub',
    contact_lbl_location: 'Lokasi',
    contact_val_location: 'Padang, Sumatera Barat, Indonesia',

    footer_copy: '© 2026 Leticia Arinbi. Seluruh hak cipta dilindungi.',
    footer_tagline: 'Dirancang & dibangun dengan penuh niat.',

    scroll_text: 'Gulir'
  }
};
