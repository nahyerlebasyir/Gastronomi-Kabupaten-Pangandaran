// DATA GASTRONOMI PANGANDARAN - hasil studi dokumentasi + pengecekan silang sumber, per 7 Des 2026.
// Bukan hasil survei lapangan. Kolom "isi dari narasumber" harus Anda lengkapi lewat wawancara.
// Koordinat: titik usaha dari Google Maps (perkiraan). Ganti dengan GPS survei lalu set valid: true.
// titik dengan lat:null belum ketemu koordinatnya -> dipakai penanda sementara pusat Pangandaran.

const PUSAT = { lat: -7.685, lng: 108.650 };

const GASTRONOMI = [
{
  id: "pindang-gunung", nama: "Pindang Gunung", kategori: "Makanan berkuah",
  deskripsi: "Sup ikan berkuah kuning yang segar, gurih, pedas dan asam; ciri khasnya kecombrang (honje).",
  bahan: "Ikan laut (kakap merah ±500 g, manyung; ikan air tawar juga dipakai), kecombrang/honje, kunyit, jahe, lengkuas, serai, kemangi, daun kedondong, belimbing wuluh, cabai rawit. Formula bumbu pada penelitian UPI: bawang putih, jahe, kunyit, lengkuas, cabai rawit, kemiri, terasi, garam, kecombrang. Takaran: isi dari narasumber.",
  teknik: "Ikan dimasak dalam kuah kuning berbumbu rempah (pindang = memasak ikan dalam kuah). Bumbu halus ditumis bersama irisan kecombrang sampai harum dan minyaknya berubah warna, lalu dimasak dengan ikan; daun kedondong dan kemangi dimasukkan di akhir. Sajikan hangat dengan nasi. Urutan & takaran persis: isi dari narasumber.",
  cerita: "Perpaduan laut dan gunung: ikan dari pantai dimasak dengan rempah dari pegunungan. Pemerhati budaya Edi Rusmiadi menyebut populer sejak 1970-an, saat warga pegunungan (Parigi, Cijulang) yang bertani datang ke pantai. detikJabar menyebutnya resep nelayan; kajian UPI (2020) menyebutnya resep Sunda buhun Priangan Timur. Dipromosikan lewat Festival Pindang Gunung (Cycling de Jabar, Agustus 2022).",
  status: "Kuliner ikonik daerah. Belum tercatat sebagai WBTb pada sumber yang dapat diakses (daftar lengkap WBTb Jabar 2025/2026 tidak bisa dibuka); tulis 'belum ditetapkan WBTb' hanya setelah cek warisanbudaya.kemdikbud.go.id.",
  sumber: "Kompas.id 17 Mei 2024 (Aneka Rasa Kuliner Pangandaran); Kompas.id 29 Agu 2022 (Pindang Gunung, Fish Preparation for Life); Tempo 11 Mar 2014 (Ancient Recipe of Pindang Gunung); detikJabar 27 Des 2022; Pitaloka dkk., Media Pendidikan, Gizi dan Kuliner 9(2) 2020; Merahputih 30 Agu 2022. Narasumber di artikel: Edi Rusmiadi, Encih Sarsih.",
  harga: "Rp20.000-45.000 per porsi (2022)",
  titik: [
    { nama: "Warung Nasi Ibu Ecin, Pindang Gunung", kecamatan: "Pangandaran", alamat: "Jl. Pamugaran, Pananjung", lat: -7.6877621, lng: 108.6429727 },
    { nama: "Dapoer Kampoeng (menu Pindang Gunung & Jolem)", kecamatan: "Cijulang", alamat: "Jl. Raya Cijulang - Green Canyon No.358", lat: -7.7359784, lng: 108.467647 },
    { nama: "RM Karya Bahari 3 (Komplek Pasar Ikan Pantai Timur, Blok Polair)", kecamatan: "Pangandaran", alamat: "Komplek Pasar Ikan Pantai Timur", lat: -7.6934827, lng: 108.6622735, catatan: "Tempo 2014 menyebut Karya Bahari di pasar ikan Pantai Timur dekat Polair menyajikan Pindang Gunung; ini cabang ke-3, cek menu saat survei." }
  ]
},
{
  id: "jambal-roti", nama: "Jambal Roti", kategori: "Olahan ikan asin / oleh-oleh",
  deskripsi: "Ikan asin fermentasi yang bila digoreng mengembang seperti roti dan renyah.",
  bahan: "Ikan manyung, kedukang, jahan (dari nelayan lokal); garam kasar (disebut berasal dari Cirebon, Indramayu, Tuban; ±25 kg per minggu pada satu produsen). Takaran per ikan: isi dari narasumber.",
  teknik: "Ikan dilumuri garam dan difermentasi ±2 malam, dibersihkan dan dibelah, dijemur di rak bambu beralas kain sehari atau lebih tergantung cuaca, lalu disimpan di kulkas. Jenis 'super' lebih besar: kepala dipotong dan kotoran dibersihkan; jenis biasa lebih kecil, kepala tidak dipotong. Saat dikemas dibubuhi bubuk kopi untuk mengurangi bau amis. Awet ±1 bulan sebelum diolah (produsen menyebut bisa sampai setahun bila tidak dimakan).",
  cerita: "Dianggap simbol budaya kuliner Pangandaran oleh pelakunya; dijemur warga di lapangan Ketapang Doyong, Pantai Timur. Dijual ke toko oleh-oleh pantai timur dan barat, dikirim hingga Kalimantan dan Malaysia. Pedagang menilai asinnya lebih pas dibanding ikan asin pesisir lain. Bahan baku jambal besar sering didatangkan dari Indramayu, Cilacap, Tegal.",
  status: "Produk unggulan/oleh-oleh khas. Penetapan WBTb belum ditemukan.",
  sumber: "Kompas.id 17 Mei 2024; detikJabar 27 Des 2022. Narasumber di artikel: Imasitoh (54, produsen Ketapang Doyong), Sumino (59, pedagang).",
  harga: "Super >Rp120.000/kg, biasa ±Rp90.000/kg (Kompas 2024); ikan asin kecil Rp20.000-40.000/kg",
  titik: [
    { nama: "Produksi/penjemuran Ketapang Doyong", kecamatan: "Pangandaran", alamat: "Lapangan Ketapang Doyong, Desa Pangandaran (Pantai Timur)", lat: null, lng: null },
    { nama: "Kios Jambal Roti Asli Bahari", kecamatan: "Pangandaran", alamat: "Jl. Kidang Pananjung", lat: -7.6962447, lng: 108.6579119 },
    { nama: "Kios Jambal Roti Kukun Kentung", kecamatan: "Pangandaran", alamat: "Jl. Pantai Timur No.9", lat: -7.7025681, lng: 108.6578353 },
    { nama: "Jambal Roti Riki Rahayu", kecamatan: "Pangandaran", alamat: "Jl. Pantai Barat Blok B", lat: -7.7003492, lng: 108.656138 },
    { nama: "Mamah Jambal", kecamatan: "Pangandaran", alamat: "Jl. Jangilus No.101", lat: -7.694505, lng: 108.6563707 },
    { nama: "Pusat Oleh-Oleh Nanjung Endah (Pantai Timur)", kecamatan: "Pangandaran", alamat: "Jl. Pantai Timur, dekat TPI", lat: -7.7018236, lng: 108.6580176, catatan: "Pusat oleh-oleh relokasi pedagang Pantai Timur; ulasan menyebut ada ikan asin. Pastikan ada kios jambal saat survei." },
    { nama: "Jambal Roti Asli Bu Yati", kecamatan: "Parigi", alamat: "Jl. Raya, Ciliang", lat: -7.6854025, lng: 108.5325624 }
  ]
},
{
  id: "soto-jarkomi", nama: "Soto Ayam Jarkomi", kategori: "Makanan berkuah",
  deskripsi: "Soto ayam kampung berkuah gurih dengan bumbu kuning melimpah; topping suwiran ayam, kecambah kecil, dan bihun.",
  bahan: "Ayam kampung betina (satu penjual mengolah hingga 12 ekor per hari), bumbu kuning, kecambah kecil, bihun. Bumbu rinci & takaran: isi dari narasumber.",
  teknik: "Lemak ayam dibuang sebelum kuah dibuat agar tidak amis (menurut penjual). Langkah lengkap: isi dari narasumber.",
  cerita: "Dikenal sejak 1960-an, bermula dari jualan keliling dengan gerobak. Nama diambil dari nama sang ayah, Jarkomi; sebagian besar dari delapan anaknya meneruskan usaha sehingga kini ada beberapa cabang (dua di Pasar Pananjung, satu dekat bundaran Marlin, satu di Parigi dekat Alun-alun).",
  status: "Kuliner legendaris lokal (bukan WBTb).",
  sumber: "detikJabar 24 Apr 2025 (Kelezatan Soto Jarkomi); detikJabar 27 Des 2022. Narasumber di artikel: Komariah (55, anak keenam Jarkomi).",
  harga: "Rp17.000 per mangkuk (2022), cek ulang",
  titik: [
    { nama: "RM Soto Jarkomi (Pasar Pananjung)", kecamatan: "Pangandaran", alamat: "Jl. Merdeka, depan Pasar Pananjung", lat: -7.6834755, lng: 108.6514036 },
    { nama: "Soto Ayam Kampung Jarkomi (Tugu Ikan Marlin)", kecamatan: "Pangandaran", alamat: "Jl. Parapat No.1, depan bundaran Tugu Ikan Marlin", lat: -7.6847837, lng: 108.6539798 },
    { nama: "Soto Jarkomi Mas Tono", kecamatan: "Pangandaran", alamat: "Jl. Kidang Pananjung", lat: -7.6927004, lng: 108.6574861, catatan: "Belum terbukti sebagai cabang keluarga Jarkomi; tanyakan saat survei, atau hapus titik ini." }
  ]
},
{
  id: "soto-pangandaran", nama: "Soto Pangandaran (kuah bening, kerupuk merah)", kategori: "Makanan berkuah",
  deskripsi: "Soto ayam kampung berkuah bening dan rasa tidak terlalu kuat, disajikan dengan kerupuk merah.",
  bahan: "Ayam kampung, kerupuk merah (bukan emping), nasi putih. Bumbu & takaran: isi dari narasumber.",
  teknik: "Isi dari wawancara penjual.",
  cerita: "Disebut sajian khas Ciamis Selatan; secara tradisional dihidangkan di hajatan seperti pernikahan, kini dijual juga untuk wisatawan, antara lain dengan gerobak di Pantai Barat.",
  status: "Kuliner tradisional (bukan WBTb).",
  sumber: "Merahputih, 'Soto Pangandaran, Sajian Khas Paling Nikmat dengan Tampilan Pink' (tanpa tanggal, cek ulang). Satu sumber saja, perlu diverifikasi lewat wawancara.",
  harga: "",
  titik: [
    { nama: "Gerobak soto sekitar Pantai Barat", kecamatan: "Pangandaran", alamat: "Kawasan Pantai Barat Pangandaran", lat: null, lng: null }
  ]
},
{
  id: "sate-galunggung", nama: "Sate Galunggung", kategori: "Makanan bakar / sate",
  deskripsi: "Warung sate legendaris dengan pilihan sate ayam, sapi, dan kambing.",
  bahan: "Daging ayam, sapi, kambing. Bumbu sate & takaran: isi dari narasumber.",
  teknik: "Sate dibakar (isi detail marinasi, bumbu, dan pembakaran dari wawancara).",
  cerita: "Tercatat legendaris sejak 1976. Asal nama 'Galunggung' dan riwayat pendiri: isi dari wawancara.",
  status: "Kuliner legendaris (usaha lokal), bukan WBTb.",
  sumber: "detikJabar 27 Des 2022; Merahputih 8 Des 2018. Lokasi dan jam buka: Google Maps.",
  harga: "Rp26.000-38.000 per porsi (2022), cek ulang",
  titik: [
    { nama: "Warung Sate Galunggung", kecamatan: "Pangandaran", alamat: "Jl. Kidang Pananjung, depan kantor Telkom", lat: -7.6913243, lng: 108.6578819 }
  ]
},
{
  id: "sate-toe", nama: "Sate Toe (Sate Kerang Totok)", kategori: "Makanan olahan kerang",
  deskripsi: "Sate kerang berbumbu kuning, empuk dan gurih asin, biasa dimakan dengan lontong.",
  bahan: "Kerang totok (Polymesoda erosa), bumbu kuning, lontong (satu sumber: dua lontong dan tiga tusuk cukup mengenyangkan; sumber lain menyebut udang dibuat dengan tepung beras). Takaran: isi dari narasumber.",
  teknik: "Tidak dibakar: daging kerang dimasak/ditumis dengan bumbu kuning sampai meresap dan empuk, lalu ditusuk lidi. Dua sumber sepakat soal ini.",
  cerita: "Berasal dari Kecamatan Kalipucang, tempat kerang melimpah di Sungai Citanduy dan muara. Warga mengolahnya menjadi sate; awalnya dijajakan di sekitar Terminal Kalipucang lalu makin dikenal di Pangandaran. Meski disebut 'toe', bahan sebenarnya kerang totok. Sumber kedua menyebut pedagangnya berkumpul (≥10 orang) di sekitar pasar Kalipucang, ±10 km sebelum pantai Pangandaran.",
  status: "Kuliner khas lokal (bukan WBTb).",
  sumber: "Good News From Indonesia, 8 Mei 2024 (Muhammad Fazer Mileneo); Indonesia-Product.com 'Sate Toe, Pangandaran's Special Culinary' (tanpa tanggal). Dua sumber sepakat soal asal Kalipucang dan cara masak; lokasi pedagang bisa berubah, cek saat survei.",
  harga: "",
  titik: [
    { nama: "Pedagang sate toe sekitar Terminal/Pasar Kalipucang", kecamatan: "Kalipucang", alamat: "Terminal Kalipucang (titik terminal dari Google Maps; pedagang bisa berpindah)", lat: -7.6383182, lng: 108.7516674, catatan: "Ulasan Google juga menyebut pedagang sate kerang di terminal." }
  ]
},
{
  id: "nasi-liwet-jolem", nama: "Nasi Liwet Jolem", kategori: "Makanan nasi",
  deskripsi: "Nasi liwet berbumbu khas dengan jantung pisang (jolem); kini populer disajikan dengan ikan mujair.",
  bahan: "Beras, jantung pisang, ikan mujair; berbeda dari liwet biasa yang hanya memakai salam, sereh, bawang merah, dan bawang putih. Takaran: isi dari narasumber.",
  teknik: "Isi dari wawancara.",
  cerita: "Disebut resep leluhur yang masih bertahan di rumah makan Sunda dan seafood; paling khas di Cijulang, tepatnya Pantai Batukaras.",
  status: "Kuliner tradisional (bukan WBTb).",
  sumber: "detikJabar 27 Des 2022. Satu sumber, verifikasi lewat wawancara.",
  harga: "",
  titik: [
    { nama: "Dapoer Kampoeng (menyajikan Jolem jantung pisang menurut ulasan)", kecamatan: "Cijulang", alamat: "Jl. Raya Cijulang - Green Canyon No.358", lat: -7.7359784, lng: 108.467647 }
  ]
},
{
  id: "cocorot", nama: "Cocorot", kategori: "Jajanan tradisional",
  deskripsi: "Kue manis berbentuk kerucut dibungkus janur, lembut dan sedikit kenyal.",
  bahan: "Tepung beras, gula merah/gula kelapa, janur (daun kelapa). Takaran: isi dari narasumber.",
  teknik: "Adonan dibungkus janur lalu dikukus; janur memberi aroma khas. Dimakan dengan membuka bungkus secara diputar.",
  cerita: "Jajanan masa lalu yang pada sumber ditemukan lebih dikaitkan dengan Kota Tasikmalaya dan Ciamis; di Pangandaran dijual sebagai oleh-oleh di pasar/toko (Pangandaran, Cijulang, Cimerak, Parigi). Perlu konfirmasi ke penjual apakah punya riwayat lokal.",
  status: "Jajanan tradisional (bukan WBTb).",
  sumber: "TIMES Indonesia 3 Jun 2024 (narasumber artikel: Dina Rosyana, Tasikmalaya); Mamikos, Oleh-oleh Khas Ciamis (ketersediaan di Pangandaran).",
  harga: "",
  titik: [
    { nama: "Pasar/toko oleh-oleh Pangandaran (cari penjual saat survei)", kecamatan: "Pangandaran", alamat: "", lat: null, lng: null }
  ]
},
{
  id: "kerupuk-tenggiri", nama: "Kerupuk Ikan Tenggiri", kategori: "Olahan ikan / oleh-oleh",
  deskripsi: "Kerupuk ikan tenggiri berbentuk bulat, renyah dan gurih khas ikan.",
  bahan: "Ikan tenggiri, tepung terigu, tepung tapioka, dan bahan lain (rincian & takaran: isi dari narasumber).",
  teknik: "Irisan kerupuk dijemur sampai benar-benar kering, lalu digoreng dengan minyak banyak api sedang sampai mengembang keemasan. Tahap awal (adonan, pengukusan): isi dari narasumber.",
  cerita: "Bentuk bulat mirip camilan anak dipilih agar menarik bagi semua kalangan, termasuk anak yang kurang suka ikan.",
  status: "Oleh-oleh khas (bukan WBTb).",
  sumber: "detikJabar 30 Mar 2025. Narasumber di artikel: Satimin (43, perajin).",
  harga: "Rp100.000/kg; kemasan kecil Rp25.000 (2025)",
  titik: [
    { nama: "Pusat oleh-oleh Pantai Timur (kandidat: Nanjung Endah)", kecamatan: "Pangandaran", alamat: "Jl. Pantai Timur", lat: -7.7018236, lng: 108.6580176, catatan: "detikJabar hanya menyebut 'pusat oleh-oleh Pantai Timur'; belum dipastikan toko/perajin spesifik, cari saat survei." }
  ]
}
];

// Diratakan jadi satu baris per titik, cocok untuk const DATA di index.html dan untuk CSV QGIS.
const DATA = GASTRONOMI.flatMap(g => g.titik.map((t, i) => ({
  id: g.id + "-" + (i + 1),
  gastronomi: g.nama,
  kategori: g.kategori,
  nama_tempat: t.nama,
  kecamatan: t.kecamatan,
  alamat: t.alamat,
  lat: t.lat ?? PUSAT.lat,
  lng: t.lng ?? PUSAT.lng,
  valid: false,
  koordinat_sementara: t.lat === null,
  deskripsi: g.deskripsi, bahan: g.bahan, teknik: g.teknik, cerita: g.cerita,
  status: g.status, sumber: g.sumber, harga: g.harga,
  catatan: t.catatan || "",
  narasumber: "", tanggal_wawancara: "",
  foto: "foto/" + g.id + "-" + (i + 1) + ".jpg", video: ""
})));

// WARNA kategori: "Makanan berkuah", "Olahan ikan asin / oleh-oleh", "Olahan ikan / oleh-oleh",
// "Makanan bakar / sate", "Makanan olahan kerang", "Makanan nasi", "Jajanan tradisional"
