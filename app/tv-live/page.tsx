"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Radio, Search, ShieldCheck } from "lucide-react";

type Channel = { name: string; country: string; region: string; language: string; category: string; url: string; note: string; access?: string };

const chinaCctv = [
  ["CCTV-1 综合", "Umum", "https://tv.cctv.com/live/cctv1/"],
  ["CCTV-2 财经", "Ekonomi", "https://tv.cctv.com/live/cctv2/"],
  ["CCTV-3 综艺", "Hiburan", "https://tv.cctv.com/live/cctv3/"],
  ["CCTV-4 中文国际", "Internasional", "https://tv.cctv.com/live/cctv4/"],
  ["CCTV-5 体育", "Olahraga", "https://tv.cctv.com/live/cctv5/"],
  ["CCTV-5+ 体育赛事", "Olahraga", "https://tv.cctv.com/live/cctv5plus/"],
  ["CCTV-6 电影", "Film", "https://tv.cctv.com/live/cctv6/"],
  ["CCTV-7 国防军事", "Pertahanan", "https://tv.cctv.com/live/cctv7/"],
  ["CCTV-8 电视剧", "Drama", "https://tv.cctv.com/live/cctv8/"],
  ["CCTV-9 纪录", "Dokumenter", "https://tv.cctv.com/live/cctv9/"],
  ["CCTV-10 科教", "Pendidikan", "https://tv.cctv.com/live/cctv10/"],
  ["CCTV-11 戏曲", "Seni tradisional", "https://tv.cctv.com/live/cctv11/"],
  ["CCTV-12 社会与法", "Sosial & hukum", "https://tv.cctv.com/live/cctv12/"],
  ["CCTV-13 新闻", "Berita 24 jam", "https://tv.cctv.com/live/cctv13/"],
  ["CCTV-14 少儿", "Anak", "https://tv.cctv.com/live/cctv14/"],
  ["CCTV-15 音乐", "Musik", "https://tv.cctv.com/live/cctv15/"],
  ["CCTV-16 奥林匹克", "Olimpiade", "https://tv.cctv.com/live/cctv16/"],
  ["CCTV-17 农业农村", "Pertanian", "https://tv.cctv.com/live/cctv17/"]
] as const;

