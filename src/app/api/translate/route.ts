import { NextResponse } from 'next/server';

function decodeHtmlEntities(str: string): string {
  return str
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#x2F;/g, '/')
    .replace(/&#x60;/g, '`')
    .replace(/&#x3D;/g, '=');
}

export async function POST(req: Request) {
  try {
    const { text, from = 'en', to = 'id' } = await req.json();

    if (!text || typeof text !== 'string' || !text.trim()) {
      return NextResponse.json({ success: true, translatedText: '' });
    }

    const trimmed = text.trim();
    const langpair = `${from}|${to}`;
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(trimmed)}&langpair=${langpair}`;

    const res = await fetch(url, {
      headers: {
        'Accept': 'application/json',
      },
      next: { revalidate: 3600 }
    });

    if (!res.ok) {
      return NextResponse.json(
        { error: 'Gagal menghubungi server terjemahan' },
        { status: 502 }
      );
    }

    const data = await res.json();
    let translated = data?.responseData?.translatedText || '';

    // Clean HTML entities if any
    translated = decodeHtmlEntities(translated);

    return NextResponse.json({
      success: true,
      translatedText: translated
    });
  } catch (error: any) {
    console.error('Translation error:', error);
    return NextResponse.json(
      { error: error.message || 'Terjadi kesalahan saat menerjemahkan' },
      { status: 500 }
    );
  }
}
