import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// GET testimonials
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const includeUnpublished = searchParams.get('all') === 'true';

    const items = await prisma.testimonial.findMany({
      where: includeUnpublished ? {} : { published: true },
      orderBy: { order: 'asc' }
    });

    return NextResponse.json({ testimonials: items });
  } catch (error) {
    console.error('Error fetching testimonials:', error);
    return NextResponse.json(
      { error: 'Failed to fetch testimonials' },
      { status: 500 }
    );
  }
}

// POST create testimonial (for CMS)
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      name,
      roleEn,
      roleId,
      company,
      avatar,
      contentEn,
      contentId,
      rating,
      order,
      published
    } = body;

    if (!name || !contentEn) {
      return NextResponse.json(
        { error: 'Nama dan Konten Rekomendasi wajib diisi!' },
        { status: 400 }
      );
    }

    const item = await prisma.testimonial.create({
      data: {
        name: name.trim(),
        roleEn: roleEn?.trim() || 'Colleague',
        roleId: roleId?.trim() || roleEn?.trim() || 'Rekan Kerja',
        company: company?.trim() || '',
        avatar: avatar?.trim() || '',
        contentEn: contentEn.trim(),
        contentId: contentId?.trim() || contentEn.trim(),
        rating: rating ? Number(rating) : 5,
        order: order !== undefined ? Number(order) : 0,
        published: published ?? true
      }
    });

    return NextResponse.json({ success: true, testimonial: item }, { status: 201 });
  } catch (error) {
    console.error('Error creating testimonial:', error);
    return NextResponse.json(
      { error: 'Failed to create testimonial' },
      { status: 500 }
    );
  }
}
