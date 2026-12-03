import { useEffect, useState } from "react";
import {
  Search, ShieldCheck, Zap, QrCode, RotateCcw, Headphones, FileCheck2, Ticket,
  TrendingUp, Wallet, ScanLine, Users, Menu, X, ChevronDown, Star, Download,
} from "lucide-react";
import logo from "./logo.png";

/* ---------- data ---------- */
const rp = (n) => "Rp " + Math.round(n).toLocaleString("id-ID");
const APP_DOWNLOAD_URL = "https://github.com/Yohnzz/LiveTix-FE/releases/download/v2.2.2/app-armeabi-v7a-release.apk";
const PARTNER_WHATSAPP_URL = "https://wa.me/6282335640458";
const INSTAGRAM_URL = "https://www.instagram.com/live.tixx";

const COPY = {
  penonton: {
    h1: "Cari konser, bayar, lalu masuk gerbang. Semuanya dari ponselmu.",
    p: "Dari festival besar sampai gig kecil di kotamu. Pilih kursi, bayar lewat QRIS atau e-wallet, dan e-tiketmu langsung masuk akun.",
    cta: "Cari konser",
    feats: [
      [Search, "Cari dan saring konser", "Saring berdasarkan kota, tanggal, genre, dan rentang harga. Hasilnya berubah saat kamu mengetik."],
      [ShieldCheck, "Hanya tiket resmi", "Setiap konser dan produsernya diverifikasi dulu, jadi tidak ada tiket palsu yang lolos."],
      [Zap, "Bayar tanpa ribet", "QRIS, e-wallet, atau virtual account lewat Midtrans. Pilih e-wallet dan aplikasinya langsung terbuka."],
      [QrCode, "E-tiket QR di ponsel", "Kode QR dibuat sistem khusus untuk tiketmu. Tunjukkan di gerbang, selesai."],
      [RotateCcw, "Refund kalau konser batal", "Dana kembali ke e-wallet atau rekening pilihanmu bila produser membatalkan konser."],
      [Headphones, "Bantuan saat dibutuhkan", "Tiket tidak muncul atau salah nama? Tim kami membalas langsung dari aplikasi."],
    ],
    steps: [
      ["Temukan konser", "Telusuri daftar atau cari nama artis."],
      ["Pilih tiket dan bayar", "Tentukan kategori dan jumlah, lalu bayar."],
      ["Pindai di gerbang", "Buka e-tiket dan petugas memindainya."],
    ],
  },
  produser: {
    h1: "Jual tiket konsermu tanpa rekap manual.",
    p: "Daftarkan konser, atur kategori dan kuota, lalu lihat penjualan masuk langsung. Dana bisa ditarik begitu konsermu dimulai.",
    cta: "Daftar sebagai produser",
    feats: [
      [FileCheck2, "Verifikasi sekali, aman seterusnya", "Isi NIK dan nama lengkap saat mendaftar. Setelah disetujui, konsermu bisa tayang."],
      [Ticket, "Kategori dan harga bertahap", "Buat kategori VIP, Festival, atau Tribun lengkap dengan kuota dan harga early bird."],
      [TrendingUp, "Penjualan real-time", "Lihat tiket terjual, pendapatan, dan kecepatan penjualan tanpa menyegarkan halaman."],
      [Wallet, "Tarik dana setelah konser mulai", "Penarikan terbuka sesuai tanggal dan jam konser yang kamu atur. Pajak hiburan mengikuti daerahmu."],
      [ScanLine, "Pemindai untuk petugas gerbang", "Petugasmu memindai QR dari ponsel biasa. Tiket yang sudah dipakai langsung ditolak."],
      [Users, "Laporan untuk tim dan sponsor", "Unduh data penjualan per kategori dan per hari kapan saja."],
    ],
    steps: [
      ["Daftarkan konser", "Isi detail, venue, dan poster."],
      ["Atur tiket dan harga", "Tentukan kategori, kuota, dan jadwal jual."],
      ["Pantau lalu tarik dana", "Ikuti penjualan, cairkan setelah konser mulai."],
    ],
  },
};

