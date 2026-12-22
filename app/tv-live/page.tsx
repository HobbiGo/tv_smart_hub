"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Radio, Search, ShieldCheck, X } from "lucide-react";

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
    category: "Berita China & Dunia",
    channelId: "UCgrNz-aDmcr2uuto8_DL2jg",
    officialUrl: "https://www.youtube.com/@cgtn/live",
    note: "Kanal internasional resmi China Media Group. Siaran langsung publik terdeteksi di kanal resmi."
  },
  {
    name: "TVBS News Live",
    country: "Taiwan",
    language: "Mandarin",
    category: "Berita 24 Jam",
    channelId: "UC5nwNW4KdC0SzrhF9BXEYOQ",
    officialUrl: "https://www.youtube.com/@TVBSNEWS01/live",
    note: "Siaran berita 24 jam dari kanal resmi TVBS Taiwan."
  },
  {
    name: "PTS 公視 Live",
    country: "Taiwan",
    language: "Mandarin",
    category: "Televisi Publik",
    channelId: "UCXgIO9jJVsX5_2ideISkfvA",
    officialUrl: "https://www.youtube.com/channel/UCXgIO9jJVsX5_2ideISkfvA/live",
    note: "Kanal live resmi Public Television Service Taiwan. Jadwal live dapat berubah."
  },
  {
    name: "CNA Live 24/7",
    country: "Singapore",
    language: "English",
    category: "Berita Asia",
    channelId: "UC83jt4dlz1Gjl58fzQrrKZg",
    officialUrl: "https://www.youtube.com/@channelnewsasia/live",
    note: "Siaran berita 24 jam dari kanal resmi Mediacorp CNA."
  },
  {
    name: "NHK WORLD-JAPAN Live",
    country: "Japan",
    language: "English",
    category: "Televisi Publik Internasional",
    channelId: "UCSPEjw8F2nQDtmUKPFNF7_A",
    officialUrl: "https://www.youtube.com/@NHKWORLDJAPAN/live",
    note: "Berita langsung dan program internasional dari penyiar publik Jepang."
  },
  {
    name: "DW News Live",
    country: "Germany",
    language: "English",
    category: "Berita Internasional",
    channelId: "UCknLrEdhRCp1aegoMqRaCZg",
    officialUrl: "https://www.youtube.com/@dwnews/live",
    note: "Siaran berita langsung dari penyiar internasional Jerman."
  },
  {
    name: "Al Jazeera English Live",
    country: "Qatar",
    language: "English",
    category: "Berita Internasional",
    channelId: "UCNye-wNBqNL5ZzHSJj3l8Bg",
    officialUrl: "https://www.youtube.com/@aljazeeraenglish/live",
    note: "Siaran langsung resmi Al Jazeera English."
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
        <span className="eyebrow">SIARAN PUBLIK RESMI · TANPA AKUN</span>
        <h1>World <em>Live TV</em></h1>
        <p>Channel yang ditampilkan di sini dipilih karena memiliki siaran langsung publik pada kanal resmi. Klik satu channel untuk menonton langsung di pemutar SMART TV HUB, tanpa membuat akun SMART TV HUB atau berlangganan.</p>
        <label className="live-search"><Search size={17}/><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Cari channel atau negara..." /></label>
        <p className="live-free-note"><ShieldCheck size={15}/> Pemutaran memakai player resmi YouTube. Iklan dan pembatasan negara tetap mengikuti kebijakan penyiar dan YouTube.</p>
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
      <footer className="live-footer"><ShieldCheck size={15}/> Kami hanya menampilkan stream publik dari kanal resmi. CCTV-1 sampai CCTV-17, stasiun lokal, dan channel lain akan ditambahkan setelah player langsungnya dapat diverifikasi tanpa login dan tanpa paket premium.</footer>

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
          <p className="live-player-help">Tekan ikon fullscreen pada video untuk memenuhi layar. Jika penyiar menonaktifkan embed atau membatasi wilayah, buka siaran resmi melalui ikon di kanan atas.</p>
        </div>
      )}
    </main>
  );
}
