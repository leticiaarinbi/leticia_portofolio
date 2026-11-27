import { PrismaClient } from '@prisma/client';
import { createHash } from 'crypto';

const prisma = new PrismaClient();

function hashPassword(password: string, salt = 'leticia_cms_salt_2026'): string {
  return createHash('sha256')
    .update(password + salt)
    .digest('hex');
}

async function main() {
  console.log('🌱 Seeding database...');

  // 1. Seed Admin User
  const defaultPasswordHash = hashPassword('admin123');
  await prisma.user.upsert({
    where: { email: 'admin@leticiaarinbi.com' },
    update: {
      password: defaultPasswordHash
    },
    create: {
      email: 'admin@leticiaarinbi.com',
      name: 'Leticia Arinbi',
      password: defaultPasswordHash,
      role: 'ADMIN'
    }
  });

  // 2. Clear existing records for clean seed
  await prisma.project.deleteMany({});
  await prisma.experience.deleteMany({});
  await prisma.skill.deleteMany({});
  await prisma.education.deleteMany({});

  // 3. Seed Projects
  await prisma.project.createMany({
    data: [
      {
        code: 'PROJECT 01 — SEROJA COFFEE ESTATE',
        titleEn: 'Coffee Bean Distribution E-Commerce Website',
        titleId: 'Website E-Commerce Distribusi Biji Kopi',
        descEn: 'Contributed to understanding business needs through client interviews, analyzing products and target markets, and designing user flows and website interfaces.',
        descId: 'Berkontribusi dalam memahami kebutuhan bisnis melalui wawancara dengan klien, menganalisis produk dan target pasar, serta merancang alur pengguna dan antarmuka website.',
        roleEn: 'Product Owner, Data Analyst, UI/UX Designer',
        roleId: 'Product Owner, Analis Data, UI/UX Designer',
        year: '2026',
        image: '/assets/images/project-seroja.png',
        altEn: 'Seroja Coffee Estate — E-Commerce Website',
        altId: 'Seroja Coffee Estate — Website E-Commerce',
        order: 1,
        published: true
      },
      {
        code: 'PROJECT 02 — SIGAP',
        titleEn: 'Campus Facility Complaint and Aspiration Information System',
        titleId: 'Sistem Informasi Pengaduan dan Aspirasi Fasilitas Kampus',
        descEn: 'Developed a campus facility complaint management system using Laravel, PHP, HTML, CSS, and MySQL. The system includes authentication, complaint management, photo uploads, status tracking, and an administrative dashboard.',
        descId: 'Mengembangkan sistem pengelolaan pengaduan fasilitas kampus menggunakan Laravel, PHP, HTML, CSS, dan MySQL. Sistem ini memiliki fitur autentikasi, pengelolaan pengaduan, unggah foto, pemantauan status, dan dashboard administrator.',
        roleEn: 'Full Stack Developer',
        roleId: 'Full Stack Developer',
        year: '2026',
        image: '/assets/images/project-sigap.png',
        altEn: 'SIGAP — Campus Complaint System',
        altId: 'SIGAP — Sistem Informasi Pengaduan Kampus',
        order: 2,
        published: true
      },
      {
        code: 'PROJECT 03 — PG CREATIVE',
        titleEn: 'Custom Printing & Merchandise E-Commerce Website',
        titleId: 'Website E-Commerce Custom Printing & Merchandise',
        descEn: 'Analyzed user and business requirements and designed the product catalog and ordering experience for a custom printing and merchandise e-commerce website.',
        descId: 'Menganalisis kebutuhan pengguna dan bisnis serta merancang alur katalog produk dan pemesanan untuk website e-commerce produk custom printing dan merchandise.',
        roleEn: 'Data Analyst, UI/UX Designer',
        roleId: 'Analis Data, UI/UX Designer',
        year: '2026',
        image: '/assets/images/project-pgcreative.png',
        altEn: 'PG Creative — E-Commerce Website',
        altId: 'PG Creative — Website E-Commerce',
        order: 3,
        published: true
      },
      {
        code: 'PROJECT 04 — MARANTAU',
        titleEn: 'Integrated Internship Administration and Monitoring Website',
        titleId: 'Website Manajemen Administrasi Real-Time dan Pemantauan Magang Terpadu',
        descEn: 'Analyzed administrative and internship monitoring requirements and contributed to designing user flows and interface layouts.',
        descId: 'Menganalisis kebutuhan administrasi dan pemantauan kegiatan magang serta berkontribusi dalam perancangan alur pengguna dan tampilan antarmuka.',
        roleEn: 'Data Analyst, UI/UX Designer',
        roleId: 'Analis Data, UI/UX Designer',
        year: '2025',
        image: '/assets/images/project-marantau.png',
        altEn: 'Marantau — Internship Management System',
        altId: 'Marantau — Sistem Manajemen Magang',
        order: 4,
        published: true
      },
      {
        code: 'PROJECT 05 — UNILEARN',
        titleEn: 'Campus Academic Information System',
        titleId: 'Sistem Akademik Kampus',
        descEn: 'Designed user flows, layouts, and interface concepts for a campus academic information system.',
        descId: 'Merancang alur pengguna, struktur halaman, dan konsep antarmuka untuk sistem informasi akademik kampus.',
        roleEn: 'UI/UX Designer',
        roleId: 'UI/UX Designer',
        year: '2025',
        image: '/assets/images/project-unilearn.png',
        altEn: 'UniLearn — Campus Academic System',
        altId: 'UniLearn — Sistem Akademik Kampus',
        order: 5,
        published: true
      }
    ]
  });

  // 4. Seed Experience
  await prisma.experience.create({
    data: {
      periodEn: '2026 — Present',
      periodId: '2026 — Sekarang',
      roleEn: 'Staff of Public Relations',
      roleId: 'Staff Humas',
      org: 'HMJ Teknologi Informasi — Politeknik Negeri Padang',
      descEn: 'Contributing to organizational communication, information distribution, and public relations activities within the student association.',
      descId: 'Berkontribusi dalam kegiatan komunikasi organisasi, penyampaian informasi, dan hubungan masyarakat dalam lingkup himpunan mahasiswa jurusan.',
      order: 1,
      published: true
    }
  });

  // 5. Seed Skills
  const skillsData = [
    // Technical
    { name: 'Laravel', category: 'TECHNICAL', order: 1 },
    { name: 'PHP', category: 'TECHNICAL', order: 2 },
    { name: 'HTML', category: 'TECHNICAL', order: 3 },
    { name: 'CSS', category: 'TECHNICAL', order: 4 },
    { name: 'SQL', category: 'TECHNICAL', order: 5 },
    { name: 'MySQL', category: 'TECHNICAL', order: 6 },
    // Design
    { name: 'Figma', category: 'DESIGN', order: 7 },
    { name: 'UI/UX Design', category: 'DESIGN', order: 8 },
    { name: 'User Flow', category: 'DESIGN', order: 9 },
    { name: 'Wireframing', category: 'DESIGN', order: 10 },
    // Analysis
    { name: 'Business Analysis', category: 'ANALYSIS', order: 11 },
    { name: 'Requirement Analysis', category: 'ANALYSIS', order: 12 },
    { name: 'Data Analysis', category: 'ANALYSIS', order: 13 },
    // Tools
    { name: 'Microsoft Office', category: 'TOOLS', order: 14 },
    { name: 'Microsoft Excel', category: 'TOOLS', order: 15 }
  ];

  await prisma.skill.createMany({ data: skillsData });

  // 6. Seed Education & Certification
  await prisma.education.createMany({
    data: [
      {
        type: 'EDUCATION',
        periodEn: 'Semester 5 · Active',
        periodId: 'Semester 5 · Aktif',
        titleEn: 'Politeknik Negeri Padang',
        titleId: 'Politeknik Negeri Padang',
        subtitleEn: 'Information Management Study Program',
        subtitleId: 'Program Studi Manajemen Informatika',
        order: 1,
        published: true
      },
      {
        type: 'CERTIFICATION',
        titleEn: 'AWS Academy Cloud Foundations',
        titleId: 'AWS Academy Cloud Foundations',
        subtitleEn: 'Amazon Web Services',
        subtitleId: 'Amazon Web Services',
        badgeTextEn: 'Certified',
        badgeTextId: 'Tersertifikasi',
        order: 2,
        published: true
      }
    ]
  });

  console.log('✅ Database seeded successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