const CONCERTS = [
  { name: "Jakarta Soundwaves 2026", where: "Istora Senayan, Jakarta", date: "Sab, 12 Des 2026", price: 650000, a: "#8B3DFF", b: "#FFB84D", tag: "Sisa 1.880 tiket" },
  { name: "Anjani Live: Kuantara Beats", where: "Balai Sarbini, Jakarta", date: "Jum, 9 Jan 2027", price: 350000, a: "#1F6FFF", b: "#4FD8FF" },
  { name: "Bandung Nocturne Echoes", where: "Sabuga, Bandung", date: "Min, 24 Jan 2027", price: 275000, a: "#E4476B", b: "#FFD9A0" },
];

const FAQ = [
  ["Apa itu LiveTix dan siapa yang bisa memakainya?", "LiveTix adalah tempat membeli tiket konser dan tempat produser menjual tiketnya. Penonton cukup membuat akun. Produser perlu verifikasi identitas sebelum menayangkan konser."],
  ["Bagaimana cara membayar dan kapan tiket saya terbit?", "Kamu bisa bayar lewat QRIS, e-wallet, atau virtual account. Begitu pembayaran terkonfirmasi, e-tiket QR langsung muncul di menu Tiket Saya."],
  ["Apakah tiket bisa dikembalikan atau di-refund?", "Jika produser membatalkan konser, dana dikembalikan ke e-wallet atau rekening yang kamu pilih. Untuk alasan lain, ketentuan mengikuti kebijakan tiap konser."],
  ["Kapan produser bisa menarik dana penjualan?", "Penarikan dibuka setelah konser dimulai, sesuai tanggal dan jam yang diatur di halaman konser. Ini melindungi pembeli bila konser batal."],
  ["Bagaimana cara tahu tiket yang saya beli asli?", "Setiap QR dibuat sistem untuk satu tiket dan hanya bisa dipindai sekali. Tiket yang sudah dipakai langsung ditolak di gerbang."],
];

const METHODS = { qris: ["QRIS", (p) => p * 0.007], ewallet: ["E-wallet", (p) => p * 0.018], va: ["Virtual account", () => 3000] };

/* ---------- small pieces ---------- */
function Qr() {
  const cells = [];
  for (let i = 0; i < 81; i++) {
    const r = Math.floor(i / 9), c = i % 9;
    const finder = (r < 3 && c < 3) || (r < 3 && c > 5) || (r > 5 && c < 3);
    const hole = (r === 1 && (c === 1 || c === 7)) || (r === 7 && c === 1);
    cells.push(<i key={i} className={(finder && !hole) || (!finder && (i * 7 + r * 3) % 5 < 2) ? "on" : ""} />);
  }
  return <div className="qr">{cells}</div>;
}

function Poster({ c, big }) {
  return (
    <div className={"poster" + (big ? " big" : "")} style={{ "--a": c.a, "--b": c.b }}>
      <span className="p-date">{c.date}</span>
      <strong>{c.name}</strong>
    </div>
  );
}

