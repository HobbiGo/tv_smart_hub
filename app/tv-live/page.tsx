"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Radio, Search, ShieldCheck } from "lucide-react";

type Channel = { name: string; country: string; region: string; language: string; category: string; url: string; note: string };

const channels: Channel[] = [
  { name: "TVRI World", country: "Indonesia", region: "Asia", language: "English / Indonesia", category: "Public TV", url: "https://klik.tvri.go.id/detailchannel/TVRI_CH_02", note: "Halaman siaran resmi TVRI." },
  { name: "CNA", country: "Singapore", region: "Asia", language: "English", category: "News", url: "https://www.channelnewsasia.com/watch", note: "Live streaming 24/7 dari Mediacorp." },
  { name: "ABC News Live", country: "United States", region: "Americas", language: "English", category: "News", url: "https://abcnews.com/Live", note: "Kanal berita live gratis dari ABC News." },
  { name: "Sky News", country: "United Kingdom", region: "Europe", language: "English", category: "News", url: "https://www.youtube.com/@SkyNews/live", note: "Siaran resmi Sky News di YouTube." },
  { name: "CGTN", country: "China", region: "Asia", language: "English", category: "News", url: "https://www.cgtn.com/tv", note: "Halaman TV resmi CGTN." },
  { name: "CCTV-13", country: "China", region: "Asia", language: "Mandarin", category: "News", url: "https://tv.cctv.com/live/cctv13/", note: "Halaman live resmi CCTV; akses dapat dibatasi wilayah." },
  { name: "Al Jazeera English", country: "Qatar", region: "Asia", language: "English", category: "News", url: "https://www.aljazeera.com/video/live/", note: "Siaran live resmi Al Jazeera." },
  { name: "DW News", country: "Germany", region: "Europe", language: "English", category: "News", url: "https://www.youtube.com/@dwnews/live", note: "Siaran resmi DW News di YouTube." },
  { name: "France 24 English", country: "France", region: "Europe", language: "English", category: "News", url: "https://www.youtube.com/@FRANCE24/live", note: "Siaran resmi France 24 di YouTube." },
  { name: "NHK WORLD-JAPAN", country: "Japan", region: "Asia", language: "English", category: "Public TV", url: "https://www3.nhk.or.jp/nhkworld/en/live/", note: "Live TV resmi NHK WORLD-JAPAN." }
];

export default function LiveTVPage() {
  const [query, setQuery] = useState("");
  const [region, setRegion] = useState("All");
  const regions = ["All", "Asia", "Americas", "Europe"];
  const visible = useMemo(() => channels.filter((c) =>
    (region === "All" || c.region === region) &&
    (c.name + " " + c.country + " " + c.language + " " + c.category).toLowerCase().includes(query.toLowerCase())
  ), [query, region]);

  return (
    <main className="live-page">
      <header className="live-header">
        <Link href="/" className="live-back"><ArrowLeft size={17}/> Beranda</Link>
        <Link className="logo" href="/"><span>▶</span> SMART TV <b>HUB</b></Link>
        <span className="live-label"><Radio size={15}/> WORLD LIVE TV</span>
      </header>
      <section className="live-intro">
        <span className="eyebrow">SALURAN RESMI INTERNASIONAL</span>
        <h1>World <em>Live TV</em></h1>
        <p>Pilih channel dari berbagai negara. Setiap tombol membuka halaman siaran resmi milik penyiar.</p>
        <label className="live-search"><Search size={17}/><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Cari channel, negara, atau bahasa..." /></label>
        <div className="live-filters">{regions.map((r) => <button key={r} className={region === r ? "selected" : ""} onClick={() => setRegion(r)}>{r === "All" ? "Semua wilayah" : r}</button>)}</div>
      </section>
      <section className="live-grid">
        {visible.map((c) => (
          <article className="live-card" key={c.name}>
            <div className="live-card-top"><span className="live-dot"/> SUMBER RESMI <span className="live-country">{c.country}</span></div>
            <div className="live-card-icon"><Radio size={25}/></div>
            <h2>{c.name}</h2>
            <p className="live-meta">{c.category} · {c.language}</p>
            <p className="live-note">{c.note}</p>
            <a className="live-watch" href={c.url} target="_blank" rel="noopener noreferrer">Buka siaran resmi <ExternalLink size={15}/></a>
          </article>
        ))}
      </section>
      {visible.length === 0 && <p className="live-empty">Channel tidak ditemukan.</p>}
      <footer className="live-footer"><ShieldCheck size={15}/> SMART TV HUB hanya menautkan siaran yang dipublikasikan oleh penyiar atau kanal resminya. Ketersediaan dapat berubah dan sebagian channel membatasi wilayah.</footer>
    </main>
  );
}
