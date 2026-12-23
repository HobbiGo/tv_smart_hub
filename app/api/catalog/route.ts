import { NextResponse } from 'next/server';
import { supabaseRequest } from '../../../lib/server';
export const dynamic = 'force-dynamic';
export async function GET() {
  try {
    const response = await supabaseRequest('media_items?select=id,title,description,category,poster_url,playback_url,content_type,year,is_featured,is_published,origin_country,subtitle_language,subtitle_url,created_at&is_published=eq.true&order=is_featured.desc,created_at.desc');
    if (!response.ok) return NextResponse.json({ error: 'Gagal membaca katalog.' }, { status: 502 });
    return NextResponse.json({ items: await response.json(), configured: true });
  } catch (error) {
    return NextResponse.json({ items: [], configured: false, message: error instanceof Error ? error.message : 'Konfigurasi server belum tersedia.' }, { status: 200 });
  }
}
