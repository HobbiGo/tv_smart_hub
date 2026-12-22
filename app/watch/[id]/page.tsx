import { notFound } from 'next/navigation';
import Link from 'next/link';
import { supabaseRequest } from '@/lib/server';
export const dynamic='force-dynamic';
type Props={params:Promise<{id:string}>};
export default async function WatchPage({params}:Props){const {id}=await params;let item:any=null;try{const r=await supabaseRequest('media_items?select=id,title,description,playback_url,content_type&id=eq.'+encodeURIComponent(id)+'&is_published=eq.true&limit=1');if(r.ok){const rows=await r.json();item=rows[0]||null}}catch{}if(!item||!String(item.playback_url||'').startsWith('https://'))notFound();return <main className="watch-shell"><Link href="/" className="watch-back">← Kembali ke katalog</Link><h1>{item.title}</h1><div className="watch-player"><video controls playsInline preload="metadata" src={item.playback_url} /></div><p>{item.description}</p><small>Pastikan sumber video memiliki izin distribusi dan mendukung pemutaran lintas perangkat.</small></main>}
