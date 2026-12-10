function jalankan(GASTRONOMI) {
  var $ = function (s) { return document.querySelector(s); };
  if (!window.maplibregl) {
    document.getElementById("peta").innerHTML = '<p style="padding:40px;font-family:sans-serif;color:#fff">Peta tidak dapat dimuat. Periksa koneksi internet lalu muat ulang halaman.</p>';
    return;
  }
  var esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  };
  var grup = function (g) { return GRUP[g.kategori] || { label: g.kategori, warna: "#0b3c49" }; };
  var palet = ["#3a86c8", "#c85aa0", "#d9a441", "#4cae8a", "#9a6bd1", "#cf6a4c"];
  GASTRONOMI.forEach(function (g) {
    if (!GRUP[g.kategori]) GRUP[g.kategori] = { label: g.kategori, warna: palet[Object.keys(GRUP).length % palet.length] };
  });
  var kecil = window.matchMedia("(max-width:900px) and (min-height:600px)");
  var kurang = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* Posisi tampil. Titik tanpa koordinat disebar di sekitar pusat agar bisa diklik.
     Dua titik dengan koordinat sama digeser sangat tipis (±20 m). Rute memakai koordinat asli. */
  var pakai = {}, nSem = 0, iSem = 0, semuaTitik = [];
  GASTRONOMI.forEach(function (g) { g.titik.forEach(function (t) { if (t.lat == null) nSem++; }); });
  GASTRONOMI.forEach(function (g) {
    g.titik.forEach(function (t) {
      t.sementara = t.lat == null;
      if (t.sementara) {
        var a = 2 * Math.PI * (iSem++) / Math.max(nSem, 1);
        t.tl = PUSAT.lat + 0.004 * Math.sin(a); t.tg = PUSAT.lng + 0.004 * Math.cos(a);
      } else {
        var k = t.lat.toFixed(5) + "," + t.lng.toFixed(5), n = pakai[k] || 0;
        pakai[k] = n + 1; t.tl = t.lat + n * 0.0002; t.tg = t.lng + n * 0.0002;
      }
      semuaTitik.push({ g: g, t: t });
    });
  });

  /* Globe satelit. Semua sumber tile gratis tanpa API key. */
  var peta;
  try {
    peta = new maplibregl.Map({
      container: "peta",
      center: [112, -3], zoom: 1.5, maxPitch: 75,
      attributionControl: { compact: true },
      style: {
        version: 8,
        projection: { type: "globe" },
        sky: { "atmosphere-blend": ["interpolate", ["linear"], ["zoom"], 0, 1, 5, 1, 7, 0] },
        sources: {
          citra: { type: "raster", tileSize: 256, maxzoom: 18, attribution: "Tiles &copy; Esri, Maxar, Earthstar Geographics",
            tiles: ["https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"] },
          label: { type: "raster", tileSize: 256, maxzoom: 17,
            tiles: ["https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}"] },
          jalan: { type: "raster", tileSize: 256, maxzoom: 19, attribution: "&copy; kontributor OpenStreetMap",
            tiles: ["https://tile.openstreetmap.org/{z}/{x}/{y}.png"] }
        },
        layers: [
          { id: "latar", type: "background", paint: { "background-color": "#02070b" } },
          { id: "jalan", type: "raster", source: "jalan", layout: { visibility: "none" } },
          { id: "citra", type: "raster", source: "citra" },
          { id: "label", type: "raster", source: "label" }
        ]
      }
    });
  } catch (e) {
    document.getElementById("peta").innerHTML = '<p style="padding:40px;font-family:sans-serif;color:#fff">Peramban Anda tidak mendukung WebGL, sehingga globe tidak dapat ditampilkan.</p>';
    return;
  }
  peta.on("style.load", function () { try { peta.setProjection({ type: "globe" }); } catch (e) {} });

  function pad() {
    var p = $("#panel"), d = $("#detail");
    if (kecil.matches) return { top: 70, bottom: p.offsetHeight + 30, left: 30, right: 30 };
    return { top: 60, bottom: 60, left: p.offsetWidth + 50, right: d.offsetWidth + 50 };
  }

  /* Kontrol pilihan peta dasar */
  var tombolDasar = [];
  function setDasar(d) {
    peta.setLayoutProperty("citra", "visibility", d === "citra" ? "visible" : "none");
    peta.setLayoutProperty("label", "visibility", d === "citra" ? "visible" : "none");
    peta.setLayoutProperty("jalan", "visibility", d === "jalan" ? "visible" : "none");
    tombolDasar.forEach(function (x) { x[1].setAttribute("aria-pressed", x[0] === d); });
  }
  function KontrolDasar() {}
  KontrolDasar.prototype.onAdd = function () {
    var w = document.createElement("div"); w.className = "maplibregl-ctrl dasar";
    [["citra", "Satelit"], ["jalan", "Peta"]].forEach(function (x) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "neu"; b.textContent = x[1]; b.setAttribute("aria-pressed", x[0] === "citra");
      b.onclick = function () { setDasar(x[0]); };
      tombolDasar.push([x[0], b]); w.appendChild(b);
    });
    this.w = w; return w;
  };
  KontrolDasar.prototype.onRemove = function () { this.w.remove(); };

  var semuaMarker = [], aktifId = null, filter = "Semua";
  function segarkanPin() {
    semuaMarker.forEach(function (o) { o.e.classList.toggle("aktif", o.g.id === aktifId); });
  }

  /* Filter kategori */
  var wadah = $("#chips"), sudah = {};
  ["Semua"].concat(Object.keys(GRUP).map(function (k) { return GRUP[k].label; })).forEach(function (lbl) {
    if (sudah[lbl]) return; sudah[lbl] = 1;
    var warna = Object.keys(GRUP).map(function (k) { return GRUP[k]; }).filter(function (x) { return x.label === lbl; })[0];
    var b = document.createElement("button");
    b.type = "button"; b.className = "neu"; b.setAttribute("aria-pressed", lbl === "Semua");
    b.innerHTML = (warna ? '<i style="--c:' + warna.warna + '"></i>' : "") + esc(lbl);
    b.onclick = function () {
      filter = lbl;
      Array.prototype.forEach.call(wadah.children, function (x) { x.setAttribute("aria-pressed", x === b); });
      tampilkan();
    };
    wadah.appendChild(b);
  });

  function tampilkan() {
    var q = $("#cari").value.trim().toLowerCase();
    var hasil = GASTRONOMI.filter(function (g) {
      var teks = [g.nama, g.deskripsi, g.bahan, g.kategori].concat(g.titik.map(function (t) {
        return [t.nama, t.kecamatan, t.alamat].join(" ");
      })).join(" ").toLowerCase();
      return (filter === "Semua" || grup(g).label === filter) && teks.indexOf(q) > -1;
    });
    semuaMarker.forEach(function (o) { o.m.remove(); }); semuaMarker = [];
    var daftar = $("#daftar"), jumlahTitik = 0;
    daftar.innerHTML = "";
    hasil.forEach(function (g) {
      g.titik.forEach(function (t) {
        var e = document.createElement("div");
        e.className = "pin" + (t.sementara ? " sementara" : "") + (g.id === aktifId ? " aktif" : "");
        e.innerHTML = '<span style="--c:' + grup(g).warna + '"></span>';
        e.title = t.nama; e.tabIndex = 0; e.setAttribute("role", "button"); e.setAttribute("aria-label", t.nama);
        e.addEventListener("click", function (ev) { ev.stopPropagation(); pilih(g, false); });
        e.addEventListener("keydown", function (ev) { if (ev.key === "Enter") pilih(g, false); });
        var m = new maplibregl.Marker({ element: e }).setLngLat([t.tg, t.tl]).addTo(peta);
        semuaMarker.push({ m: m, e: e, g: g, t: t }); jumlahTitik++;
      });
      var li = document.createElement("li");
      li.innerHTML = '<button type="button" class="neu"><span class="dot" style="--c:' + grup(g).warna + '">' +
        esc(g.nama.charAt(0)) + "</span><span><strong>" + esc(g.nama) + "</strong><small>" +
        esc(grup(g).label) + ", " + g.titik.length + " lokasi</small></span></button>";
      li.firstChild.onclick = function () { pilih(g, true); };
      pasangFoto(li.querySelector(".dot"), ikonUrls(g));
      daftar.appendChild(li);
    });
    if (!hasil.length) daftar.innerHTML = '<li class="kosong">Tidak ada hasil. Ubah kata kunci atau filter.</li>';
    $("#hitung").textContent = hasil.length + " gastronomi, " + jumlahTitik + " lokasi";
  }

  function pilih(g, terbang) {
    aktifId = g.id; segarkanPin();
    if (terbang) {
      var nyata = g.titik.filter(function (t) { return !t.sementara; });
      var o = { padding: pad(), duration: kurang.matches ? 0 : 1800 };
      if (nyata.length > 1) {
        var b = new maplibregl.LngLatBounds();
        nyata.forEach(function (t) { b.extend([t.tg, t.tl]); });
        o.maxZoom = 15; peta.fitBounds(b, o);
      } else {
        o.center = nyata.length ? [nyata[0].tg, nyata[0].tl] : [PUSAT.lng, PUSAT.lat];
        o.zoom = nyata.length ? 15 : 12; peta.flyTo(o);
      }
    }
    detail(g);
  }

  /* Foto: menerima tautan Google Drive, tautan gambar langsung, atau nama berkas di folder foto/.
     Beberapa alamat dicoba berurutan sampai ada yang berhasil dimuat. */
  function daftarFoto(u, w) {
    u = (u || "").trim();
    if (!u) return [];
    var m = u.match(/drive\.google\.com\/file\/d\/([\w-]+)/) ||
      u.match(/drive\.google\.com\/(?:open|uc|thumbnail)\?[^#]*id=([\w-]+)/) ||
      u.match(/docs\.google\.com\/uc\?[^#]*id=([\w-]+)/) || u.match(/lh3\.googleusercontent\.com\/d\/([\w-]+)/);
    if (m) return ["https://lh3.googleusercontent.com/d/" + m[1] + "=w" + w,
      "https://drive.google.com/thumbnail?id=" + m[1] + "&sz=w" + w,
      "https://drive.google.com/uc?export=view&id=" + m[1]];
    if (!/^(https?:)?\/\//.test(u) && u.indexOf("/") < 0) return ["foto/" + u];
    return [u];
  }
  function ikonUrls(g) {
    return daftarFoto(g.foto_ikon, 160).concat(daftarFoto(g.foto, 160), ["foto/" + g.id + "-ikon.jpg", "foto/" + g.id + "-1.jpg"]);
  }
  var cacheFoto = {};
  function cariFoto(daftar, cb) {
    var k = daftar.join("|"), i = 0;
    if (k in cacheFoto) { if (cacheFoto[k]) cb(cacheFoto[k]); return; }
    (function coba() {
      if (i >= daftar.length) { cacheFoto[k] = ""; return; }
      var im = new Image();
      im.referrerPolicy = "no-referrer";
      im.onload = function () { cacheFoto[k] = daftar[i]; cb(daftar[i]); };
      im.onerror = function () { i++; coba(); };
      im.src = daftar[i];
    })();
  }
  function pasangFoto(wadah, urls) {
    cariFoto(urls, function (u) {
      if (wadah.isConnected === false) return;
      var im = document.createElement("img");
      im.alt = ""; im.referrerPolicy = "no-referrer"; im.src = u;
      wadah.textContent = ""; wadah.appendChild(im); wadah.classList.add("berfoto");
    });
  }

  function bagian(judul, isi) { return isi ? "<h3>" + judul + "</h3><p>" + esc(isi) + "</p>" : ""; }

  function detail(g) {
    var koord = function (t) {
      return t.sementara ? "Koordinat belum ada, penanda sementara" :
        (t.valid ? "Koordinat hasil survei GPS" : "Koordinat perkiraan dari Google Maps");
    };
    var lokasi = g.titik.map(function (t, i) {
      var rute = "https://www.google.com/maps/dir/?api=1&destination=" + t.lat + "," + t.lng;
      return "<li><strong>" + esc(t.nama) + "</strong><small>" + esc([t.alamat, t.kecamatan].filter(Boolean).join(", ")) + "</small>" +
        '<small class="koord">' + koord(t) + "</small>" +
        (t.catatan ? '<small class="catatan">' + esc(t.catatan) + "</small>" : "") +
        '<div class="baris"><button type="button" class="neu lihat" data-i="' + i + '">Lihat di peta</button>' +
        (t.sementara ? "" : '<a class="neu" href="' + rute + '" target="_blank" rel="noopener">Rute</a>') + "</div></li>";
    }).join("");

    $("#detail").innerHTML =
      '<button id="tutupDetail" class="neu" type="button" aria-label="Tutup detail">&times;</button>' +
      '<div class="foto" style="--c:' + grup(g).warna + '">' + esc(g.nama.charAt(0)) + "</div>" +
      '<div class="isi"><h2>' + esc(g.nama) + "</h2>" +
      '<div class="lencana"><span>' + esc(g.kategori) + "</span>" + (g.harga ? "<span>" + esc(g.harga) + "</span>" : "") + "</div>" +
      bagian("Tentang hidangan", g.deskripsi) + bagian("Bahan", g.bahan) + bagian("Teknik pembuatan", g.teknik) +
      bagian("Cerita budaya", g.cerita) + bagian("Status", g.status) +
      '<h3>Lokasi (' + g.titik.length + ')</h3><ul class="lokasi">' + lokasi + "</ul>" +
      bagian("Sumber data", g.sumber) + "</div>";

    $("#tutupDetail").onclick = tutupDetail;
    Array.prototype.forEach.call(document.querySelectorAll(".lihat"), function (b) {
      b.onclick = function () {
        var t = g.titik[+b.getAttribute("data-i")];
        peta.flyTo({ center: [t.tg, t.tl], zoom: t.sementara ? 13 : 17, padding: pad(), duration: kurang.matches ? 0 : 1500 });
        if (kecil.matches) tutupDetail();
      };
    });
    pasangFoto($("#detail .foto"), daftarFoto(g.foto, 1200).concat(["foto/" + g.id + "-1.jpg"]));
    $("#detail").setAttribute("aria-hidden", "false");
    $("#detail").scrollTop = 0;
    document.body.classList.add("buka");
  }

  function tutupDetail() {
    aktifId = null; segarkanPin();
    document.body.classList.remove("buka");
    $("#detail").setAttribute("aria-hidden", "true");
  }

  /* ===== Analisis: jarak dan buffer ===== */
  function jarak(a, b, c, d) {
    var r = Math.PI / 180, R = 6371000, p = (c - a) * r, q = (d - b) * r;
    var x = Math.sin(p / 2) * Math.sin(p / 2) + Math.cos(a * r) * Math.cos(c * r) * Math.sin(q / 2) * Math.sin(q / 2);
    return 2 * R * Math.asin(Math.sqrt(x));
  }
  function bar(obj) {
    var v = Object.keys(obj), maks = Math.max.apply(null, v.map(function (k) { return obj[k]; }));
    return v.map(function (k) {
      return '<div class="bar"><span>' + esc(k) + '</span><i style="width:' + (obj[k] / maks * 100) + '%"></i><b>' + obj[k] + "</b></div>";
    }).join("");
  }
  var radiusAktif = 0;
  function lingkaran(lat, lng, r) {
    var pts = [], R = 6371000, d = 180 / Math.PI;
    for (var i = 0; i <= 64; i++) {
      var a = i / 64 * 2 * Math.PI;
      pts.push([lng + (r * Math.sin(a) / (R * Math.cos(lat / d))) * d, lat + (r * Math.cos(a) / R) * d]);
    }
    return { type: "Feature", geometry: { type: "Polygon", coordinates: [pts] } };
  }
  function toggleBuffer(r) {
    var sumber = peta.getSource("buffer");
    if (sumber) {
      if (r && r !== radiusAktif) {
        var f = lingkaran(PUSAT.lat, PUSAT.lng, r), c = f.geometry.coordinates[0], b = new maplibregl.LngLatBounds(c[0], c[0]);
        c.forEach(function (x) { b.extend(x); });
        sumber.setData(f); radiusAktif = r;
        peta.fitBounds(b, { padding: pad(), duration: kurang.matches ? 0 : 1200 });
      } else {
        sumber.setData({ type: "FeatureCollection", features: [] }); radiusAktif = 0;
      }
    }
    $("#info").close();
  }

  function tabTentang() {
    var kec = {}; semuaTitik.forEach(function (o) { kec[o.t.kecamatan] = 1; });
    return "<h2>" + esc(PROYEK.judul) + "</h2>" +
      PROYEK.paragraf.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") +
      "<p>Saat ini peta memuat " + GASTRONOMI.length + " gastronomi di " + semuaTitik.length + " lokasi pada " + Object.keys(kec).length + " kecamatan.</p>" +
      '<p class="pembuat">Dibuat oleh <strong>' + esc(PROYEK.pembuat) + "</strong></p>";
  }

  function tabAnalisis() {
    var nyata = semuaTitik.filter(function (o) { return !o.t.sementara; }), kec = {}, kat = {};
    semuaTitik.forEach(function (o) { kec[o.t.kecamatan] = (kec[o.t.kecamatan] || 0) + 1; });
    GASTRONOMI.forEach(function (g) { kat[grup(g).label] = (kat[grup(g).label] || 0) + 1; });
    var rad = [500, 1000, 3000];
    var baris = rad.map(function (r) {
      var n = nyata.filter(function (o) { return jarak(PUSAT.lat, PUSAT.lng, o.t.lat, o.t.lng) <= r; }).length;
      return "<tr><td>" + (r < 1000 ? r + " m" : r / 1000 + " km") + "</td><td>" + n + " dari " + nyata.length + "</td></tr>";
    }).join("");
    return "<h2>Analisis Keruangan</h2>" +
      '<div class="stat"><div><b>' + GASTRONOMI.length + "</b><span>gastronomi</span></div><div><b>" + semuaTitik.length +
      "</b><span>lokasi</span></div><div><b>" + nyata.length + "</b><span>berkoordinat</span></div><div><b>" +
      Object.keys(kec).length + "</b><span>kecamatan</span></div></div>" +
      "<h3>Sebaran lokasi per kecamatan</h3>" + bar(kec) + "<h3>Jumlah gastronomi per kategori</h3>" + bar(kat) +
      "<h3>Analisis buffer dari pusat Pangandaran</h3><p>Jumlah lokasi berkoordinat dalam radius tertentu dari titik acuan pusat Pangandaran.</p>" +
      "<table><tr><th>Radius</th><th>Lokasi di dalamnya</th></tr>" + baris + "</table>" +
      '<div class="rad">' + rad.map(function (r) { return '<button type="button" class="neu" data-r="' + r + '">Tampilkan ' + (r < 1000 ? r + " m" : r / 1000 + " km") + "</button>"; }).join("") +
      (radiusAktif ? '<button type="button" class="neu" data-r="0">Hapus lingkaran</button>' : "") + "</div>" +
      '<p class="kecil">Koordinat lokasi masih perkiraan dari Google Maps, dan titik tanpa koordinat tidak dihitung. Analisis kepadatan (KDE) dan jaringan jalan dikerjakan di QGIS setelah koordinat hasil survei GPS terkumpul.</p>';
  }

  function kotak(x, y, w, judul, f) {
    var h = 34 + f.length * 17, s = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12"/>' +
      '<text class="jd" x="' + (x + 12) + '" y="' + (y + 21) + '">' + judul + "</text>";
    f.forEach(function (t, i) { s += '<text class="fd" x="' + (x + 12) + '" y="' + (y + 44 + i * 17) + '">' + t + "</text>"; });
    return s;
  }
  function tabBasis() {
    var svg = '<svg class="erd" viewBox="0 0 680 350" role="img" aria-label="Diagram hubungan entitas basis data gastronomi">' +
      '<path class="gr" d="M240 60H200M440 60H490M340 207V250M440 290H490"/>' +
      kotak(240, 20, 200, "GASTRONOMI", ["id (PK)", "nama", "kategori", "deskripsi", "teknik", "cerita", "status", "harga", "sumber"]) +
      kotak(490, 20, 180, "LOKASI", ["id (PK)", "id_gastronomi (FK)", "nama_tempat", "kecamatan", "alamat", "lat", "lng", "koordinat_valid", "catatan"]) +
      kotak(10, 20, 190, "DOKUMENTASI", ["id (PK)", "id_gastronomi (FK)", "jenis", "file"]) +
      kotak(240, 250, 200, "RESEP_BAHAN", ["id_gastronomi (FK)", "id_bahan (FK)", "takaran"]) +
      kotak(490, 250, 180, "BAHAN", ["id (PK)", "nama_bahan"]) +
      '<text class="rel" x="204" y="52">N</text><text class="rel" x="228" y="52">1</text>' +
      '<text class="rel" x="444" y="52">1</text><text class="rel" x="478" y="52">N</text>' +
      '<text class="rel" x="346" y="224">1</text><text class="rel" x="346" y="244">N</text>' +
      '<text class="rel" x="444" y="282">N</text><text class="rel" x="478" y="282">1</text></svg>';
    return "<h2>Basis Data</h2><p>Rancangan basis data relasional gastronomi. Satu gastronomi memiliki banyak lokasi, banyak dokumentasi, dan banyak bahan melalui tabel penghubung.</p>" + svg +
      '<p class="kecil">Pada versi web ini data disimpan sebagai file JavaScript dan CSV (tabel GASTRONOMI dan LOKASI). Bahan masih berupa teks dan dinormalisasi ke tabel BAHAN saat dimigrasikan ke database.</p>';
  }

  function tabPanduan() {
    return "<h2>Panduan Penggunaan</h2><ol>" +
      "<li>Seret peta untuk memutar globe, cubit atau gulir untuk memperbesar, dan pilih Satelit atau Peta untuk berganti tampilan.</li>" +
      "<li>Ketik nama, bahan, atau kecamatan di kolom pencarian.</li>" +
      "<li>Pilih tombol kategori untuk menyaring gastronomi.</li>" +
      "<li>Klik gastronomi di daftar atau penanda di peta untuk membuka detail resep, cerita budaya, dan sumber.</li>" +
      "<li>Pada bagian Lokasi, tekan Lihat di peta untuk memperbesar titik, atau Rute untuk membuka Google Maps.</li>" +
      "<li>Penanda bergaris putus berarti koordinat belum ada dan posisinya hanya sementara.</li></ol>" +
      '<p class="kecil">Sumber data saat ini: ' + (window.SUMBER_AKTIF || "data cadangan") + ". Kolom foto terbaca pada " + GASTRONOMI.filter(function (g) { return g.foto; }).length + " dari " + GASTRONOMI.length + " gastronomi, kolom foto_ikon pada " + GASTRONOMI.filter(function (g) { return g.foto_ikon; }).length + ".</p>" +
      '<p class="kecil">Data berasal dari studi dokumentasi dan pengecekan silang sumber. Takaran dan langkah yang bertuliskan isi dari narasumber akan dilengkapi lewat wawancara.</p>';
  }

  var TAB = [["Tentang", tabTentang], ["Analisis", tabAnalisis], ["Basis data", tabBasis], ["Panduan", tabPanduan]];
  function bukaTab(i) {
    Array.prototype.forEach.call($("#tab").children, function (b, j) { b.setAttribute("aria-pressed", i === j); });
    $("#isiTab").innerHTML = TAB[i][1]();
    Array.prototype.forEach.call(document.querySelectorAll("#isiTab [data-r]"), function (b) {
      b.onclick = function () { toggleBuffer(+b.getAttribute("data-r")); };
    });
  }
  TAB.forEach(function (t, i) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "neu"; b.textContent = t[0];
    b.onclick = function () { bukaTab(i); };
    $("#tab").appendChild(b);
  });
  $("#btnTentang").onclick = function () { bukaTab(0); $("#info").showModal(); };
  $("#tutup").onclick = function () { $("#info").close(); };
  $("#cari").addEventListener("input", tampilkan);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") tutupDetail(); });
  $("#gagang").onclick = function () {
    var r = $("#panel").classList.toggle("ringkas");
    document.body.classList.toggle("ringkas", r);
    $("#gagang").setAttribute("aria-expanded", !r);
  };
  tampilkan();

  peta.addControl(new maplibregl.NavigationControl({ visualizePitch: true }), "bottom-right");
  if (maplibregl.GlobeControl) peta.addControl(new maplibregl.GlobeControl(), "bottom-right");
  peta.addControl(new KontrolDasar(), "bottom-right");

  peta.on("load", function () {
    peta.addSource("buffer", { type: "geojson", data: { type: "FeatureCollection", features: [] } });
    peta.addLayer({ id: "buffer-isi", type: "fill", source: "buffer", paint: { "fill-color": "#35b3a4", "fill-opacity": 0.2 } });
    peta.addLayer({ id: "buffer-garis", type: "line", source: "buffer", paint: { "line-color": "#f0b24a", "line-width": 2, "line-dasharray": [2, 2] } });
    /* Pembukaan ala globe: dari angkasa turun ke Pangandaran */
    var b = new maplibregl.LngLatBounds();
    semuaTitik.forEach(function (o) { b.extend([o.t.tg, o.t.tl]); });
    peta.fitBounds(b, { padding: pad(), maxZoom: 11.5, duration: kurang.matches ? 0 : 6000 });
  });
}

(function () {
  var s = window.SUMBER_DATA || {};
  window.SUMBER_AKTIF = "data cadangan (js/data.js)";

  /* Pembaca CSV sederhana: mendukung tanda kutip, koma, dan baris baru di dalam sel */
  function csv(t) {
    var baris = [], r = [], c = "", q = false;
    for (var i = 0; i < t.length; i++) {
      var ch = t[i];
      if (q) {
        if (ch === '"') { if (t[i + 1] === '"') { c += '"'; i++; } else q = false; } else c += ch;
      } else if (ch === '"') q = true;
      else if (ch === ",") { r.push(c); c = ""; }
      else if (ch === "\n" || ch === "\r") {
        if (ch === "\r" && t[i + 1] === "\n") i++;
        r.push(c); c = ""; baris.push(r); r = [];
      } else c += ch;
    }
    if (c !== "" || r.length) { r.push(c); baris.push(r); }
    var h = baris.shift().map(function (x) { return x.trim().toLowerCase().replace(/^\ufeff/, ""); });
    return baris.filter(function (b) { return b.some(function (x) { return x.trim() !== ""; }); }).map(function (b) {
      var o = {}; h.forEach(function (k, i) { o[k] = (b[i] || "").trim(); }); return o;
    });
  }
  function angka(v) { var n = parseFloat(String(v || "").replace(",", ".")); return isNaN(n) ? null : n; }
  function susun(g, l) {
    var indeks = {}, daftar = g.filter(function (r) { return r.id && r.nama; }).map(function (r) {
      var o = { id: r.id, nama: r.nama, kategori: r.kategori || "Lainnya", deskripsi: r.deskripsi, bahan: r.bahan, teknik: r.teknik,
        cerita: r.cerita, status: r.status, sumber: r.sumber, harga: r.harga, foto: r.foto, foto_ikon: r.foto_ikon, titik: [] };
      indeks[r.id] = o; return o;
    });
    l.forEach(function (r) {
      var o = indeks[r.id_gastronomi]; if (!o) return;
      o.titik.push({ nama: r.nama_tempat, kecamatan: r.kecamatan, alamat: r.alamat, lat: angka(r.lat), lng: angka(r.lng),
        valid: /^(ya|y|true|1|benar)$/i.test(r.valid || ""), catatan: r.catatan });
    });
    return daftar.filter(function (o) { return o.titik.length; });
  }
  function ambil(u) {
    return fetch(u + (u.indexOf("?") > -1 ? "&" : "?") + "t=" + Date.now()).then(function (r) {
      if (!r.ok) throw new Error("HTTP " + r.status); return r.text();
    }).then(csv);
  }

  if (!s.gastronomi || !s.lokasi || !window.fetch) { jalankan(GASTRONOMI); return; }
  var h = document.getElementById("hitung"); if (h) h.textContent = "Memuat data...";
  var batas = new Promise(function (_, tolak) { setTimeout(function () { tolak(new Error("waktu habis")); }, 10000); });
  Promise.race([Promise.all([ambil(s.gastronomi), ambil(s.lokasi)]), batas]).then(function (x) {
    var d = susun(x[0], x[1]);
    if (!d.length) throw new Error("data kosong");
    window.SUMBER_AKTIF = "Google Sheets"; jalankan(d);
  }).catch(function (e) {
    console.warn("Google Sheets gagal dimuat, memakai data cadangan:", e); jalankan(GASTRONOMI);
  });
})();
