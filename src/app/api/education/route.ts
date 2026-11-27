import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// GET all education & certifications
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const includeUnpublished = searchParams.get('all') === 'true';

    const items = await prisma.education.findMany({
      where: includeUnpublished ? {} : { published: true },
      orderBy: { order: 'asc' }
    });

    return NextResponse.json({ education: items });
  } catch (error) {
    console.error('Error fetching education:', error);
    return NextResponse.json(
      { error: 'Failed to fetch education' },
      { status: 500 }
    );
  }
}

// POST create education or certification
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      type,
      periodEn,
      periodId,
      titleEn,
      titleId,
      subtitleEn,
      subtitleId,
      badgeTextEn,
      badgeTextId,
      order,
      published
    } = body;

    if (!type || !titleEn) {
      return NextResponse.json(
        { error: 'Type and Title are required' },
        { status: 400 }
      );
    }

    const item = await prisma.education.create({
      data: {
        type: type.toUpperCase(),
        periodEn,
        periodId,
        titleEn,
        titleId: titleId || titleEn,
        subtitleEn,
        subtitleId: subtitleId || subtitleEn,
        badgeTextEn,
        badgeTextId: badgeTextId || badgeTextEn,
        order: order ?? 0,
        published: published ?? true
      }
    });

    return NextResponse.json({ success: true, education: item }, { status: 201 });
  } catch (error) {
    console.error('Error creating education:', error);
    return NextResponse.json(
      { error: 'Failed to create education' },
      { status: 500 }
    );
  }
}
