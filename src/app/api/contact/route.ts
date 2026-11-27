import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { verifySessionToken } from '@/lib/auth';

// GET: Fetch all incoming messages for CMS Inbox
export async function GET(req: NextRequest) {
  try {
    const token = req.cookies.get('cms_session')?.value;
    if (!token || !verifySessionToken(token)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const messages = await prisma.message.findMany({
      orderBy: { createdAt: 'desc' }
    });

    const unreadCount = messages.filter((m) => !m.read).length;

    return NextResponse.json({
      success: true,
      messages,
      unreadCount
    });
  } catch (error: any) {
    console.error('Error fetching messages:', error);
    return NextResponse.json(
      { error: error.message || 'Gagal mengambil pesan masuk' },
      { status: 500 }
    );
  }
}

// POST: Public submission from visitors via portfolio contact form
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, subject, message, category = 'GENERAL' } = body;

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Nama, Email, dan Pesan wajib diisi!' },
        { status: 400 }
      );
    }

    // Basic email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Format alamat email tidak valid!' },
        { status: 400 }
      );
    }

    const newMessage = await prisma.message.create({
      data: {
        name: name.trim(),
        email: email.trim().toLowerCase(),
        subject: subject?.trim() || null,
        message: message.trim(),
        category: category || 'GENERAL',
        read: false
      }
    });

    return NextResponse.json({
      success: true,
      message: 'Pesan Anda berhasil terkirim! Terima kasih telah menghubungi Leticia.',
      data: newMessage
    });
  } catch (error: any) {
    console.error('Contact submission error:', error);
    return NextResponse.json(
      { error: error.message || 'Terjadi kesalahan saat mengirim pesan' },
      { status: 500 }
    );
  }
}
