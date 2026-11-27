import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { hashPassword, verifySessionToken, createSessionToken } from '@/lib/auth';

export async function PUT(req: NextRequest) {
  try {
    const token = req.cookies.get('cms_session')?.value;
    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const session = verifySessionToken(token);
    if (!session) {
      return NextResponse.json({ error: 'Sesi telah kedaluwarsa, silakan login ulang' }, { status: 401 });
    }

    const body = await req.json();
    const { currentPassword, newPassword, newEmail } = body;

    if (!currentPassword) {
      return NextResponse.json(
        { error: 'Password saat ini wajib diisi untuk verifikasi keamanan!' },
        { status: 400 }
      );
    }

    // Find current user
    const user = await prisma.user.findUnique({
      where: { id: session.userId }
    });

    if (!user) {
      return NextResponse.json({ error: 'Akun admin tidak ditemukan' }, { status: 404 });
    }

    // Verify current password
    const hashedCurrent = hashPassword(currentPassword);
    const isPasswordValid = user.password === hashedCurrent || user.password === currentPassword;

    if (!isPasswordValid) {
      return NextResponse.json(
        { error: 'Password saat ini salah!' },
        { status: 400 }
      );
    }

    // Build update payload
    const updateData: { email?: string; password?: string } = {};

    if (newEmail && newEmail.trim() !== '') {
      const emailTrimmed = newEmail.trim().toLowerCase();
      if (emailTrimmed !== user.email) {
        // Check if email already taken
        const existing = await prisma.user.findUnique({
          where: { email: emailTrimmed }
        });
        if (existing && existing.id !== user.id) {
          return NextResponse.json(
            { error: 'Email tersebut sudah digunakan oleh akun lain!' },
            { status: 400 }
          );
        }
        updateData.email = emailTrimmed;
      }
    }

    if (newPassword && newPassword.trim() !== '') {
      if (newPassword.trim().length < 6) {
        return NextResponse.json(
          { error: 'Password baru minimal 6 karakter!' },
          { status: 400 }
        );
      }
      updateData.password = hashPassword(newPassword.trim());
    }

    if (Object.keys(updateData).length === 0) {
      return NextResponse.json(
        { error: 'Tidak ada data perubahan yang dikirim' },
        { status: 400 }
      );
    }

    const updatedUser = await prisma.user.update({
      where: { id: user.id },
      data: updateData
    });

    // Create fresh session token if email changed
    const newToken = createSessionToken(updatedUser.id, updatedUser.email);

    const res = NextResponse.json({
      success: true,
      message: 'Kredensial keamanan berhasil diperbarui! ✨',
      user: {
        id: updatedUser.id,
        email: updatedUser.email,
        name: updatedUser.name
      }
    });

    res.cookies.set({
      name: 'cms_session',
      value: newToken,
      httpOnly: true,
      sameSite: 'lax',
      path: '/',
      maxAge: 7 * 24 * 60 * 60
    });

    return res;
  } catch (error: any) {
    console.error('Password update error:', error);
    return NextResponse.json(
      { error: error.message || 'Gagal memperbarui keamanan akun' },
      { status: 500 }
    );
  }
}
