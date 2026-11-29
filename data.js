// ============================================================
//  SEMUA ISI UNDANGAN ADA DI SINI. Cukup ganti teks di antara
//  tanda kutip "..." lalu simpan. Jangan hapus tanda kutip/koma.
// ============================================================
const DATA = {
  judul: "UNDANGAN PERNIKAHAN",
  panggilan: { wanita: "Salsa", pria: "Dimas" },
  tanggalTampil: "14 FEBRUARI 2027",
  tanggalISO: "2027-02-14T08:00:00+07:00",   // untuk hitung mundur (format: tahun-bulan-tanggalTjam:menit)

  ayat: "Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang. Sungguh, pada yang demikian itu benar-benar terdapat tanda-tanda (kebesaran Allah) bagi kaum yang berpikir.",
  sumberAyat: "QS. Ar-Rum: 21",


  wanita: { nama: "Salsabila Aqifa", ortu: "Putri dari Bapak Adi & Ibu Lina", instagram: "xxxx" },
  pria:   { nama: "Adimas Ryuga",    ortu: "Putra dari Bapak Adi & Ibu Lina", instagram: "xxxx" },  // <- ganti nama orang tua. instagram: tulis username saja tanpa @ (kosongkan "" untuk menyembunyikan)

  penutup: "Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu kepada kedua mempelai. Atas kehadiran dan doa restunya, kami ucapkan terima kasih.",

  // Mau tambah acara? Salin satu blok { ... }, lalu tempel di bawahnya.
  acara: [
    { judul: "Akad Nikah", hari: "Minggu, 14 Februari 2027", jam: "08.00 WIB - 10.00 WIB" },
    { judul: "Resepsi",    hari: "Minggu, 14 Februari 2027", jam: "11.00 WIB - selesai" }
  ],

  tempat: {
    nama: "Kediaman Mempelai Wanita",
    alamat: "Jl. Anggrek, RT 01 RW 10, Ds. Turirejo, Demak",
    maps: "https://www.google.com/maps/search/?api=1&query=Turirejo+Demak"   // <- ganti dengan link Google Maps lokasi asli
  },

  // ---------- FITUR TAMBAHAN (kosongkan "" atau [] kalau tidak mau dipakai) ----------

  // Musik latar: upload file mp3 ke folder assets, lalu tulis namanya. Contoh: "assets/musik.mp3"
  musik: "",

  // Foto mempelai (tampil di bingkai oval). Contoh: "assets/salsa.jpg"
  wanita_foto: "",
  pria_foto: "",

  // Galeri 4 foto. Isi dengan nama file di folder assets, contoh: "assets/foto1.jpg". Kosong = kotak abu-abu.
  galeri: ["", "", "", ""],


  // RSVP & Ucapan di web (disimpan di Firebase, gratis). Cara bikinnya dijelaskan di chat.
  // Selama masih "", ucapan hanya tersimpan di HP sendiri (mode percobaan).
  firebase: { projectId: "undangan-2ec5a", apiKey: "AIzaSyCa_02FOObycF_RuD7x3woqPFCPHx3Q8_E" },

  // Simpan di kalender tamu (format: tahun bulan tanggal T jam menit detik)
  kalender: { mulai: "20270214T080000", selesai: "20270214T140000", judul: "Pernikahan Salsa & Dimas" },

  // WhatsApp untuk konfirmasi transfer amplop digital. Nomor tanpa + dan tanpa 0 di depan: 62 lalu nomor.
  // Contoh 0812-3456-7890 menjadi "6281234567890". Kosongkan "" untuk menyembunyikan.
  whatsapp: "6281234567890",

  // Wedding Gift: teks pengantar, catatan di dalam pop-up, dan alamat pengiriman kado.
  kado: {
    pengantar: "Doa restu Anda sudah menjadi hadiah terindah. Bila berkenan berbagi tanda kasih, silakan melalui tombol di bawah ini.",
    catatan: "Terima kasih atas doa dan hadiah yang Anda berikan. Semoga menjadi berkah untuk kita semua.",
    alamat: [ { label: "Kediaman Mempelai Wanita", teks: "Jl. Anggrek, RT 01 RW 10, Ds. Turirejo, Demak" } ]   // kosongkan [] kalau tidak mau tab Send Gift
  },

  // Rekening untuk tab Transfer. qr: isi "assets/qr-bca.png" kalau punya gambar QR. Kosongkan [] kalau tidak ada.
  hadiah: [
    { bank: "BCA", nomor: "1234567890", nama: "Salsabila Aqifa", qr: "" },
    { bank: "DANA", nomor: "081234567890", nama: "Adimas Ryuga", qr: "" }
  ]
};
