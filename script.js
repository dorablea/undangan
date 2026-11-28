const D = DATA;
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const tamu = new URLSearchParams(location.search).get("to") || "";
document.documentElement.classList.add("js");

// --- Cover ---
$("cv-judul").textContent = D.judul;
$("cv-nama").innerHTML = `${D.panggilan.wanita}<span>&amp;</span>${D.panggilan.pria}`;
$("cv-tgl").textContent = D.tanggalTampil;
$("cv-tamu").textContent = tamu || "Tamu Undangan";

// --- Potongan HTML ---
const foto = (src, nama, ortu) => `
  <div class="mempelai-kolom">
    ${src ? `<div class="foto-oval"><img src="${src}" alt="${nama}"></div>` : ""}
    <h2 class="mempelai">${nama}</h2><p class="kecil">${ortu}</p>
  </div>`;

const acara = D.acara.map(a => `<div class="acara"><h3>${a.judul}</h3><p>${a.hari}<br>${a.jam}</p></div>`).join("");

const slotFoto = [0, 1, 2, 3].map(i => D.galeri[i]
  ? `<img src="${D.galeri[i]}" alt="Foto ${i + 1}" loading="lazy">`
  : `<div class="ph">Foto ${i + 1}</div>`).join("");

const k = D.kalender;
const linkKalender = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(k.judul)}&dates=${k.mulai}/${k.selesai}&ctz=Asia/Jakarta&location=${encodeURIComponent(D.tempat.alamat)}`;

const hadiah = D.hadiah.length ? `
<section class="bagian hadiah-sec">
  <img class="hias a-daun" src="assets/daun-sudut.png" alt="">
  <h2 class="jb">Amplop Digital</h2>
  <p class="teks">Doa restu Anda sudah menjadi hadiah terindah. Namun bila ingin memberi tanda kasih, dapat melalui:</p>
  ${D.hadiah.map(h => `<div class="rekening"><b>${h.bank}</b><span>${h.nomor}</span><small>a.n. ${h.nama}</small>
    <button class="salin" data-nomor="${h.nomor}">Salin nomor</button></div>`).join("")}
  ${D.whatsapp ? `<div class="form konf"><p class="teks">Sudah mengirim? Kabari kami agar bisa kami ucapkan terima kasih.</p>
    <input id="h-nama" maxlength="40" placeholder="Nama pengirim" value="${esc(tamu)}">
    <button class="tombol" id="h-kirim">Konfirmasi lewat WhatsApp</button></div>` : ""}
</section>` : "";

$("isi").innerHTML = `
<section class="bagian awal">
  <img class="hias a-kiri" src="assets/bunga-sudut.png" alt="">
  <div class="pasangan">
    <div class="lukisan"><img src="assets/pasangan.jpg" alt="Ilustrasi Salsa dan Dimas"></div>
    <img class="bingkai" src="assets/bingkai-emas.png" alt="">
    <img class="daun-kiri" src="assets/daun-buket.png" alt="">
    <img class="daun-kanan" src="assets/daun-buket.png" alt="">
  </div>
  <img class="gunungan" src="assets/gunungan.png" alt="">
  <p class="ayat">“${D.ayat}”</p>
  <p class="sumber">(${D.sumberAyat})</p>
  <img class="pembatas" src="assets/pembatas.png" alt="">
</section>

<section class="bagian kartu">
  <img class="bunga-pojok" src="assets/bunga-sudut.png" alt="">
  <p class="salam">${D.salamBuka}</p>
  <p class="teks">${D.pembuka}</p>
  ${foto(D.wanita_foto, D.wanita.nama, D.wanita.ortu)}
  <p class="dan">&amp;</p>
  ${foto(D.pria_foto, D.pria.nama, D.pria.ortu)}
  <p class="teks">${D.penutup}</p>
  <p class="salam">${D.salamTutup}</p>
  <img class="hias a-kartu" src="assets/bunga-sudut.png" alt="">
  <img class="hias a-mawar" src="assets/mawar.png" alt="">
  <img class="hias a-peoni" src="assets/peoni.png" alt="">
</section>

<section class="bagian acara-wrap tint biru">
  <img class="sudut atas" src="assets/sudut-emas.png" alt="">
  <h2 class="jb">Save the Date</h2>
  <div class="hitung">
    <div><b id="c-h">0</b><small>Hari</small></div><div><b id="c-j">0</b><small>Jam</small></div>
    <div><b id="c-m">0</b><small>Menit</small></div><div><b id="c-d">0</b><small>Detik</small></div>
  </div>
  <a class="tombol kecil-tombol" href="${linkKalender}" target="_blank" rel="noopener">Simpan di Kalender</a>
  <div class="jarak"></div>
  ${acara}
  <div class="acara"><h3>Bertempat di</h3><p>${D.tempat.nama}<br>${D.tempat.alamat}</p>
    <a class="tombol" href="${D.tempat.maps}" target="_blank" rel="noopener">Lihat Petunjuk Arah</a></div>
  <img class="sudut bawah" src="assets/sudut-emas.png" alt="">