/* ---------- page ---------- */
export default function LiveTixLanding() {
  const [role, setRole] = useState("penonton");
  const [open, setOpen] = useState(false);
  const [sold, setSold] = useState(14120);
  const [price, setPrice] = useState(350000);
  const [method, setMethod] = useState("qris");
  const t = COPY[role];

  useEffect(() => {
    const id = setInterval(() => setSold((s) => (s >= 16000 ? s : Math.min(16000, s + 1 + Math.floor(Math.random() * 5)))), 2200);
    return () => clearInterval(id);
  }, []);

  const cap = 16000;
  const feeApp = price * 0.02;
  const feePay = METHODS[method][1](price);
  const go = () => setOpen(false);

  return (
    <div className="lt">
      <style>{css}</style>

      <header className="nav">
        <div className="w nav-in">
          <a href="#top" className="brand"><img src={logo} alt="" /> LiveTix</a>
          <nav className={open ? "links open" : "links"}>
            <a href="#fitur" onClick={go}>Fitur</a>
            <a href="#produser" onClick={go}>Produser</a>
            <a href="#konser" onClick={go}>Konser</a>
            <a href="#biaya" onClick={go}>Biaya</a>
            <a href="#faq" onClick={go}>FAQ</a>
            <a href="#" className="btn ghost sm m-only">Masuk</a>
          </nav>
          <div className="nav-cta">
            <a href="#" className="btn ghost sm d-only">Masuk</a>
            <a href="#daftar" className="btn pri sm">Daftar</a>
            <button className="burger" aria-label="Buka menu" aria-expanded={open} onClick={() => setOpen(!open)}>
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      <main id="top">
        {/* hero */}
        <section className="w hero">
          <div>
            <div className="seg" role="group" aria-label="Pilih peran">
              <button aria-pressed={role === "penonton"} onClick={() => setRole("penonton")}>Saya penonton</button>
              <button aria-pressed={role === "produser"} onClick={() => setRole("produser")}>Saya produser</button>
            </div>
            <h1>{t.h1}</h1>
            <p className="lead">{t.p}</p>
            <div className="row">
              <a href={role === "penonton" ? "#konser" : "#daftar"} className="btn pri">{t.cta}</a>
              <a href="#fitur" className="btn ghost">Lihat cara kerjanya</a>
              <a href={APP_DOWNLOAD_URL} className="btn ghost download" download="livetix-app-armeabi-v7a-release.apk">
                <Download size={18} aria-hidden="true" /> Download Aplikasi
              </a>
            </div>
          </div>

          <div className="tk-wrap" aria-hidden="true">
            <div className="tk">
              <div className="tk-main">
                <small>Jakarta Soundwaves 2026</small>
                <h3>Sabtu, 12 Desember</h3>
                <p>Istora Senayan, pintu buka 16.00</p>
                <div className="tk-meta"><span>Zona<b>A</b></span><span>Gerbang<b>2</b></span><span>Kategori<b>Festival</b></span></div>
              </div>
              <div className="tk-cut"><u /><u /></div>
              <div className="tk-stub"><Qr /><span>Pindai di gerbang</span></div>
            </div>
          </div>
        </section>

        <section className="w stats" aria-label="Angka LiveTix">
          {[["4,8/5", "rating pengguna"], ["100 ribu+", "tiket terjual"], ["250+", "konser tayang"], ["20+", "kota di Indonesia"]].map(([v, l]) => (
            <div key={l}><b>{v}</b><span>{l}</span></div>
          ))}
        </section>

        {/* fitur */}
        <section className="sec" id="fitur">
          <div className="w">
            <h2 className="h2">{role === "penonton" ? "Dibuat supaya kamu tidak antre dan tidak was-was" : "Semua yang dibutuhkan penyelenggara, di satu dasbor"}</h2>
            <ul className="fl">
              {t.feats.map(([Icon, h, d]) => (
                <li key={h}>
                  <span className="ic"><Icon size={20} /></span>
                  <div><h3>{h}</h3><p>{d}</p></div>
                </li>
              ))}
            </ul>
            <ol className="steps">
              {t.steps.map(([h, d]) => (<li key={h}><h3>{h}</h3><p>{d}</p></li>))}
            </ol>
          </div>
        </section>

        {/* dasbor produser */}
        <section className="sec alt" id="produser">
          <div className="w split">
            <div>
              <h2 className="h2">Lihat tiketmu laku, saat itu juga</h2>
              <p className="lead">Setiap pembayaran yang masuk langsung tercatat di dasbor. Tidak perlu menunggu rekap akhir hari untuk tahu kategori mana yang hampir habis.</p>
              <a href="#daftar" className="btn pri" onClick={() => setRole("produser")}>Daftar sebagai produser</a>
            </div>
            <div className="panel" role="img" aria-label="Contoh dasbor penjualan">
              <div className="p-top"><b>Soundwaves Festival 2026</b><span className="live">Langsung</span></div>
              <div className="big-num">{rp(sold * 173500)}</div>
              <div className="bar"><i style={{ width: (sold / cap) * 100 + "%" }} /></div>
              <div className="p-sub"><span>{sold.toLocaleString("id-ID")} dari 16.000 tiket</span><span>Sisa {(cap - sold).toLocaleString("id-ID")}</span></div>
              <div className="cats">
                {[["VIP", 92, "1.200 tiket"], ["Festival", 88, "9.800 tiket"], ["Tribun", 71, "3.120 tiket"]].map(([n, p, k]) => (
                  <div key={n}><span>{n}</span><div className="bar sm"><i style={{ width: p + "%" }} /></div><em>{k}</em></div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* konser */}
        <section className="sec" id="konser">
          <div className="w">
            <h2 className="h2">Konser pekan ini</h2>
            <div className="cons">
              {CONCERTS.map((c, i) => (
                <article key={c.name} className={i === 0 ? "first" : ""}>
                  <Poster c={c} big={i === 0} />
                  <div className="c-body">
                    <h3>{c.name}</h3>
                    <p>{c.where}, {c.date}</p>
                    {c.tag && <p className="warn">{c.tag}</p>}
                    <div className="c-foot"><span>mulai <b>{rp(c.price)}</b></span><a href="#" className="btn pri sm">Beli tiket</a></div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* testimoni */}
        <section className="sec alt">
          <div className="w">
            <h2 className="h2">Kata mereka yang sudah memakainya</h2>
            <div className="quotes">
              {[
                ["Dulu rekap penjualan makan satu orang penuh waktu. Sekarang saya buka dasbor sambil ngopi.", "Dimas Prasetya", "Produser, Jakarta"],
                ["Beli tiket jam sepuluh malam, QR-nya sudah ada sebelum saya selesai cuci muka.", "Sarah Andini", "Penonton, Bandung"],
              ].map(([q, n, r]) => (
                <figure key={n}>
                  <div className="stars" aria-label="Bintang 5">{[0, 1, 2, 3, 4].map((s) => <Star key={s} size={15} fill="currentColor" />)}</div>
                  <blockquote>{q}</blockquote>
                  <figcaption><b>{n}</b> - {r}</figcaption>
                </figure>
              ))}
            </div>
            <p className="partners"><span>Dipercaya penyelenggara di</span> Istora Senayan, JIExpo Kemayoran, Sabuga Bandung, Balai Sarbini</p>
          </div>
        </section>

        {/* biaya */}
        <section className="sec" id="biaya">
          <div className="w split">
            <div>
              <h2 className="h2">Biaya yang kelihatan sejak awal</h2>
              <p className="lead">Biaya aplikasi 2% per transaksi, ditambah biaya metode pembayaran. Tidak ada biaya bulanan dan tidak ada biaya tersembunyi.</p>
              <dl className="dl">
                <div><dt>Biaya aplikasi</dt><dd>2% per transaksi</dd></div>
                <div><dt>QRIS</dt><dd>0,7%</dd></div>
                <div><dt>E-wallet</dt><dd>1,8%</dd></div>
                <div><dt>Virtual account</dt><dd>Rp 3.000 per transaksi</dd></div>
              </dl>
            </div>
            <div className="panel calc">
              <h3>Coba hitung satu tiket</h3>
              <label>Harga tiket
                <input type="number" min="0" step="5000" value={price} onChange={(e) => setPrice(Math.max(0, +e.target.value || 0))} />
              </label>
              <label>Metode bayar
                <select value={method} onChange={(e) => setMethod(e.target.value)}>
                  {Object.entries(METHODS).map(([k, [n]]) => <option key={k} value={k}>{n}</option>)}
                </select>
              </label>
              <div className="sum">
                <p><span>Harga tiket</span><b>{rp(price)}</b></p>
                <p><span>Biaya aplikasi 2%</span><b>{rp(feeApp)}</b></p>
                <p><span>Biaya pembayaran</span><b>{rp(feePay)}</b></p>
                <p className="tot"><span>Total yang dibayar</span><b>{rp(price + feeApp + feePay)}</b></p>
              </div>
            </div>
          </div>
        </section>

        {/* faq */}
        <section className="sec alt" id="faq">
          <div className="w narrow">
            <h2 className="h2">Pertanyaan yang sering muncul</h2>
            {FAQ.map(([q, a]) => (
              <details key={q}><summary>{q}<ChevronDown size={18} /></summary><p>{a}</p></details>
            ))}
          </div>
        </section>

        {/* cta */}
        <section className="w sec cta" id="daftar">
          <div className="c1">
            <h2 className="h2">Konser berikutnya sudah menunggu</h2>
            <p>Buat akun gratis dan amankan tiketmu sebelum kehabisan.</p>
            <a href="#" className="btn pri">Buat akun penonton</a>
          </div>
          <div className="c2">
            <h2 className="h2">Punya acara musik?</h2>
            <p>Jadi mitra resmi dan jual tiketmu lewat LiveTix. Tim kami membantu dari verifikasi sampai hari pertunjukan.</p>
            <a href={PARTNER_WHATSAPP_URL} className="btn amb" target="_blank" rel="noopener noreferrer">Hubungi tim mitra</a>
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="w foot-in">
          <div>
            <a href="#top" className="brand"><img src={logo} alt="" /> LiveTix</a>
            <p>Tiket konser resmi untuk penonton, dasbor penjualan untuk produser.</p>
          </div>
          <div><h4>Produk</h4><a href="#konser">Cari konser</a><a href="#produser">Untuk produser</a><a href="#biaya">Biaya</a></div>
          <div><h4>Bantuan</h4><a href="#faq">FAQ</a><a href="#">Kebijakan refund</a><a href="#">Hubungi kami</a></div>
          <div><h4>Perusahaan</h4><a href="#">Tentang kami</a><a href="#">Syarat dan ketentuan</a><a href="#">Kebijakan privasi</a><a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">Instagram</a></div>
        </div>
        <p className="w copy">© 2026 LiveTix Indonesia. Semua hak dilindungi.</p>
      </footer>
    </div>
  );
}

/* ---------- styles ---------- */
const css = `
@import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=Onest:wght@400;500;600&display=swap');
.lt{--ink:#0F1024;--raise:#171937;--line:#2B2E58;--tx:#EEF0FF;--mu:#A0A5CE;--vi:#8B3DFF;--bl:#1F6FFF;--cy:#4FD8FF;--am:#FFB84D;background:var(--ink);color:var(--tx);font:400 16px/1.65 'Onest',system-ui,sans-serif;min-height:100vh;overflow-x:clip}
.lt *{box-sizing:border-box}
.lt a{color:inherit;text-decoration:none}
.lt h1,.lt h2,.lt h3,.lt h4{font-family:'Bricolage Grotesque','Onest',sans-serif;margin:0;letter-spacing:-.02em;line-height:1.1}
.lt p{margin:0}
.lt :focus-visible{outline:2px solid var(--cy);outline-offset:3px;border-radius:6px}
.w{max-width:1120px;margin:0 auto;padding:0 24px}
.narrow{max-width:760px}
.sec{padding:96px 0}
.alt{background:var(--raise)}
.h2{font-size:clamp(28px,4vw,42px);font-weight:700;max-width:20ch;margin-bottom:40px}
.lead{color:var(--mu);font-size:18px;max-width:52ch;margin-bottom:28px}
.row{display:flex;gap:12px;flex-wrap:wrap}

/* buttons */
.btn{display:inline-flex;align-items:center;justify-content:center;padding:13px 22px;border-radius:10px;font-weight:600;border:1px solid transparent;cursor:pointer;transition:transform .15s,background .15s}
.download{gap:8px}
.btn:active{transform:translateY(1px)}
.btn.sm{padding:8px 16px;font-size:14px}
.pri{background:linear-gradient(120deg,var(--vi),var(--bl));color:#fff}
.pri:hover{background:linear-gradient(120deg,#9C58FF,#3C84FF)}
.ghost{border-color:var(--line);color:var(--tx)}
.ghost:hover{background:var(--raise)}
.amb{background:var(--am);color:#1B1305}
.amb:hover{background:#FFC972}

/* nav */
.nav{position:sticky;top:0;z-index:20;background:rgba(15,16,36,.88);backdrop-filter:blur(10px);border-bottom:1px solid var(--line)}
.nav-in{display:flex;align-items:center;justify-content:space-between;height:64px;gap:24px}
.brand{display:flex;align-items:center;gap:10px;font:700 20px 'Bricolage Grotesque',sans-serif}
.brand img{width:34px;height:34px;object-fit:contain}
.links{display:flex;gap:28px;font-size:15px;color:var(--mu)}
.links a:hover{color:var(--tx)}
.nav-cta{display:flex;gap:8px;align-items:center}
.burger,.m-only{display:none}
.burger{background:none;border:1px solid var(--line);color:var(--tx);border-radius:8px;padding:7px;cursor:pointer}

/* hero */
.hero{display:grid;grid-template-columns:1.15fr .85fr;gap:56px;align-items:center;padding-top:72px;padding-bottom:64px}
.hero>div{min-width:0}
.hero h1{font-size:clamp(36px,5.4vw,62px);font-weight:800;margin:28px 0 20px;max-width:15ch}
.seg{display:inline-flex;padding:4px;border:1px solid var(--line);border-radius:12px;background:var(--raise)}
.seg button{font:500 14px 'Onest',sans-serif;color:var(--mu);background:none;border:0;padding:9px 16px;border-radius:9px;cursor:pointer}
.seg button[aria-pressed="true"]{background:var(--ink);color:var(--tx);box-shadow:inset 0 0 0 1px var(--line)}

/* ticket */
.tk-wrap{display:flex;justify-content:center}
.tk{width:100%;max-width:310px;color:#17183A;transform:rotate(3deg)}
.tk-main,.tk-stub{background:#F1EEFF;padding:24px}
.tk-main{border-radius:18px 18px 0 0}
.tk-stub{border-radius:0 0 18px 18px;display:flex;flex-direction:column;align-items:center;gap:10px;font-size:13px;color:#4B4D7A}
.tk-main small{font-weight:600;color:#6B3DD8}
.tk-main h3{font-size:28px;margin:6px 0 4px}
.tk-main p{font-size:14px;color:#4B4D7A}
.tk-meta{display:flex;gap:20px;margin-top:20px;font-size:12px;color:#6A6C95}
.tk-meta b{display:block;font-size:16px;color:#17183A}
.tk-cut{position:relative;height:0;border-top:2px dashed #C6BFEF;margin:0 14px}
.tk-cut u{position:absolute;top:-13px;width:24px;height:24px;border-radius:50%;background:var(--ink)}
.tk-cut u:first-child{left:-26px}.tk-cut u:last-child{right:-26px}
.qr{display:grid;grid-template-columns:repeat(9,1fr);width:112px;gap:2px}
.qr i{aspect-ratio:1;background:transparent;border-radius:1px}
.qr i.on{background:#17183A}
@media (prefers-reduced-motion:no-preference){.tk{animation:settle .9s cubic-bezier(.2,.9,.3,1.2) both}}
@keyframes settle{from{transform:translateY(-40px) rotate(-6deg);opacity:0}to{transform:rotate(3deg);opacity:1}}

/* stats */
.stats{display:grid;grid-template-columns:repeat(4,1fr);border-top:1px solid var(--line);border-bottom:1px solid var(--line);padding:0}
.stats div{padding:26px 24px;border-left:1px solid var(--line)}
.stats div:first-child{border-left:0;padding-left:0}
.stats b{display:block;font:700 30px 'Bricolage Grotesque',sans-serif}
.stats span{color:var(--mu);font-size:14px}

/* features */
.fl{list-style:none;margin:0 0 72px;padding:0;display:grid;grid-template-columns:1fr 1fr;column-gap:56px}
.fl li{display:flex;gap:16px;padding:24px 0;border-top:1px solid var(--line)}
.ic{flex:none;width:42px;height:42px;border-radius:12px;display:grid;place-items:center;background:#241F5C;color:var(--cy)}
.fl h3{font-size:19px;margin-bottom:6px}
.fl p{color:var(--mu);font-size:15px;max-width:44ch}
.steps{list-style:none;counter-reset:s;margin:0;padding:0;display:grid;grid-template-columns:repeat(3,1fr);gap:32px}
.steps li{counter-increment:s;position:relative;padding-top:56px}
.steps li::before{content:counter(s);position:absolute;top:0;left:0;font:800 44px 'Bricolage Grotesque',sans-serif;color:var(--vi)}
.steps h3{font-size:20px;margin-bottom:6px}
.steps p{color:var(--mu);font-size:15px}

/* split + panel */
.split{display:grid;grid-template-columns:1fr 1fr;gap:64px;align-items:center}
.panel{background:var(--ink);border:1px solid var(--line);border-radius:20px;padding:28px}
.p-top{display:flex;justify-content:space-between;align-items:center;font-size:15px}
.live{font-size:13px;color:#7CF0B0;display:flex;align-items:center;gap:6px}
.live::before{content:"";width:8px;height:8px;border-radius:50%;background:#7CF0B0}
@media (prefers-reduced-motion:no-preference){.live::before{animation:blink 1.6s infinite}}
@keyframes blink{50%{opacity:.25}}
.big-num{font:800 clamp(28px,4vw,40px) 'Bricolage Grotesque',sans-serif;margin:18px 0 14px;font-variant-numeric:tabular-nums}
.bar{height:10px;border-radius:99px;background:#232650;overflow:hidden}
.bar i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,var(--vi),var(--cy));transition:width .8s}
.bar.sm{height:6px}
.p-sub{display:flex;justify-content:space-between;color:var(--mu);font-size:14px;margin-top:10px}
.cats{margin-top:26px;border-top:1px solid var(--line);padding-top:18px;display:grid;gap:12px}
.cats div{display:grid;grid-template-columns:70px 1fr 90px;gap:14px;align-items:center;font-size:14px}
.cats em{font-style:normal;color:var(--mu);text-align:right}

/* concerts */
.cons{display:grid;grid-template-columns:1.4fr 1fr 1fr;gap:28px;align-items:end}
.poster{aspect-ratio:3/4;border-radius:14px;padding:20px;display:flex;flex-direction:column;justify-content:space-between;color:#fff;background:radial-gradient(circle at 74% 26%,var(--b) 0 22%,transparent 22.5%),linear-gradient(var(--a),var(--a))}
.poster.big{aspect-ratio:4/5}
.poster strong{font:800 clamp(22px,2.6vw,32px) 'Bricolage Grotesque',sans-serif;line-height:1.05;max-width:11ch;text-shadow:0 1px 0 rgba(0,0,0,.25)}
.p-date{font-size:13px;font-weight:600}
.c-body{padding-top:14px}
.c-body h3{font-size:19px}
.c-body p{color:var(--mu);font-size:14px;margin-top:4px}
.c-body .warn{color:var(--am);font-weight:500}
.c-foot{display:flex;justify-content:space-between;align-items:center;margin-top:14px;font-size:14px;color:var(--mu)}
.c-foot b{color:var(--tx);font-size:16px}

/* quotes */
.quotes{display:grid;grid-template-columns:1fr 1fr;gap:56px;margin-bottom:56px}
.quotes figure{margin:0}
.stars{display:flex;gap:2px;color:var(--am);margin-bottom:12px}
blockquote{margin:0 0 14px;font:500 22px/1.4 'Bricolage Grotesque',sans-serif;max-width:30ch}
figcaption{color:var(--mu);font-size:14px}
figcaption b{color:var(--tx)}
.partners{color:var(--mu);font-size:14px;border-top:1px solid var(--line);padding-top:24px}
.partners span{color:var(--tx);font-weight:500;margin-right:6px}

/* biaya */
.dl{margin:0}
.dl div{display:flex;justify-content:space-between;padding:14px 0;border-top:1px solid var(--line)}
.dl dt{color:var(--mu)}.dl dd{margin:0;font-weight:600}
.calc h3{font-size:20px;margin-bottom:18px}
.calc label{display:grid;gap:6px;font-size:14px;color:var(--mu);margin-bottom:14px}
.calc input,.calc select{font:500 16px 'Onest',sans-serif;color:var(--tx);background:var(--raise);border:1px solid var(--line);border-radius:10px;padding:11px 14px;width:100%}
.sum{margin-top:20px;border-top:1px solid var(--line);padding-top:12px}
.sum p{display:flex;justify-content:space-between;padding:6px 0;font-size:15px;color:var(--mu)}
.sum b{color:var(--tx);font-variant-numeric:tabular-nums}
.sum .tot{border-top:1px dashed var(--line);margin-top:8px;padding-top:14px;font-size:17px;color:var(--tx)}

/* faq */
details{border-top:1px solid var(--line);padding:20px 0}
details:last-child{border-bottom:1px solid var(--line)}
summary{cursor:pointer;list-style:none;display:flex;justify-content:space-between;gap:16px;align-items:center;font-weight:600;font-size:17px}
summary::-webkit-details-marker{display:none}
summary svg{flex:none;transition:transform .2s}
details[open] summary svg{transform:rotate(180deg)}
details p{color:var(--mu);margin-top:12px;max-width:60ch}

/* cta */
.cta{display:grid;grid-template-columns:1.2fr 1fr;gap:24px}
.cta>div{border-radius:22px;padding:44px 40px}
.cta .h2{margin-bottom:14px;font-size:clamp(26px,3.2vw,36px)}
.cta p{color:var(--mu);margin-bottom:26px;max-width:42ch}
.c1{background:var(--raise);border:1px solid var(--line)}
.c2{border:1px solid #5A4620}
.c2 .h2{color:var(--am)}

/* footer */
.foot{border-top:1px solid var(--line);padding-top:56px}
.foot-in{display:grid;grid-template-columns:1.6fr 1fr 1fr 1fr;gap:32px}
.foot-in p{color:var(--mu);font-size:14px;margin-top:14px;max-width:32ch}
.foot h4{font-size:15px;margin-bottom:12px}
.foot-in a:not(.brand){display:block;color:var(--mu);font-size:14px;padding:4px 0}
.foot-in a:not(.brand):hover{color:var(--tx)}
.copy{color:var(--mu);font-size:13px;padding-top:40px;padding-bottom:32px}

@media (max-width:900px){
  .hero,.split,.cta,.quotes{grid-template-columns:1fr;gap:40px}
  .cons{grid-template-columns:1fr 1fr}.cons .first{grid-column:1/-1}
  .fl,.steps{grid-template-columns:1fr}
  .stats{grid-template-columns:1fr 1fr}
  .stats div:nth-child(3){border-left:0;padding-left:0}
  .stats div:nth-child(n+3){border-top:1px solid var(--line)}
  .foot-in{grid-template-columns:1fr 1fr}
  .sec{padding:72px 0}
}
@media (max-width:720px){
  .burger,.m-only{display:inline-flex}.d-only{display:none}
  .links{display:none;position:absolute;top:64px;left:0;right:0;flex-direction:column;gap:0;background:var(--ink);border-bottom:1px solid var(--line);padding:12px 24px 20px}
  .links.open{display:flex}
  .links a{padding:12px 0}
  .links .m-only{margin-top:8px;justify-content:center}
  .cons{grid-template-columns:1fr}
  .cta>div{padding:32px 24px}
  .hero .row .btn{width:100%}
}
`;
