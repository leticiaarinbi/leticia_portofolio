import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// GET all published projects (ordered)
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const includeUnpublished = searchParams.get('all') === 'true';

    const projects = await prisma.project.findMany({
      where: includeUnpublished ? {} : { published: true },
      orderBy: { order: 'asc' }
    });

    return NextResponse.json({ projects });
  } catch (error) {
    console.error('Error fetching projects:', error);
    return NextResponse.json(
      { error: 'Failed to fetch projects' },
      { status: 500 }
    );
  }
}

// POST create new project (for CMS)
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      code,
      titleEn,
      titleId,
      descEn,
      descId,
      roleEn,
      roleId,
      year,
      image,
      altEn,
      altId,
      demoUrl,
      githubUrl,
      figmaUrl,
      order,
      published
    } = body;

    if (!code || !titleEn || !titleId || !image) {
      return NextResponse.json(
        { error: 'Missing required project fields (code, title, image)' },
        { status: 400 }
      );
    }

    const newProject = await prisma.project.create({
      data: {
        code,
        titleEn,
        titleId,
        descEn: descEn || '',
        descId: descId || '',
        roleEn: roleEn || '',
        roleId: roleId || '',
        year: year || new Date().getFullYear().toString(),
        image,
        altEn: altEn || titleEn,
        altId: altId || titleId,
        demoUrl,
        githubUrl,
        figmaUrl,
        order: order ?? 0,
        published: published ?? true
      }
    });

    return NextResponse.json({ success: true, project: newProject }, { status: 201 });
  } catch (error) {
    console.error('Error creating project:', error);
    return NextResponse.json(
      { error: 'Failed to create project' },
      { status: 500 }
    );
  }
}
