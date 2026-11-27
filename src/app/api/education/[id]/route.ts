import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// GET single education or certification
export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const item = await prisma.education.findUnique({
      where: { id }
    });

    if (!item) {
      return NextResponse.json({ error: 'Item not found' }, { status: 404 });
    }

    return NextResponse.json({ item });
  } catch (error) {
    console.error('Error fetching item:', error);
    return NextResponse.json({ error: 'Failed to fetch item' }, { status: 500 });
  }
}

// PUT update education or certification
export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await req.json();

    const updated = await prisma.education.update({
      where: { id },
      data: {
        type: body.type ? body.type.toUpperCase() : undefined,
        periodEn: body.periodEn,
        periodId: body.periodId,
        titleEn: body.titleEn,
        titleId: body.titleId || body.titleEn,
        subtitleEn: body.subtitleEn,
        subtitleId: body.subtitleId || body.subtitleEn,
        badgeTextEn: body.badgeTextEn,
        badgeTextId: body.badgeTextId || body.badgeTextEn,
        order: body.order ? Number(body.order) : 0,
        published: body.published ?? true
      }
    });

    return NextResponse.json({ success: true, item: updated });
  } catch (error) {
    console.error('Error updating item:', error);
    return NextResponse.json({ error: 'Failed to update item' }, { status: 500 });
  }
}

// DELETE education or certification
export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await prisma.education.delete({
      where: { id }
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting item:', error);
    return NextResponse.json({ error: 'Failed to delete item' }, { status: 500 });
  }
}
