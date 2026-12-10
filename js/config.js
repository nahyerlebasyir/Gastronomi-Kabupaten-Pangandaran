/* Pengaturan tampilan. Kunci = nilai kolom "kategori" di data.js. */
window.GRUP = {
  "Makanan berkuah":              { label: "Berkuah",       warna: "#e9a23b" },
  "Olahan ikan asin / oleh-oleh": { label: "Olahan ikan",   warna: "#2a9d8f" },
  "Olahan ikan / oleh-oleh":      { label: "Olahan ikan",   warna: "#2a9d8f" },
  "Makanan bakar / sate":         { label: "Bakar dan sate", warna: "#c8475a" },
  "Makanan olahan kerang":        { label: "Olahan kerang", warna: "#7a5ea8" },
  "Makanan nasi":                 { label: "Nasi",          warna: "#d9732b" },
  "Jajanan tradisional":          { label: "Jajanan",       warna: "#6b8f3a" }
};

window.PROYEK = {
  judul: "Gastronomi Kabupaten Pangandaran",
  paragraf: [
    "Kabupaten Pangandaran berada di pesisir selatan Jawa Barat dan menghadap Samudra Hindia. Wilayah ini dibentuk pada 25 Oktober 2012 melalui Undang-Undang Nomor 21 Tahun 2012, setelah memisahkan diri dari Kabupaten Ciamis, dengan ibu kota di Kecamatan Parigi. Sebagai kabupaten termuda di Jawa Barat, Pangandaran mencakup 10 kecamatan dengan luas sekitar 1.010 kilometer persegi.",
    "Letaknya di antara laut dan perbukitan membentuk kuliner yang khas. Hasil tangkapan nelayan bertemu dengan rempah dari pegunungan, seperti pada Pindang Gunung, sup ikan berkuah kuning dengan kecombrang. Di pesisirnya juga diolah Jambal Roti, ikan asin yang menjadi oleh-oleh ikon Pangandaran.",
    "Tradisi hajatan dan pasar tradisional menjaga hidangan seperti soto, sate, nasi liwet jolem, dan jajanan seperti cocorot tetap hidup. Peta ini mengumpulkan kuliner tersebut beserta lokasinya agar mudah ditemukan wisatawan, pelaku usaha, dan siapa pun yang ingin mengenal rasa Pangandaran."
  ],
  pembuat: "Indah Shania 2303491"
};

/* Sumber data dari Google Sheets (tab Gastronomi dan tab Lokasi, diterbitkan sebagai CSV).
   Isi kedua tautan di bawah satu kali. Jika dikosongkan, website memakai js/data.js. */
window.SUMBER_DATA = { gastronomi: "https://docs.google.com/spreadsheets/d/e/2PACX-1vRvwGvgiYZefMHwHylY9tiIxV0xz5iXnGmknpMFSVCD5bQzNUUrhB6florRfGZ9lNkX_ZMDmaPsf-m_/pub?gid=1857283597&single=true&output=csv", lokasi: "https://docs.google.com/spreadsheets/d/e/2PACX-1vRvwGvgiYZefMHwHylY9tiIxV0xz5iXnGmknpMFSVCD5bQzNUUrhB6florRfGZ9lNkX_ZMDmaPsf-m_/pub?gid=1216271460&single=true&output=csv" };