const channels: Channel[] = [
  ...chinaCctv.map(([name, category, url]) => ({
    name, country: "China", region: "Asia", language: "Mandarin",
    category: category === "Berita 24 jam" ? "News" : `TV Nasional · ${category}`,
    url, note: "Direktori kanal resmi CCTV. Ketersediaan siaran langsung dapat berbeda menurut wilayah."
  })),
  { name: "CCTV-4 Asia", country: "China", region: "Asia", language: "Mandarin", category: "TV Nasional · Internasional", url: "https://tv.cctv.com/live/cctv4/", note: "Edisi internasional CCTV-4; ketersediaan dapat dibatasi wilayah." },
  { name: "CGTN English", country: "China", region: "Asia", language: "English", category: "News", url: "https://www.cgtn.com/tv", note: "Kanal berita internasional resmi CGTN." },
  { name: "CGTN Français", country: "China", region: "Asia", language: "French", category: "News", url: "https://francais.cgtn.com/", note: "Portal resmi CGTN bahasa Prancis; live player perlu diperiksa." },
  { name: "CGTN Español", country: "China", region: "Asia", language: "Spanish", category: "News", url: "https://espanol.cgtn.com/", note: "Portal resmi CGTN bahasa Spanyol; live player perlu diperiksa." },
  { name: "CGTN العربية", country: "China", region: "Asia", language: "Arabic", category: "News", url: "https://arabic.cgtn.com/", note: "Portal resmi CGTN bahasa Arab; live player perlu diperiksa." },
  { name: "CGTN Русский", country: "China", region: "Asia", language: "Russian", category: "News", url: "https://russian.cgtn.com/", note: "Portal resmi CGTN bahasa Rusia; live player perlu diperiksa." },
  { name: "TaiwanPlus", country: "Taiwan", region: "Asia", language: "English", category: "News & Culture", url: "https://www.taiwanplus.com/", note: "Penyiar publik internasional Taiwan; menyediakan live stream dan program gratis. Ketersediaan program mengikuti hak siar." },
  { name: "PTS 公視", country: "Taiwan", region: "Asia", language: "Mandarin", category: "Public TV", url: "https://www.pts.org.tw/", note: "Public Television Service Taiwan; portal resmi dengan akses siaran live dan program pilihan." },
  { name: "PTS Taigi Channel", country: "Taiwan", region: "Asia", language: "Taiwanese Hokkien", category: "Public TV · Culture", url: "https://www.pts.org.tw/", note: "Kanal publik berbahasa Taigi; periksa halaman siaran resmi untuk ketersediaan live." },
  { name: "FTV 民視", country: "Taiwan", region: "Asia", language: "Mandarin / Taiwanese", category: "Free-to-air TV", url: "https://www.ftv.com.tw/", note: "Portal resmi Formosa Television; ketersediaan live dan program online dapat berbeda menurut wilayah." },
  { name: "TTV 台視", country: "Taiwan", region: "Asia", language: "Mandarin", category: "Free-to-air TV", url: "https://www.ttv.com.tw/", note: "Portal resmi Taiwan Television; cek layanan live resmi dan batasan wilayah." },
  { name: "CTV 中視", country: "Taiwan", region: "Asia", language: "Mandarin", category: "Free-to-air TV", url: "https://www.ctv.com.tw/", note: "Portal resmi China Television; ketersediaan siaran online mengikuti ketentuan penyiar." },
  { name: "CTS 華視", country: "Taiwan", region: "Asia", language: "Mandarin", category: "Free-to-air TV", url: "https://www.cts.com.tw/", note: "Portal resmi Chinese Television System; periksa layanan live resmi dan hak siar." },
  { name: "TVRI Nasional", country: "Indonesia", region: "Asia", language: "Indonesia", category: "TV Nasional", url: "https://tvri.go.id/", note: "Portal resmi LPP TVRI; cek ketersediaan siaran live." },
  { name: "TVRI World", country: "Indonesia", region: "Asia", language: "English / Indonesia", category: "Public TV", url: "https://klik.tvri.go.id/detailchannel/TVRI_CH_02", note: "Halaman siaran resmi TVRI." },
  { name: "mewatch · Live TV & Drama", country: "Singapore", region: "Asia", language: "English / Mandarin / Malay / Tamil", category: "Live Drama & Movie · On Demand", url: "https://www.mewatch.sg/", note: "Platform resmi Mediacorp: Channel 5, Channel 8, Channel U, Suria, Vasantham, CNA, drama dan film on-demand. Konten gratis dan premium bercampur; katalog mengikuti wilayah.", access: "Gratis + premium" },
  { name: "Channel 8 Singapore", country: "Singapore", region: "Asia", language: "Mandarin", category: "Live Drama", url: "https://www.mewatch.sg/", note: "Siaran Channel 8 melalui platform resmi mewatch; drama tersedia live dan on-demand sesuai jadwal dan hak siar.", access: "Live gratis* · sebagian VOD premium" },
  { name: "iQIYI International", country: "China", region: "Asia", language: "Mandarin / multilingual subtitles", category: "Drama & Movie · On Demand", url: "https://www.iq.com/", note: "Platform resmi untuk drama China, film, variety, dan serial Asia. Sebagian judul gratis, sebagian memerlukan VIP; subtitle bergantung judul.", access: "Gratis + VIP" },
  { name: "WeTV", country: "China", region: "Asia", language: "Mandarin / multilingual subtitles", category: "Drama & Movie · On Demand", url: "https://wetv.vip/", note: "Platform resmi Tencent Video untuk drama China dan konten Asia; sebagian judul gratis dan sebagian VIP. Ketersediaan subtitle mengikuti judul.", access: "Gratis + VIP" },
  { name: "YOUKU International", country: "China", region: "Asia", language: "Mandarin / multilingual subtitles", category: "Drama & Movie · On Demand", url: "https://www.youku.tv/", note: "Platform resmi YOUKU untuk serial dan film China; katalog, subtitle, dan akses berbeda menurut wilayah.", access: "Gratis + premium · wilayah tertentu" },
  { name: "CCTV-6 电影 · Movie Channel", country: "China", region: "Asia", language: "Mandarin", category: "Live Movie", url: "https://tv.cctv.com/live/cctv6/", note: "Kanal film CCTV. Siaran live resmi; sebagian program dapat dibatasi hak siar atau wilayah.", access: "Live · batas wilayah" },
  { name: "CCTV-8 电视剧 · Drama Channel", country: "China", region: "Asia", language: "Mandarin", category: "Live Drama", url: "https://tv.cctv.com/live/cctv8/", note: "Kanal drama CCTV. Jadwal serial berubah mengikuti program penyiar; ketersediaan live dapat dibatasi wilayah.", access: "Live · batas wilayah" },
  { name: "myTV SUPER", country: "Hong Kong", region: "Asia", language: "Cantonese / Mandarin", category: "Live Drama & Movie · On Demand", url: "https://www.mytvsuper.com/", note: "Platform resmi TVB dengan kanal live, drama TVB, film, serial Asia, dan tayangan ulang. Layanan resmi menyatakan wilayah layanan Hong Kong atau Makau sesuai paket.", access: "Terbatas Hong Kong / Makau" },
  { name: "TVB Official", country: "Hong Kong", region: "Asia", language: "Cantonese / Mandarin", category: "Drama & Movie · Official", url: "https://www.tvb.com/", note: "Portal resmi TVB untuk program dan informasi tayangan. Akses video penuh bergantung platform, wilayah, dan hak siar.", access: "Bervariasi · cek wilayah" },
  { name: "RTHK TV 31", country: "Hong Kong", region: "Asia", language: "Cantonese / Chinese", category: "Live Public TV & Culture", url: "https://www.rthk.hk/tv", note: "Televisi publik RTHK dengan program budaya, berita, dokumenter dan siaran sesuai jadwal.", access: "Gratis · ketersediaan wilayah" },
  { name: "CNA", country: "Singapore", region: "Asia", language: "English", category: "News", url: "https://www.channelnewsasia.com/watch", note: "Portal siaran resmi Mediacorp." },
  { name: "Play SRF", country: "Switzerland", region: "Europe", language: "German", category: "Public TV", url: "https://www.srf.ch/play/tv", note: "Portal resmi SRF untuk siaran langsung dan tayangan ulang; sebagian konten dapat dibatasi wilayah." },
  { name: "Play RTS", country: "Switzerland", region: "Europe", language: "French", category: "Public TV", url: "https://www.rts.ch/play/tv", note: "Portal resmi RTS untuk siaran langsung dan tayangan ulang." },
  { name: "Play RSI", country: "Switzerland", region: "Europe", language: "Italian", category: "Public TV", url: "https://www.rsi.ch/play/tv", note: "Portal resmi RSI untuk siaran langsung dan tayangan ulang." },
  { name: "Play RTR", country: "Switzerland", region: "Europe", language: "Romansh", category: "Public TV", url: "https://www.rtr.ch/play/tv", note: "Portal resmi RTR; pilihan live dan program mengikuti jadwal penyiar." },
  { name: "Play Suisse", country: "Switzerland", region: "Europe", language: "German / French / Italian", category: "Film & Series", url: "https://www.playsuisse.ch/", note: "Platform gratis SRG untuk film, serial, dan dokumenter Swiss; bukan kanal live 24 jam." },
  { name: "TVNZ+", country: "New Zealand", region: "Oceania", language: "English", category: "Live TV & On Demand", url: "https://www.tvnz.co.nz/", note: "Layanan resmi TVNZ dengan menu Channels, termasuk TVNZ 1, TVNZ 2, DUKE dan kanal FAST; ketersediaan dapat dibatasi wilayah." },
  { name: "Māori+", country: "New Zealand", region: "Asia", language: "Māori / English", category: "Public TV & Culture", url: "https://www.maoriplus.co.nz/", note: "Platform resmi Māori Television untuk siaran dan program sesuai ketersediaan." },
  { name: "ThreeNow", country: "New Zealand", region: "Asia", language: "English", category: "TV & On Demand", url: "https://www.threenow.co.nz/", note: "Platform resmi Three; pilihan live dan on-demand mengikuti wilayah dan hak siar." },
  { name: "RTMKlik TV1", country: "Malaysia", region: "Asia", language: "Malay", category: "Public TV", url: "https://rtmklik.rtm.gov.my/", note: "Platform resmi RTM; pilih TV1 pada menu Live TV." },
  { name: "RTMKlik TV2", country: "Malaysia", region: "Asia", language: "Malay / English / Mandarin / Tamil", category: "Public TV", url: "https://rtmklik.rtm.gov.my/", note: "Platform resmi RTM; pilih TV2 pada menu Live TV." },
  { name: "RTMKlik TV Okey", country: "Malaysia", region: "Asia", language: "Malay / local languages", category: "Public TV", url: "https://rtmklik.rtm.gov.my/", note: "Platform resmi RTM; pilih TV Okey pada menu Live TV." },
  { name: "Berita RTM", country: "Malaysia", region: "Asia", language: "Malay", category: "News", url: "https://rtmklik.rtm.gov.my/", note: "Kanal berita resmi RTM melalui menu Live TV." },
  { name: "TV Sukan RTM", country: "Malaysia", region: "Asia", language: "Malay", category: "Sports", url: "https://rtmklik.rtm.gov.my/", note: "Kanal olahraga RTM; jadwal dan hak siar menentukan acara yang tersedia." },
  { name: "Tonton TV3", country: "Malaysia", region: "Asia", language: "Malay", category: "Free-to-air TV", url: "https://www.tonton.com.my/", note: "Platform resmi Media Prima; siaran dan program tertentu gratis, sebagian konten memerlukan langganan." },
  { name: "Tonton TV9", country: "Malaysia", region: "Asia", language: "Malay", category: "Free-to-air TV", url: "https://www.tonton.com.my/", note: "Platform resmi Media Prima; ketersediaan live mengikuti hak siar." },
  { name: "Arirang TV", country: "South Korea", region: "Asia", language: "English / Korean", category: "International Public TV", url: "https://www.arirang.com/", note: "Penyiar internasional Korea; situs resmi menyediakan jadwal dan akses live." },
  { name: "KBS", country: "South Korea", region: "Asia", language: "Korean", category: "Public TV", url: "https://onair.kbs.co.kr/", note: "Portal On-Air resmi KBS; akses kanal dapat bergantung pada wilayah dan akun." },
  { name: "MBC", country: "South Korea", region: "Asia", language: "Korean", category: "National TV", url: "https://onair.imbc.com/", note: "Portal On-Air resmi MBC; sebagian siaran dapat memerlukan login atau dibatasi wilayah." },
  { name: "SBS", country: "South Korea", region: "Asia", language: "Korean", category: "National TV", url: "https://www.sbs.co.kr/", note: "Portal resmi SBS untuk program dan layanan live sesuai ketersediaan." },
  { name: "NHK WORLD-JAPAN", country: "Japan", region: "Asia", language: "English", category: "Public TV", url: "https://www3.nhk.or.jp/nhkworld/en/live/", note: "Live TV resmi NHK WORLD-JAPAN untuk penonton internasional." },
  { name: "NHK Plus", country: "Japan", region: "Asia", language: "Japanese", category: "Public TV", url: "https://plus.nhk.jp/", note: "Layanan resmi NHK untuk siaran dan catch-up domestik; akses dapat memerlukan akun dan dibatasi wilayah." },
  { name: "日テレ NEWS NNN", country: "Japan", region: "Asia", language: "Japanese", category: "News", url: "https://news.ntv.co.jp/", note: "Portal berita resmi Nippon TV; konten live tersedia sesuai jadwal dan halaman resmi." },
  { name: "ABC News Live", country: "United States", region: "Americas", language: "English", category: "News", url: "https://abcnews.com/Live", note: "Halaman live resmi ABC News." },
  { name: "Sky News", country: "United Kingdom", region: "Europe", language: "English", category: "News", url: "https://www.youtube.com/@SkyNews/live", note: "Siaran resmi Sky News." },
  { name: "DW News", country: "Germany", region: "Europe", language: "English", category: "News", url: "https://www.youtube.com/@dwnews/live", note: "Siaran resmi DW News." },
  { name: "France 24 English", country: "France", region: "Europe", language: "English", category: "News", url: "https://www.youtube.com/@FRANCE24/live", note: "Siaran resmi France 24." },
  { name: "Al Jazeera English", country: "Qatar", region: "Asia", language: "English", category: "News", url: "https://www.aljazeera.com/video/live/", note: "Siaran live resmi Al Jazeera." }
];

