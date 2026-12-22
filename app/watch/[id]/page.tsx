import { notFound } from 'next/navigation';
import Link from 'next/link';
import { supabaseRequest } from '../../../lib/server';
import WatchPlayer from './watch-player';
export const dynamic='force-dynamic';
type Props={params:Promise<{id:string}>};
export default async function WatchPage({params}:Props){const {id}=await params;let item:{title:string;description:string;playback_url:string;content_type:string}|null=null;try{const r=await supabaseRequest('media_items?select=title,description,playback_url,content_type&id=eq.'+encodeURIComponent(id)+'&is_published=eq.true&limit=1');if(r.ok){const rows=await r.json();item=rows[0]||null}}catch{}if(!item||!String(item.playback_url||'').startsWith('https://'))notFound();return <main className="watch-shell"><Link href="/" className="watch-back">← Kembali ke katalog</Link><h1>{item.title}</h1><div className="watch-player"><WatchPlayer src={item.playback_url} title={item.title} /></div><p>{item.description}</p><small>Jika tayangan tidak dapat diputar, periksa dukungan format stream pada browser TV dan izin dari penyedia konten.</small></main>}
