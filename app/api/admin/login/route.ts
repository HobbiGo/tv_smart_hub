import { NextRequest, NextResponse } from 'next/server';
import { createAdminSession, validAdminPassword } from '../../../../lib/server';
export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => ({}));
  if (!validAdminPassword(String(body.password || ''))) return NextResponse.json({ error: 'Password tidak sesuai.' }, { status: 401 });
  try { await createAdminSession(); return NextResponse.json({ ok: true }); }
  catch (error) { return NextResponse.json({ error: error instanceof Error ? error.message : 'Gagal membuat sesi.' }, { status: 500 }); }
}
