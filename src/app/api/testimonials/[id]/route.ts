import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// GET single testimonial
export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const item = await prisma.testimonial.findUnique({
      where: { id }
    });

    if (!item) {
      return NextResponse.json({ error: 'Testimonial not found' }, { status: 404 });
    }

    return NextResponse.json({ item });
  } catch (error) {
    console.error('Error fetching testimonial:', error);
    return NextResponse.json({ error: 'Failed to fetch testimonial' }, { status: 500 });
  }
}

// PUT update testimonial
export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await req.json();

    const updated = await prisma.testimonial.update({
      where: { id },
      data: {
        name: body.name?.trim(),
        roleEn: body.roleEn?.trim(),
        roleId: body.roleId?.trim() || body.roleEn?.trim(),
        company: body.company?.trim(),
        avatar: body.avatar !== undefined ? body.avatar : undefined,
        contentEn: body.contentEn?.trim(),
        contentId: body.contentId?.trim() || body.contentEn?.trim(),
        rating: body.rating !== undefined ? Number(body.rating) : 5,
        order: body.order !== undefined ? Number(body.order) : 0,
        published: body.published ?? true
      }
    });

    return NextResponse.json({ success: true, testimonial: updated });
  } catch (error) {
    console.error('Error updating testimonial:', error);
    return NextResponse.json({ error: 'Failed to update testimonial' }, { status: 500 });
  }
}

// DELETE testimonial
export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await prisma.testimonial.delete({
      where: { id }
    });

    return NextResponse.json({ success: true, message: 'Testimonial deleted successfully' });
  } catch (error) {
    console.error('Error deleting testimonial:', error);
    return NextResponse.json({ error: 'Failed to delete testimonial' }, { status: 500 });
  }
}
