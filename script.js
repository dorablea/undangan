const D = DATA;
const $ = (id) => document.getElementById(id);
const tamu = new URLSearchParams(location.search).get("to");

// --- Cover ---
$("cv-judul").textContent = D.judul;
$("cv-nama").innerHTML = `${D.panggilan.wanita}<span>&amp;</span>${D.panggilan.pria}`;
$("cv-tgl").textContent = D.tanggalTampil;
$("cv-tamu").textContent = tamu || "Tamu Undangan";

// --- Potongan HTML (hanya tampil kalau datanya diisi) ---
const foto = (src, nama, ortu) => `
  <div class="mempelai-kolom">
    ${src ? `<div class="foto-oval"><img src="${src}" alt="${nama}"></div>` : ""}
    <h2 class="mempelai">${nama}</h2><p class="kecil">${ortu}</p>
  </div>`;

const acara = D.acara.map(a => `
  <div class="acara"><h3>${a.judul}</h3><p>${a.hari}<br>${a.jam}</p></div>`).join("");

const cerita = D.cerita.length ? `
<section class="bagian">
  <h2 class="jb">Cerita Kami</h2>
  <div class="garis-waktu">${D.cerita.map(c => `
    <div class="titik"><span class="waktu">${c.waktu}</span><h3>${c.judul}</h3><p>${c.teks}</p></div>`).join("")}
  </div>
</section>` : "";

const galeri = D.galeri.length ? `
<section class="bagian">
  <h2 class="jb">Galeri</h2>
  <div class="galeri">${D.galeri.map(g => `<img src="${g}" alt="Foto prewedding" loading="lazy">`).join("")}</div>
</section>` : "";

const k = D.kalender;
const linkKalender = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(k.judul)}&dates=${k.mulai}/${k.selesai}&ctz=Asia/Jakarta&location=${encodeURIComponent(D.tempat.alamat)}`;

const rsvp = D.whatsapp ? `
<section class="bagian">
  <h2 class="jb">Konfirmasi Kehadiran</h2>
  <p class="teks">Mohon konfirmasi kehadiran Anda agar kami dapat mempersiapkan acara dengan baik.</p>
  <div class="form">
    <input id="f-nama" placeholder="Nama Anda" value="${tamu ? tamu.replace(/"/g, "") : ""}">
    <select id="f-hadir"><option>Hadir</option><option>Tidak Hadir</option><option>Masih Ragu</option></select>
    <input id="f-jumlah" type="number" min="1" max="10" value="1" aria-label="Jumlah tamu">
    <textarea id="f-ucapan" rows="3" placeholder="Ucapan dan doa untuk kedua mempelai"></textarea>
    <button class="tombol" id="f-kirim">Kirim lewat WhatsApp</button>
  </div>
</section>` : "";

const hadiah = D.hadiah.length ? `
<section class="bagian">
  <h2 class="jb">Amplop Digital</h2>
  <p class="teks">Doa restu Anda sudah menjadi hadiah terindah. Namun bila ingin memberi tanda kasih, dapat melalui:</p>
  ${D.hadiah.map(h => `
  <div class="rekening"><b>${h.bank}</b><span>${h.nomor}</span><small>a.n. ${h.nama}</small>
    <button class="salin" data-nomor="${h.nomor}">Salin nomor</button></div>`).join("")}
</section>` : "";

// --- Isi undangan ---
$("isi").innerHTML = `
<section class="bagian awal">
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
</section>

<section class="bagian acara-wrap">
  <img class="sudut atas" src="assets/sudut-emas.png" alt="">
  <img class="sudut bawah" src="assets/sudut-emas.png" alt="">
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
</section>

${cerita}${galeri}${rsvp}${hadiah}

<footer class="bagian akhir">
  <p class="teks">${D.penutup.split(". ")[1] || ""}</p>
  <img src="assets/buket.png" alt="">
  <p class="nama-kecil">${D.panggilan.wanita} &amp; ${D.panggilan.pria}</p>
</footer>`;

// --- Musik ---
let audio = null;
if (D.musik) {
  audio = new Audio(D.musik); audio.loop = true;
  const b = document.createElement("button");
  b.className = "musik"; b.textContent = "♪"; b.setAttribute("aria-label", "Putar atau hentikan musik");
  b.onclick = () => { if (audio.paused) { audio.play(); b.classList.remove("mati"); } else { audio.pause(); b.classList.add("mati"); } };
  document.body.appendChild(b); b.hidden = true; var tombolMusik = b;
}

// --- Tombol buka ---
$("btn-buka").addEventListener("click", () => {
  $("cover").classList.add("buka");
  document.body.classList.remove("terkunci");
  window.scrollTo(0, 0);
  if (audio) { audio.play().catch(() => tombolMusik.classList.add("mati")); tombolMusik.hidden = false; }
});

// --- Hitung mundur (tiap detik) ---
function hitung() {
  let s = Math.max(0, new Date(D.tanggalISO) - new Date());
  const v = [Math.floor(s / 864e5), Math.floor(s % 864e5 / 36e5), Math.floor(s % 36e5 / 6e4), Math.floor(s % 6e4 / 1e3)];
  ["h", "j", "m", "d"].forEach((x, i) => $("c-" + x).textContent = v[i]);
}
hitung(); setInterval(hitung, 1000);

// --- RSVP ke WhatsApp ---
const kirim = $("f-kirim");
if (kirim) kirim.onclick = () => {
  const nama = $("f-nama").value.trim();
  if (!nama) { $("f-nama").focus(); return; }
  const t = `Assalamu’alaikum, saya ${nama}.\nKonfirmasi: ${$("f-hadir").value} (${$("f-jumlah").value} orang)\nUcapan: ${$("f-ucapan").value || "-"}`;
  window.open(`https://wa.me/${D.whatsapp}?text=${encodeURIComponent(t)}`, "_blank");
};

// --- Salin nomor rekening ---
document.querySelectorAll(".salin").forEach(b => b.onclick = async () => {
  try { await navigator.clipboard.writeText(b.dataset.nomor); b.textContent = "Tersalin ✓"; }
  catch { b.textContent = b.dataset.nomor; }
  setTimeout(() => b.textContent = "Salin nomor", 2000);
});
