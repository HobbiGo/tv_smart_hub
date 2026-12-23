"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Radio, Search, ShieldCheck, X } from "lucide-react";

type Channel = {
  name: string;
  country: string;
  language: string;
  category: string;
  channelId?: string;
  playerUrl?: string;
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
    name: "CCTV-1 综合",
    country: "China",
    language: "Mandarin",
    category: "Umum & hiburan",
    playerUrl: "https://tv.cctv.com/live/cctv1/index.shtml",
    officialUrl: "https://tv.cctv.com/live/cctv1/index.shtml",
    note: "Player siaran resmi CCTV. Ketersediaan dapat mengikuti wilayah dan kebijakan pemutaran CCTV."
  },
  {
    name: "CCTV-2 财经",
    country: "China",
    language: "Mandarin",
    category: "Bisnis & ekonomi",
    playerUrl: "https://tv.cctv.com/live/cctv2/index.shtml",
    officialUrl: "https://tv.cctv.com/live/cctv2/index.shtml",
    note: "Player siaran resmi CCTV. Ketersediaan dapat mengikuti wilayah dan kebijakan pemutaran CCTV."
  },
  {
    name: "CCTV-3 综艺",
    country: "China",
    language: "Mandarin",
    category: "Variety & hiburan",
    playerUrl: "https://tv.cctv.com/live/cctv3/index.shtml",
    officialUrl: "https://tv.cctv.com/live/cctv3/index.shtml",
    note: "Player siaran resmi CCTV. Ketersediaan dapat mengikuti wilayah dan kebijakan pemutaran CCTV."
  },
  {
    name: "CCTV-4 中文国际（亚洲）",
    country: "China",
    language: "Mandarin",
    category: "Berita & program Mandarin internasional",
    playerUrl: "https://tv.cctv.com/live/cctv4/index.shtml",
    officialUrl: "https://tv.cctv.com/live/cctv4/index.shtml",
    note: "Player siaran resmi CCTV. Ketersediaan dapat mengikuti wilayah dan kebijakan pemutaran CCTV."
  },
  {
    name: "CCTV-5 体育",
    country: "China",
    language: "Mandarin",
    category: "Olahraga",
    playerUrl: "https://tv.cctv.com/live/cctv5/index.shtml",
    officialUrl: "https://tv.cctv.com/live/cctv5/index.shtml",
    note: "Player siaran resmi CCTV. Ketersediaan dapat mengikuti wilayah dan kebijakan pemutaran CCTV."
  },
  {
    name: "CCTV-5+ 体育赛事",
    country: "China",
    language: "Mandarin",
    category: "Pertandingan olahraga",
    playerUrl: "https://tv.cctv.com/live/cctv5plus/index.shtml",
    officialUrl: "https://tv.cctv.com/live/cctv5plus/index.shtml",
    note: "Player siaran resmi CCTV. Ketersediaan dapat mengikuti wilayah dan kebijakan pemutaran CCTV."
  },
  {
    name: "CCTV-6 电影",
    country: "China",
    language: "Mandarin",
    category: "Film",
    playerUrl: "https://tv.cctv.com/live/cctv6/index.shtml",
    officialUrl: "https://tv.cctv.com/live/cctv6/index.shtml",
    note: "Player siaran resmi CCTV. Ketersediaan dapat mengikuti wilayah dan kebijakan pemutaran CCTV."
  },
  {
    name: "CCTV-7 国防军事",
    country: "China",
    language: "Mandarin",
    category: "Dokumenter & pertahanan",
    playerUrl: "https://tv.cctv.com/live/cctv7/index.shtml",
    officialUrl: "https://tv.cctv.com/live/cctv7/index.shtml",
    note: "Player siaran resmi CCTV. Ketersediaan dapat mengikuti wilayah dan kebijakan pemutaran CCTV."
  },
  {
    name: "CCTV-8 电视剧",
    country: "China",
    language: "Mandarin",
    category: "Serial drama",
    playerUrl: "https://tv.cctv.com/live/cctv8/index.shtml",
    officialUrl: "https://tv.cctv.com/live/cctv8/index.shtml",
    note: "Player siaran resmi CCTV. Ketersediaan dapat mengikuti wilayah dan kebijakan pemutaran CCTV."
  },
  {
    name: "CCTV-9 纪录",
    country: "China",
    language: "Mandarin",
    category: "Dokumenter",
    playerUrl: "https://tv.cctv.com/live/cctv9/index.shtml",
    officialUrl: "https://tv.cctv.com/live/cctv9/index.shtml",
    note: "Player siaran resmi CCTV. Ketersediaan dapat mengikuti wilayah dan kebijakan pemutaran CCTV."
  },
  {
    name: "CCTV-10 科教",
    country: "China",
    language: "Mandarin",
    category: "Sains & edukasi",
    playerUrl: "https://tv.cctv.com/live/cctv10/index.shtml",
    officialUrl: "https://tv.cctv.com/live/cctv10/index.shtml",
    note: "Player siaran resmi CCTV. Ketersediaan dapat mengikuti wilayah dan kebijakan pemutaran CCTV."
  },
  {
    name: "CCTV-11 戏曲",
    country: "China",
    language: "Mandarin",
    category: "Opera & seni tradisional",
    playerUrl: "https://tv.cctv.com/live/cctv11/index.shtml",
    officialUrl: "https://tv.cctv.com/live/cctv11/index.shtml",
    note: "Player siaran resmi CCTV. Ketersediaan dapat mengikuti wilayah dan kebijakan pemutaran CCTV."
  },
  {
    name: "CCTV-12 社会与法",
    country: "China",
    language: "Mandarin",
    category: "Sosial & hukum",
    playerUrl: "https://tv.cctv.com/live/cctv12/index.shtml",
    officialUrl: "https://tv.cctv.com/live/cctv12/index.shtml",
    note: "Player siaran resmi CCTV. Ketersediaan dapat mengikuti wilayah dan kebijakan pemutaran CCTV."
  },
  {
    name: "CCTV-13 新闻",
    country: "China",
    language: "Mandarin",
    category: "Berita 24 jam",
    playerUrl: "https://tv.cctv.com/live/cctv13/index.shtml",
    officialUrl: "https://tv.cctv.com/live/cctv13/index.shtml",
    note: "Player siaran resmi CCTV. Ketersediaan dapat mengikuti wilayah dan kebijakan pemutaran CCTV."
  },
  {
    name: "CCTV-14 少儿",
    country: "China",
    language: "Mandarin",
    category: "Program anak",
    playerUrl: "https://tv.cctv.com/live/cctv14/index.shtml",
    officialUrl: "https://tv.cctv.com/live/cctv14/index.shtml",
    note: "Player siaran resmi CCTV. Ketersediaan dapat mengikuti wilayah dan kebijakan pemutaran CCTV."
  },
  {
    name: "CCTV-15 音乐",
    country: "China",
    language: "Mandarin",
    category: "Musik",
    playerUrl: "https://tv.cctv.com/live/cctv15/index.shtml",
    officialUrl: "https://tv.cctv.com/live/cctv15/index.shtml",
    note: "Player siaran resmi CCTV. Ketersediaan dapat mengikuti wilayah dan kebijakan pemutaran CCTV."
  },
  {
    name: "CCTV-16 奥林匹克",
    country: "China",
    language: "Mandarin",
    category: "Olimpiade & olahraga",
    playerUrl: "https://tv.cctv.com/live/cctv16/index.shtml",
    officialUrl: "https://tv.cctv.com/live/cctv16/index.shtml",
    note: "Player siaran resmi CCTV. Ketersediaan dapat mengikuti wilayah dan kebijakan pemutaran CCTV."
  },
  {
    name: "CCTV-17 农业农村",
    country: "China",
    language: "Mandarin",
    category: "Pertanian & pedesaan",
    playerUrl: "https://tv.cctv.com/live/cctv17/index.shtml",
    officialUrl: "https://tv.cctv.com/live/cctv17/index.shtml",
    note: "Player siaran resmi CCTV. Ketersediaan dapat mengikuti wilayah dan kebijakan pemutaran CCTV."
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
  ,
  {
    name: "RTHK 香港電台",
    country: "Hong Kong",
    language: "Cantonese / Chinese",
    category: "Berita & televisi publik",
    officialUrl: "https://www.youtube.com/@RTHK/live",
    note: "Kanal resmi penyiar publik Hong Kong. Jika siaran langsung tidak tersedia di YouTube, buka kanal resmi RTHK."
  },
  {
    name: "ABC News Australia Live",
    country: "Australia",
    language: "English",
    category: "Berita 24 jam",
    officialUrl: "https://www.youtube.com/@abcnewsaustralia/live",
    note: "Kanal resmi ABC Australia. Jadwal dan ketersediaan live mengikuti penyiar."
  },
  {
    name: "BERNAMA TV Live",
    country: "Malaysia",
    language: "Malay / English",
    category: "Berita nasional",
    officialUrl: "https://www.youtube.com/@bernamatv/live",
    note: "Siaran berita dari kantor berita nasional Malaysia melalui kanal resmi BERNAMA TV."
  },
  {
    name: "Arirang TV Live",
    country: "South Korea",
    language: "English / Korean",
    category: "Berita & budaya Korea",
    officialUrl: "https://www.youtube.com/@ArirangCoKr/live",
    note: "Penyiar internasional resmi Korea Selatan. Ketersediaan live dapat mengikuti jadwal kanal."
  },
  {
    name: "FRANCE 24 English Live",
    country: "France",
    language: "English",
    category: "Berita internasional",
    officialUrl: "https://www.youtube.com/@FRANCE24English/live",
    note: "Kanal berita internasional resmi France 24. Jadwal siaran langsung mengikuti kanal."
  },
  {
    name: "Sky News Live",
    country: "United Kingdom",
    language: "English",
    category: "Berita 24 jam",
    officialUrl: "https://www.youtube.com/@SkyNews/live",
    note: "Kanal berita resmi Sky News. Jika live tidak dapat diputar di aplikasi, buka siaran melalui kanal resmi."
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
      <footer className="live-footer"><ShieldCheck size={15}/> Kami menautkan siaran dari kanal resmi. CCTV-1 sampai CCTV-17 kini tersedia; beberapa player CCTV dapat membatasi wilayah atau menolak pemutaran di dalam aplikasi. Jika layar player kosong, gunakan ikon tautan resmi di kanan atas.</footer>

      {selected && (
        <div className="live-player-overlay" role="dialog" aria-modal="true" aria-label={selected.name}>
          <div className="live-player-top">
            <button onClick={() => setSelected(null)} aria-label="Kembali ke daftar"><X size={22}/> <span>Kembali</span></button>
            <strong>{selected.name}</strong>
            <a href={selected.officialUrl} target="_blank" rel="noopener noreferrer" aria-label="Buka siaran resmi"><ExternalLink size={19}/></a>
          </div>
          {selected.playerUrl || selected.channelId ? (
            <div className="live-player-frame">
              <iframe
                key={selected.channelId ?? selected.name}
                src={selected.playerUrl ?? `https://www.youtube-nocookie.com/embed/live_stream?channel=${selected.channelId}&autoplay=1&playsinline=1&rel=0`}
                title={selected.name}
                allow="autoplay; encrypted-media; picture-in-picture; web-share"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
          ) : (
            <div className="live-player-frame live-player-fallback">
              <div>
                <Radio size={34}/>
                <h2>Siarkan melalui player resmi</h2>
                <p>Channel ini terdaftar dari sumber resmi, tetapi belum menyediakan alamat embed yang stabil. Buka kanal penyiar untuk menonton live yang sedang tersedia.</p>
                <a href={selected.officialUrl} target="_blank" rel="noopener noreferrer">Buka siaran resmi <ExternalLink size={16}/></a>
              </div>
            </div>
          )}
          <p className="live-player-help">Untuk channel yang mendukung embed, tekan ikon fullscreen pada video. Channel yang membatasi embed atau wilayah akan diarahkan ke player resmi penyiar.</p>
        </div>
      )}
    </main>
  );
}
