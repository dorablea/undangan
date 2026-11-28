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

  salamBuka: "Assalamu’alaikum Warahmatullahi Wabarakatuh",
  pembuka: "Dengan memohon rahmat dan ridho Allah SWT, kami bermaksud menyelenggarakan acara pernikahan putra-putri kami:",

  wanita: { nama: "Salsabila Aqifa", ortu: "Putri dari Bapak Adi & Ibu Lina" },
  pria:   { nama: "Adimas Ryuga",    ortu: "Putra dari Bapak Adi & Ibu Lina" },  // <- ganti nama orang tua mempelai pria

  penutup: "Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu kepada kedua mempelai. Atas kehadiran dan doa restunya, kami ucapkan terima kasih.",
  salamTutup: "Wassalamu’alaikum Warahmatullahi Wabarakatuh",

  // Mau tambah acara? Salin satu blok { ... }, lalu tempel di bawahnya.
  acara: [
    { judul: "Akad Nikah", hari: "Minggu, 14 Februari 2027", jam: "08.00 WIB - 10.00 WIB" },
    { judul: "Resepsi",    hari: "Minggu, 14 Februari 2027", jam: "11.00 WIB - selesai" }
  ],

  tempat: {
    nama: "Kediaman Mempelai Wanita",
    alamat: "Jl. Anggrek, RT 01 RW 10, Ds. Turirejo, Demak",
    maps: "https://www.google.com/maps/search/?api=1&query=Turirejo+Demak"   // <- ganti dengan link Google Maps lokasi asli
  }
};
