import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

const DEFAULT_PROFILE = {
  id: 'default',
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
  avatar: '/assets/images/profile.png',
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
};

// GET profile settings
export async function GET() {
  try {
    let profile = await prisma.profile.findUnique({
      where: { id: 'default' }
    });

    if (!profile) {
      profile = await prisma.profile.create({
        data: DEFAULT_PROFILE
      });
    }

    return NextResponse.json({ profile });
  } catch (error) {
    console.error('Error fetching profile:', error);
    return NextResponse.json({ profile: DEFAULT_PROFILE });
  }
}

// PUT update profile settings
export async function PUT(req: NextRequest) {
  try {
    const body = await req.json();

    const updated = await prisma.profile.upsert({
      where: { id: 'default' },
      update: {
        name: body.name,
        labelYear: body.labelYear,
        headlineEn: body.headlineEn,
        headlineId: body.headlineId || body.headlineEn,
        rolesEn: body.rolesEn,
        rolesId: body.rolesId || body.rolesEn,
        bioEn: body.bioEn,
        bioId: body.bioId || body.bioEn,
        locationEn: body.locationEn,
        locationId: body.locationId || body.locationEn,
        avatar: body.avatar || '/assets/images/profile.png',
        availableForWork: body.availableForWork ?? true,
        availabilityEn: body.availabilityEn || 'Available for Internship & Full-time',
        availabilityId: body.availabilityId || 'Terbuka untuk Magang & Kerja Full-time',
        resumeUrl: body.resumeUrl ?? '',
        email: body.email ?? 'leticiaarinbi@gmail.com',
        phone: body.phone ?? '',
        linkedin: body.linkedin ?? 'https://www.linkedin.com/in/leticiaarinbi/',
        github: body.github ?? 'https://github.com/leticiaarinbi',
        instagram: body.instagram ?? '',
        whatsapp: body.whatsapp ?? '',
        aboutQuoteEn: body.aboutQuoteEn ?? DEFAULT_PROFILE.aboutQuoteEn,
        aboutQuoteId: body.aboutQuoteId || body.aboutQuoteEn || DEFAULT_PROFILE.aboutQuoteId,
        aboutEduEn: body.aboutEduEn ?? DEFAULT_PROFILE.aboutEduEn,
        aboutEduId: body.aboutEduId || body.aboutEduEn || DEFAULT_PROFILE.aboutEduId,
        aboutProgEn: body.aboutProgEn ?? DEFAULT_PROFILE.aboutProgEn,
        aboutProgId: body.aboutProgId || body.aboutProgEn || DEFAULT_PROFILE.aboutProgId,
        aboutP1En: body.aboutP1En ?? DEFAULT_PROFILE.aboutP1En,
        aboutP1Id: body.aboutP1Id || body.aboutP1En || DEFAULT_PROFILE.aboutP1Id,
        aboutP2En: body.aboutP2En ?? DEFAULT_PROFILE.aboutP2En,
        aboutP2Id: body.aboutP2Id || body.aboutP2En || DEFAULT_PROFILE.aboutP2Id,
        aboutP3En: body.aboutP3En ?? DEFAULT_PROFILE.aboutP3En,
        aboutP3Id: body.aboutP3Id || body.aboutP3En || DEFAULT_PROFILE.aboutP3Id
      },
      create: {
        id: 'default',
        name: body.name || DEFAULT_PROFILE.name,
        labelYear: body.labelYear || DEFAULT_PROFILE.labelYear,
        headlineEn: body.headlineEn || DEFAULT_PROFILE.headlineEn,
        headlineId: body.headlineId || body.headlineEn || DEFAULT_PROFILE.headlineId,
        rolesEn: body.rolesEn || DEFAULT_PROFILE.rolesEn,
        rolesId: body.rolesId || body.rolesEn || DEFAULT_PROFILE.rolesId,
        bioEn: body.bioEn || DEFAULT_PROFILE.bioEn,
        bioId: body.bioId || body.bioEn || DEFAULT_PROFILE.bioId,
        locationEn: body.locationEn || DEFAULT_PROFILE.locationEn,
        locationId: body.locationId || body.locationEn || DEFAULT_PROFILE.locationId,
        avatar: body.avatar || DEFAULT_PROFILE.avatar,
        availableForWork: body.availableForWork ?? true,
        availabilityEn: body.availabilityEn || DEFAULT_PROFILE.availabilityEn,
        availabilityId: body.availabilityId || DEFAULT_PROFILE.availabilityId,
        resumeUrl: body.resumeUrl || '',
        email: body.email || DEFAULT_PROFILE.email,
        phone: body.phone || '',
        linkedin: body.linkedin || DEFAULT_PROFILE.linkedin,
        github: body.github || DEFAULT_PROFILE.github,
        instagram: body.instagram || '',
        whatsapp: body.whatsapp || '',
        aboutQuoteEn: body.aboutQuoteEn || DEFAULT_PROFILE.aboutQuoteEn,
        aboutQuoteId: body.aboutQuoteId || body.aboutQuoteEn || DEFAULT_PROFILE.aboutQuoteId,
        aboutEduEn: body.aboutEduEn || DEFAULT_PROFILE.aboutEduEn,
        aboutEduId: body.aboutEduId || body.aboutEduEn || DEFAULT_PROFILE.aboutEduId,
        aboutProgEn: body.aboutProgEn || DEFAULT_PROFILE.aboutProgEn,
        aboutProgId: body.aboutProgId || body.aboutProgEn || DEFAULT_PROFILE.aboutProgId,
        aboutP1En: body.aboutP1En || DEFAULT_PROFILE.aboutP1En,
        aboutP1Id: body.aboutP1Id || body.aboutP1En || DEFAULT_PROFILE.aboutP1Id,
        aboutP2En: body.aboutP2En || DEFAULT_PROFILE.aboutP2En,
        aboutP2Id: body.aboutP2Id || body.aboutP2En || DEFAULT_PROFILE.aboutP2Id,
        aboutP3En: body.aboutP3En || DEFAULT_PROFILE.aboutP3En,
        aboutP3Id: body.aboutP3Id || body.aboutP3En || DEFAULT_PROFILE.aboutP3Id
      }
    });

    return NextResponse.json({ success: true, profile: updated });
  } catch (error) {
    console.error('Error updating profile:', error);
    return NextResponse.json({ error: 'Failed to update profile' }, { status: 500 });
  }
}