export default function LiveTVPage() {
  const [query, setQuery] = useState("");
  const [region, setRegion] = useState("All");
  const regions = ["All", "Asia", "Oceania", "Americas", "Europe"];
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
        <span className="eyebrow">TV NASIONAL & BERITA INTERNASIONAL</span>
        <h1>World <em>Live TV</em></h1>
        <p>Jelajahi TV live, drama, dan film dari berbagai negara. Pilih kategori Live untuk siaran langsung atau On Demand untuk film dan serial. Tombol membuka layanan resmi penyiar; belum semua konten dapat diputar langsung di dalam aplikasi.</p>
        <label className="live-search"><Search size={17}/><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Cari channel, negara, atau bahasa..." /></label>
        <div className="live-filters">{regions.map((r) => <button key={r} className={region === r ? "selected" : ""} onClick={() => setRegion(r)}>{r === "All" ? "Semua wilayah" : r}</button>)}</div>
      </section>
      <section className="live-grid">
        {visible.map((c) => (
          <article className="live-card" key={c.name}>
            <div className="live-card-top"><span className="live-dot"/> SUMBER RESMI <span className="live-country">{c.country}</span></div>
            <div className="live-card-icon"><Radio size={25}/></div>
            <h2>{c.name}</h2>
            <p className="live-meta">{c.category} · {c.language}</p>{c.access && <span className="live-access">{c.access}</span>}
            <p className="live-note">{c.note}</p>
            <a className="live-watch" href={c.url} target="_blank" rel="noopener noreferrer">Buka siaran resmi <ExternalLink size={15}/></a>
          </article>
        ))}
      </section>
      {visible.length === 0 && <p className="live-empty">Channel tidak ditemukan.</p>}
      <footer className="live-footer"><ShieldCheck size={15}/> SMART TV HUB hanya mencantumkan portal resmi penyiar. Hak siar, geoblocking, dan ketersediaan live player mengikuti ketentuan masing-masing penyiar.</footer>
    </main>
  );
}
