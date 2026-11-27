import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// GET experience items
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const includeUnpublished = searchParams.get('all') === 'true';

    const items = await prisma.experience.findMany({
      where: includeUnpublished ? {} : { published: true },
      orderBy: { order: 'asc' }
    });

    return NextResponse.json({ experience: items });
  } catch (error) {
    console.error('Error fetching experience:', error);
    return NextResponse.json(
      { error: 'Failed to fetch experience' },
      { status: 500 }
    );
  }
}

// POST create experience item (for CMS)
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { periodEn, periodId, roleEn, roleId, org, descEn, descId, order, published } = body;

    if (!org || !roleEn) {
      return NextResponse.json(
        { error: 'Missing required experience fields' },
        { status: 400 }
      );
    }

    const item = await prisma.experience.create({
      data: {
        periodEn: periodEn || 'Present',
        periodId: periodId || 'Sekarang',
        roleEn,
        roleId: roleId || roleEn,
        org,
        descEn: descEn || '',
        descId: descId || descEn || '',
        order: order ?? 0,
        published: published ?? true
      }
    });

    return NextResponse.json({ success: true, experience: item }, { status: 201 });
  } catch (error) {
    console.error('Error creating experience:', error);
    return NextResponse.json(
      { error: 'Failed to create experience' },
      { status: 500 }
    );
  }
}
