const D = DATA;
const $ = (id) => document.getElementById(id);

// --- Cover ---
$("cv-judul").textContent = D.judul;
$("cv-nama").innerHTML = `${D.panggilan.wanita}<span>&amp;</span>${D.panggilan.pria}`;
$("cv-tgl").textContent = D.tanggalTampil;
// Nama tamu diambil dari link: ...index.html?to=Budi+Santoso
const tamu = new URLSearchParams(location.search).get("to");
$("cv-tamu").textContent = tamu || "Tamu Undangan";

// --- Isi undangan ---
const acara = D.acara.map(a => `
  <div class="acara"><h3>${a.judul}</h3><p>${a.hari}<br>${a.jam}</p></div>`).join("");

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
  <h2 class="mempelai">${D.wanita.nama}</h2><p class="kecil">${D.wanita.ortu}</p>
  <p class="dan">&amp;</p>
  <h2 class="mempelai">${D.pria.nama}</h2><p class="kecil">${D.pria.ortu}</p>
  <p class="teks">${D.penutup}</p>
  <p class="salam">${D.salamTutup}</p>
</section>

<section class="bagian acara-wrap">
  <img class="sudut atas" src="assets/sudut-emas.png" alt="">
  <img class="sudut bawah" src="assets/sudut-emas.png" alt="">
  ${acara}
  <div class="acara"><h3>Bertempat di</h3><p>${D.tempat.nama}<br>${D.tempat.alamat}</p>
    <a class="tombol" href="${D.tempat.maps}" target="_blank" rel="noopener">Lihat Petunjuk Arah</a></div>
  <div class="hitung" id="hitung"></div>
</section>

<footer class="bagian akhir">
  <img src="assets/buket.png" alt="">
  <p class="nama-kecil">${D.panggilan.wanita} &amp; ${D.panggilan.pria}</p>
</footer>`;

// --- Tombol buka ---
$("btn-buka").addEventListener("click", () => {
  $("cover").classList.add("buka");
  document.body.classList.remove("terkunci");
  window.scrollTo(0, 0);
});

// --- Hitung mundur ---
function hitung() {
  const s = new Date(D.tanggalISO) - new Date();
  const el = $("hitung");
  if (s <= 0) { el.textContent = "Hari bahagia telah tiba"; return; }
  const h = Math.floor(s / 864e5), j = Math.floor(s % 864e5 / 36e5), m = Math.floor(s % 36e5 / 6e4);
  el.innerHTML = `<b>${h}</b> hari <b>${j}</b> jam <b>${m}</b> menit lagi`;
}
hitung(); setInterval(hitung, 6e4);
