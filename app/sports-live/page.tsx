"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Radio, Search, ShieldCheck } from "lucide-react";

type SportsSource = { name: string; country: string; region: string; sports: string; url: string; note: string };

const sources: SportsSource[] = [
  { name: "Eurovision Sport", country: "Internasional / Eropa", region: "Global", sports: "Atletik, akuatik, basket, bersepeda, senam, olahraga musim dingin dan lainnya", url: "https://eurovisionsport.com/en", note: "Platform resmi gratis untuk siaran live, tayangan ulang, dan highlight. Ketersediaan acara dapat dibatasi wilayah." },
  { name: "SBS Sport / SBS On Demand", country: "Australia", region: "Asia-Pacific", sports: "Sepak bola, balap sepeda, dan olahraga pilihan", url: "https://www.sbs.com.au/sport", note: "Siaran olahraga gratis pilihan melalui layanan resmi SBS; sebagian konten hanya tersedia di Australia." },
  { name: "ABC iview", country: "Australia", region: "Asia-Pacific", sports: "Olahraga pilihan dan acara publik", url: "https://iview.abc.net.au/", note: "Layanan resmi ABC; jadwal olahraga dan siaran langsung mengikuti program yang tersedia." },
  { name: "7plus Sport", country: "Australia", region: "Asia-Pacific", sports: "Kriket, AFL, balap, atletik, dan olahraga pilihan", url: "https://7plus.com.au/sport", note: "Olahraga gratis pilihan dari Seven; biasanya memerlukan akun dan dapat dibatasi untuk Australia." },
  { name: "9Now", country: "Australia", region: "Asia-Pacific", sports: "Basket, netball, dan olahraga pilihan", url: "https://www.9now.com.au/", note: "Siaran gratis pilihan dari Nine sesuai hak siar dan jadwal; ketersediaan dapat dibatasi wilayah." },
  { name: "10 Play", country: "Australia", region: "Asia-Pacific", sports: "Olahraga dan acara pilihan", url: "https://10play.com.au/", note: "Platform resmi Network 10; siaran olahraga bergantung jadwal dan hak siar." },
  { name: "HOY TV", country: "Hong Kong", region: "Asia-Pacific", sports: "Sepak bola, voli, dan acara olahraga pilihan", url: "https://hoy.tv/", note: "Penyiar free-to-air Hong Kong yang menayangkan sejumlah acara olahraga; jadwal dan akses mengikuti wilayah." },
  { name: "CCTV-5 体育", country: "China", region: "Asia-Pacific", sports: "Olahraga umum, kompetisi nasional dan internasional", url: "https://tv.cctv.com/live/cctv5/", note: "Portal resmi CCTV-5. Akses live dapat dibatasi wilayah dan tidak semua program tersedia di luar China." },
  { name: "CCTV-5+ 体育赛事", country: "China", region: "Asia-Pacific", sports: "Pertandingan dan kompetisi olahraga", url: "https://tv.cctv.com/live/cctv5plus/", note: "Portal resmi CCTV-5+. Ketersediaan siaran mengikuti hak siar dan wilayah." },
  { name: "Olympics", country: "Internasional", region: "Global", sports: "Olimpiade, cabang olahraga dan tayangan ulang", url: "https://olympics.com/en/live", note: "Portal resmi Olimpiade; konten live dan replay berbeda menurut negara dan periode." },
  { name: "World Aquatics", country: "Internasional", region: "Global", sports: "Renang, loncat indah, polo air, renang artistik", url: "https://www.worldaquatics.com/", note: "Federasi resmi; jadwal dan akses live dapat berbeda berdasarkan event dan hak siar." },
  { name: "World Athletics", country: "Internasional", region: "Global", sports: "Atletik", url: "https://worldathletics.org/", note: "Situs federasi resmi untuk jadwal, live coverage pilihan, dan tayangan ulang." }
];

export default function SportsLivePage() {
  const [query, setQuery] = useState("");
  const [region, setRegion] = useState("All");
  const regions = ["All", "Global", "Asia-Pacific"];
  const visible = useMemo(() => sources.filter((s) =>
    (region === "All" || s.region === region) &&
    (s.name + " " + s.country + " " + s.sports).toLowerCase().includes(query.toLowerCase())
  ), [query, region]);

  return (
    <main className="live-page">
      <header className="live-header">
        <Link href="/" className="live-back"><ArrowLeft size={17}/> Beranda</Link>
        <Link className="logo" href="/"><span>▶</span> SMART TV <b>HUB</b></Link>
        <span className="live-label"><Radio size={15}/> SPORTS LIVE WORLD</span>
      </header>
      <section className="live-intro">
        <span className="eyebrow">SIARAN OLAHRAGA RESMI & GRATIS</span>
        <h1>Sports <em>Live World</em></h1>
        <p>Direktori sumber olahraga resmi dari berbagai negara, termasuk Australia, Hong Kong, dan China. Pilih sumber untuk membuka siaran atau jadwal resmi. Tidak semua acara tersedia gratis atau dapat ditonton dari setiap negara.</p>
        <label className="live-search"><Search size={17}/><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Cari olahraga, negara, atau channel..." /></label>
        <div className="live-filters">{regions.map((r) => <button key={r} className={region === r ? "selected" : ""} onClick={() => setRegion(r)}>{r === "All" ? "Semua wilayah" : r}</button>)}</div>
      </section>
      <section className="live-grid">
        {visible.map((s) => (
          <article className="live-card" key={s.name}>
            <div className="live-card-top"><span className="live-dot"/> SUMBER RESMI <span className="live-country">{s.country}</span></div>
            <div className="live-card-icon"><Radio size={25}/></div>
            <h2>{s.name}</h2>
            <p className="live-meta">{s.sports}</p>
            <p className="live-note">{s.note}</p>
            <a className="live-watch" href={s.url} target="_blank" rel="noopener noreferrer">Buka sumber resmi <ExternalLink size={15}/></a>
          </article>
        ))}
      </section>
      {visible.length === 0 && <p className="live-empty">Sumber tidak ditemukan.</p>}
      <footer className="live-footer"><ShieldCheck size={15}/> SMART TV HUB menautkan layanan resmi. Hak siar, akun gratis, geoblocking, dan ketersediaan live player mengikuti ketentuan penyiar atau federasi.</footer>
    </main>
  );
}
