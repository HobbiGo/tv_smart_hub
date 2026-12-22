import { NextRequest, NextResponse } from 'next/server';
import { requireAdmin, supabaseRequest } from '../../../../lib/server';
export const dynamic = 'force-dynamic';
const allowed = ['title','description','category','poster_url','playback_url','content_type','year','is_featured','is_published','rights_reference'];
function clean(input: Record<string, unknown>) { const output: Record<string, unknown> = {}; for (const key of allowed) if (key in input) output[key] = input[key]; return output; }
export async function GET() {
  const denied = await requireAdmin(); if (denied) return denied;
  try { const r = await supabaseRequest('media_items?select=*&order=created_at.desc'); if (!r.ok) return NextResponse.json({error:'Gagal membaca data admin.'},{status:502}); return NextResponse.json({items:await r.json()}); }
  catch(e) { return NextResponse.json({error:e instanceof Error?e.message:'Server error'},{status:503}); }
}
export async function POST(request: NextRequest) {
  const denied = await requireAdmin(); if (denied) return denied;
  const body = await request.json().catch(()=>null); if (!body || !String(body.title||'').trim()) return NextResponse.json({error:'Judul wajib diisi.'},{status:400});
  const playback = String(body.playback_url||''); if (playback && (!playback.startsWith('https://') || playback.length > 2048)) return NextResponse.json({error:'URL pemutaran harus HTTPS.'},{status:400}); if (body.is_published && (!playback || !String(body.rights_reference||'').trim())) return NextResponse.json({error:'Konten publik wajib memiliki URL tayangan dan referensi izin distribusi.'},{status:400}); if (body.is_published && (!playback || !String(body.rights_reference||'').trim())) return NextResponse.json({error:'Konten publik wajib memiliki URL tayangan dan referensi izin distribusi.'},{status:400});
  try { const r=await supabaseRequest('media_items',{method:'POST',headers:{Prefer:'return=representation'},body:JSON.stringify(clean({...body,title:String(body.title).trim()}))}); const data=await r.json().catch(()=>null); return NextResponse.json(data,{status:r.ok?201:502}); }
  catch(e) { return NextResponse.json({error:e instanceof Error?e.message:'Server error'},{status:503}); }
}
export async function PATCH(request: NextRequest) {
  const denied = await requireAdmin(); if (denied) return denied;
  const body = await request.json().catch(()=>null); if (!body?.id) return NextResponse.json({error:'ID wajib diisi.'},{status:400});
  const playback = String(body.playback_url||''); if (playback && (!playback.startsWith('https://') || playback.length > 2048)) return NextResponse.json({error:'URL pemutaran harus HTTPS.'},{status:400}); if (body.is_published && (!playback || !String(body.rights_reference||'').trim())) return NextResponse.json({error:'Konten publik wajib memiliki URL tayangan dan referensi izin distribusi.'},{status:400});
  try { const r=await supabaseRequest('media_items?id=eq.'+encodeURIComponent(String(body.id)),{method:'PATCH',headers:{Prefer:'return=representation'},body:JSON.stringify(clean(body))}); const data=await r.json().catch(()=>null); return NextResponse.json(data,{status:r.ok?200:502}); }
  catch(e) { return NextResponse.json({error:e instanceof Error?e.message:'Server error'},{status:503}); }
}
export async function DELETE(request: NextRequest) {
  const denied = await requireAdmin(); if (denied) return denied;
  const id=request.nextUrl.searchParams.get('id'); if (!id) return NextResponse.json({error:'ID wajib diisi.'},{status:400});
  try { const r=await supabaseRequest('media_items?id=eq.'+encodeURIComponent(id),{method:'DELETE'}); return NextResponse.json({ok:r.ok},{status:r.ok?200:502}); }
  catch(e) { return NextResponse.json({error:e instanceof Error?e.message:'Server error'},{status:503}); }
}