</section>

<section class="bagian galeri-sec">
  <img class="hias a-daun-kiri" src="assets/daun-sudut.png" alt="">
  <h2 class="jb">Galeri</h2>
  <div class="galeri">${slotFoto}</div>
</section>

<section class="bagian tint pink rsvp">
  <img class="hias a-rsvp" src="assets/bunga-sudut.png" alt="">
  <h2 class="jb">RSVP &amp; Ucapan</h2>
  <p class="teks">Mohon konfirmasi kehadiran dan tinggalkan doa terbaik untuk kedua mempelai.</p>
  <div class="form">
    <input id="f-nama" maxlength="40" placeholder="Nama Anda" value="${esc(tamu)}">
    <select id="f-hadir"><option>Hadir</option><option>Tidak Hadir</option><option>Masih Ragu</option></select>
    <input id="f-jumlah" type="number" min="1" max="10" value="1" aria-label="Jumlah tamu yang hadir">
    <textarea id="f-ucapan" rows="3" maxlength="300" placeholder="Tulis ucapan dan doa"></textarea>
    <button class="tombol" id="f-kirim">Kirim</button>
    <p class="kecil" id="u-info"></p>
  </div>
  <div class="ulist" id="u-list"></div>
</section>

${hadiah}

<footer class="bagian akhir tint teal">
  <img class="hias a-ranting-l" src="assets/daun-ranting.png" alt="">
  <img class="hias a-ranting-r" src="assets/daun-ranting.png" alt="">
  <img src="assets/buket.png" alt="">
  <p class="nama-kecil">${D.panggilan.wanita} &amp; ${D.panggilan.pria}</p>
</footer>`;

// --- Ucapan & RSVP (Firebase kalau sudah diisi, kalau belum disimpan di HP ini saja) ---
const FB = D.firebase && D.firebase.projectId && D.firebase.apiKey;
const base = FB ? `https://firestore.googleapis.com/v1/projects/${D.firebase.projectId}/databases/(default)/documents` : "";
const key = FB ? `?key=${D.firebase.apiKey}` : "";

async function simpan(r) {
  if (!FB) { const l = JSON.parse(localStorage.getItem("ucapan") || "[]"); l.unshift(r); localStorage.setItem("ucapan", JSON.stringify(l)); return; }
  const res = await fetch(`${base}/ucapan${key}`, { method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ fields: { nama: { stringValue: r.nama }, hadir: { stringValue: r.hadir }, jumlah: { integerValue: String(r.jumlah) },
      ucapan: { stringValue: r.ucapan }, waktu: { integerValue: String(r.waktu) } } }) });
  if (!res.ok) throw new Error("gagal");
}
async function muat() {
  if (!FB) return JSON.parse(localStorage.getItem("ucapan") || "[]");
  const res = await fetch(`${base}:runQuery${key}`, { method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ structuredQuery: { from: [{ collectionId: "ucapan" }], orderBy: [{ field: { fieldPath: "waktu" }, direction: "DESCENDING" }], limit: 50 } }) });
  const j = await res.json();
  return j.filter(x => x.document).map(x => { const f = x.document.fields;
    return { nama: f.nama.stringValue, hadir: f.hadir.stringValue, jumlah: f.jumlah.integerValue, ucapan: f.ucapan.stringValue }; });
}
async function tampil() {
  try {
    const l = await muat();
    $("u-list").innerHTML = l.map(r => `<div class="ucapan"><b>${esc(r.nama)}</b><span class="lencana">${esc(r.hadir)}</span>
      <p>${esc(r.ucapan || "")}</p></div>`).join("") || `<p class="kecil">Jadilah yang pertama memberi ucapan.</p>`;
  } catch { $("u-list").innerHTML = `<p class="kecil">Ucapan belum bisa dimuat. Coba refresh halaman.</p>`; }
}
$("u-info").textContent = FB ? "" : "Mode percobaan: ucapan hanya tersimpan di HP ini.";
$("f-kirim").onclick = async () => {
  const nama = $("f-nama").value.trim();
  if (!nama) { $("f-nama").focus(); return; }
  const b = $("f-kirim"); b.disabled = true; b.textContent = "Mengirim...";
  try {
    await simpan({ nama, hadir: $("f-hadir").value, jumlah: Math.max(1, +$("f-jumlah").value || 1), ucapan: $("f-ucapan").value.trim(), waktu: Date.now() });
    $("f-ucapan").value = ""; b.textContent = "Terkirim, terima kasih ✓"; tampil();
  } catch { b.textContent = "Gagal, coba lagi"; }
  setTimeout(() => { b.disabled = false; b.textContent = "Kirim"; }, 2500);
};
tampil();

