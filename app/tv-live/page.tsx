"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Maximize, Radio, Search, ShieldCheck, X, ExternalLink } from "lucide-react";

type Channel = {
  name: string;
  country: string;
  language: string;
  category: string;
  channelId: string;
  officialUrl: string;
  note: string;
};

const channels: Channel[] = [
  {
    name: "CGTN Live 24/7",
    country: "China",
    language: "English",
    category: "Berita Internasional China",
    channelId: "UCgrNz-aDmcr2uuto8_DL2jg",
    officialUrl: "https://www.youtube.com/@cgtn/live",
    note: "Siaran langsung resmi CGTN. Gratis ditonton melalui YouTube tanpa berlangganan; ketersediaan live mengikuti jadwal penyiar."
  },
  {
    name: "DW News Live",
    country: "Jerman",
    language: "English",
    category: "Berita Internasional",
    channelId: "UCknLrEdhRCp1aegoMqRaCZg",
    officialUrl: "https://www.youtube.com/@dwnews/live",
    note: "Siaran berita langsung dari kanal YouTube resmi DW News."
  },
  {
    name: "Al Jazeera English",
    country: "Qatar",
    language: "English",
    category: "Berita Internasional",
    channelId: "UCNye-wNBqNL5ZzHSJj3l8Bg",
    officialUrl: "https://www.youtube.com/@aljazeeraenglish/live",
    note: "Siaran langsung dari kanal resmi Al Jazeera English."
  },
  {
    name: "ABC News Live",
    country: "Amerika Serikat",
    language: "English",
    category: "Berita 24 Jam",
    channelId: "UCBi2mrWuNuyYy4gbM6fU18Q",
    officialUrl: "https://www.youtube.com/@ABCNews/live",
    note: "Liputan berita dan peristiwa langsung dari kanal resmi ABC News."
  },
  {
    name: "NHK WORLD-JAPAN",
    country: "Jepang",
    language: "English",
    category: "TV Publik Internasional",
    channelId: "UCSPEjw8F2nQDtmUKPFNF7_A",
    officialUrl: "https://www.youtube.com/@NHKWORLDJAPAN/live",
    note: "Berita langsung dari penyiar publik internasional Jepang."
  }
];

export default function LiveTVPage() {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Channel | null>(null);
  const visible = useMemo(() => channels.filter((c) =>
    (c.name + " " + c.country + " " + c.language + " " + c.category).toLowerCase().includes(query.toLowerCase())
  ), [query]);

  return (
    <main className="live-page">
      <header className="live-header">
        <Link href="/" className="live-back"><ArrowLeft size={17}/> Beranda</Link>
        <Link className="logo" href="/"><span>▶</span> SMART TV <b>HUB</b></Link>
        <span className="live-label"><Radio size={15}/> LIVE GRATIS</span>
      </header>
      <section className="live-intro">
        <span className="eyebrow">PILIHAN SIARAN LANGSUNG GRATIS</span>
        <h1>World <em>Live TV</em></h1>
        <p>Daftar awal ini hanya menampilkan kanal resmi yang menyediakan siaran publik gratis tanpa kewajiban membuat akun atau berlangganan. Pilih channel untuk memutar langsung di layar SMART TV HUB.</p>
        <label className="live-search"><Search size={17}/><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Cari channel atau negara..." /></label>
        <p className="live-free-note"><ShieldCheck size={15}/> Tidak perlu login SMART TV HUB atau akun penyedia untuk memulai siaran publik ini. Ketersediaan tetap mengikuti negara dan pengaturan penyiar.</p>
      </section>
      <section className="live-grid">
        {visible.map((c) => (
          <article className="live-card" key={c.name}>
            <div className="live-card-top"><span className="live-dot"/> LIVE PUBLIK <span className="live-country">{c.country}</span></div>
            <div className="live-card-icon"><Radio size={25}/></div>
            <h2>{c.name}</h2>
            <p className="live-meta">{c.category} · {c.language}</p>
            <p className="live-note">{c.note}</p>
            <button className="live-watch" onClick={() => setSelected(c)}>▶ Tonton sekarang</button>
          </article>
        ))}
      </section>
      {visible.length === 0 && <p className="live-empty">Channel tidak ditemukan.</p>}
      <footer className="live-footer"><ShieldCheck size={15}/> SMART TV HUB menampilkan pemutar resmi dari penyiar melalui YouTube. Jika penyiar menonaktifkan embedding atau siaran dibatasi wilayah, gunakan tautan resmi yang tersedia di pemutar.</footer>

      {selected && (
        <div className="live-player-overlay" role="dialog" aria-modal="true" aria-label={selected.name}>
          <div className="live-player-top">
            <button onClick={() => setSelected(null)} aria-label="Kembali ke daftar"><X size={22}/> <span>Kembali</span></button>
            <strong>{selected.name}</strong>
            <a href={selected.officialUrl} target="_blank" rel="noopener noreferrer" aria-label="Buka siaran resmi"><ExternalLink size={19}/></a>
          </div>
          <div className="live-player-frame">
            <iframe
              key={selected.channelId}
              src={`https://www.youtube-nocookie.com/embed/live_stream?channel=${selected.channelId}&autoplay=1&playsinline=1&rel=0`}
              title={selected.name}
              allow="autoplay; encrypted-media; picture-in-picture; web-share"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
          <p className="live-player-help">Gunakan tombol layar penuh pada pemutar untuk memenuhi layar. Jika video tidak tersedia, buka siaran resmi melalui ikon di atas.</p>
        </div>
      )}
    </main>
  );
}
