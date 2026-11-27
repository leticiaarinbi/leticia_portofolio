import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

const DEFAULT_SEO = {
  id: 'default',
  metaTitleEn: 'Leticia Arinbi — Portfolio | Product Owner & UI/UX Designer',
  metaTitleId: 'Leticia Arinbi — Portofolio | Product Owner & Desainer UI/UX',
  metaDescEn: 'Explore the portfolio of Leticia Arinbi, an Information Management student, Product Owner, Data Analyst, and UI/UX Designer crafting thoughtful digital experiences.',
  metaDescId: 'Jelajahi portofolio Leticia Arinbi, mahasiswa Manajemen Informatika, Product Owner, Analis Data, dan Desainer UI/UX yang menciptakan pengalaman digital yang bermakna.',
  keywords: 'Leticia Arinbi, Product Owner, UI/UX Designer, Data Analyst, Information Management, Portfolio, Indonesia',
  ogImage: '/assets/images/profile.jpeg',
  ogTitleEn: 'Leticia Arinbi — Portfolio | Product Owner & UI/UX Designer',
  ogTitleId: 'Leticia Arinbi — Portofolio | Product Owner & Desainer UI/UX',
  ogDescEn: 'Passionate about understanding people, exploring ideas, and transforming complex needs into thoughtful digital experiences.',
  ogDescId: 'Bersemangat dalam memahami kebutuhan pengguna, mengeksplorasi ide, dan mengubah kebutuhan kompleks menjadi pengalaman digital bermakna.',
  canonicalUrl: 'https://leticiaarinbi.com',
  authorName: 'Leticia Arinbi',
  twitterHandle: '@leticiaarinbi'
};

// GET SEO Settings
export async function GET() {
  try {
    let seo = await prisma.seoSettings.findUnique({
      where: { id: 'default' }
    });

    if (!seo) {
      seo = await prisma.seoSettings.create({
        data: DEFAULT_SEO
      });
    }

    return NextResponse.json({ seo });
  } catch (error) {
    console.error('Error fetching SEO settings:', error);
    return NextResponse.json({ seo: DEFAULT_SEO });
  }
}

// PUT / POST Update SEO Settings
export async function PUT(req: NextRequest) {
  try {
    const body = await req.json();

    const updated = await prisma.seoSettings.upsert({
      where: { id: 'default' },
      update: {
        metaTitleEn: body.metaTitleEn || DEFAULT_SEO.metaTitleEn,
        metaTitleId: body.metaTitleId || body.metaTitleEn || DEFAULT_SEO.metaTitleId,
        metaDescEn: body.metaDescEn || DEFAULT_SEO.metaDescEn,
        metaDescId: body.metaDescId || body.metaDescEn || DEFAULT_SEO.metaDescId,
        keywords: body.keywords ?? DEFAULT_SEO.keywords,
        ogImage: body.ogImage ?? DEFAULT_SEO.ogImage,
        ogTitleEn: body.ogTitleEn ?? body.metaTitleEn,
        ogTitleId: body.ogTitleId ?? body.metaTitleId,
        ogDescEn: body.ogDescEn ?? body.metaDescEn,
        ogDescId: body.ogDescId ?? body.metaDescId,
        canonicalUrl: body.canonicalUrl ?? DEFAULT_SEO.canonicalUrl,
        authorName: body.authorName ?? DEFAULT_SEO.authorName,
        twitterHandle: body.twitterHandle ?? DEFAULT_SEO.twitterHandle
      },
      create: {
        ...DEFAULT_SEO,
        ...body,
        id: 'default'
      }
    });

    return NextResponse.json({ success: true, seo: updated });
  } catch (error) {
    console.error('Error updating SEO settings:', error);
    return NextResponse.json(
      { error: 'Gagal menyimpan pengaturan SEO' },
      { status: 500 }
    );
  }
}