// --- Konfirmasi amplop ke WhatsApp ---
const hk = $("h-kirim");
if (hk) hk.onclick = () => {
  const n = $("h-nama").value.trim() || "(nama)";
  const t = `Assalamu’alaikum, saya ${n} sudah mengirim amplop digital untuk pernikahan ${D.panggilan.wanita} & ${D.panggilan.pria}. Semoga menjadi berkah.`;
  window.open(`https://wa.me/${D.whatsapp}?text=${encodeURIComponent(t)}`, "_blank");
};
document.querySelectorAll(".salin").forEach(b => b.onclick = async () => {
  try { await navigator.clipboard.writeText(b.dataset.nomor); b.textContent = "Tersalin ✓"; } catch { b.textContent = b.dataset.nomor; }
  setTimeout(() => b.textContent = "Salin nomor", 2000);
});

// --- Musik ---
let audio = null, tombolMusik = null;
if (D.musik) {
  audio = new Audio(D.musik); audio.loop = true;
  tombolMusik = document.createElement("button");
  tombolMusik.className = "musik"; tombolMusik.textContent = "♪"; tombolMusik.hidden = true;
  tombolMusik.setAttribute("aria-label", "Putar atau hentikan musik");
  tombolMusik.onclick = () => { if (audio.paused) { audio.play(); tombolMusik.classList.remove("mati"); } else { audio.pause(); tombolMusik.classList.add("mati"); } };
  document.body.appendChild(tombolMusik);
}

// --- Gerak halus saat scroll: per kalimat dan per elemen ---
const pecah = (el, perKalimat) => {
  el.innerHTML = el.innerHTML.split(/<br\s*\/?>/i).map(b =>
    (perKalimat ? b.split(/(?<=[.!?])\s+/) : [b]).map(t => `<span class="kal reveal">${t}</span>`).join("")).join("");
};
document.querySelectorAll("main .ayat, main .teks, main .salam").forEach(e => pecah(e, true));
document.querySelectorAll("main .acara p").forEach(e => pecah(e, false));
const tambah = (sel, ...c) => document.querySelectorAll(sel).forEach(e => e.classList.add(...c));
tambah("main .gunungan, main .pembatas, main .pasangan, main .foto-oval, main .hitung>div, main .galeri>*, main .akhir img:not(.hias)", "reveal", "zoom");
tambah("main .jb, main .mempelai, main .dan, main .sumber, main .kartu .kecil, main .acara>.tombol, main .kecil-tombol, main .acara h3, main .rekening, main .form, main .ulist, main .nama-kecil", "reveal");
tambah("main .sudut, main .hias", "fade");
document.querySelectorAll("main .acara h3").forEach((e, i) => e.classList.add(i % 2 ? "kanan" : "kiri"));

function mulaiReveal() {
  const els = document.querySelectorAll("main .reveal, main .fade");
  if (!("IntersectionObserver" in window)) { els.forEach(e => e.classList.add("tampil")); return; }
  const io = new IntersectionObserver((es) => {
    let k = 0;
    es.forEach(e => { if (e.isIntersecting) {
      e.target.style.transitionDelay = Math.min(k++, 8) * 130 + "ms";   // muncul berurutan
      e.target.classList.add("tampil"); io.unobserve(e.target);
    } });
  }, { threshold: 0.15, rootMargin: "0px 0px -8% 0px" });
  els.forEach(e => io.observe(e));
}

// --- Tombol buka ---
$("btn-buka").addEventListener("click", () => {
  $("cover").classList.add("buka");
  document.body.classList.remove("terkunci");
  window.scrollTo(0, 0);
  if (audio) { audio.play().catch(() => tombolMusik.classList.add("mati")); tombolMusik.hidden = false; }
  setTimeout(mulaiReveal, 300);
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const w = document.createElement("div"); w.className = "kelopak"; w.setAttribute("aria-hidden", "true");
    w.innerHTML = [1, 2, 3].map(n => `<img class="k k${n}" src="assets/kelopak.png" alt="">`).join("");
    document.body.appendChild(w);
  }
});

// --- Hitung mundur ---
function hitung() {
  const s = Math.max(0, new Date(D.tanggalISO) - new Date());
  const v = [Math.floor(s / 864e5), Math.floor(s % 864e5 / 36e5), Math.floor(s % 36e5 / 6e4), Math.floor(s % 6e4 / 1e3)];
  ["h", "j", "m", "d"].forEach((x, i) => $("c-" + x).textContent = v[i]);
}
hitung(); setInterval(hitung, 1000);
