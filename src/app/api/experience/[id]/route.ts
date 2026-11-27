import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// GET single experience item
export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const item = await prisma.experience.findUnique({
      where: { id }
    });

    if (!item) {
      return NextResponse.json({ error: 'Experience item not found' }, { status: 404 });
    }

    return NextResponse.json({ item });
  } catch (error) {
    console.error('Error fetching experience item:', error);
    return NextResponse.json({ error: 'Failed to fetch experience item' }, { status: 500 });
  }
}

// PUT update experience item
export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await req.json();

    const updated = await prisma.experience.update({
      where: { id },
      data: {
        periodEn: body.periodEn,
        periodId: body.periodId || body.periodEn,
        roleEn: body.roleEn,
        roleId: body.roleId || body.roleEn,
        org: body.org,
        descEn: body.descEn,
        descId: body.descId || body.descEn,
        order: body.order ? Number(body.order) : 0,
        published: body.published ?? true
      }
    });

    return NextResponse.json({ success: true, experience: updated });
  } catch (error) {
    console.error('Error updating experience item:', error);
    return NextResponse.json({ error: 'Failed to update experience item' }, { status: 500 });
  }
}

// DELETE experience item
export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await prisma.experience.delete({
      where: { id }
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting experience item:', error);
    return NextResponse.json({ error: 'Failed to delete experience item' }, { status: 500 });
  }
}
