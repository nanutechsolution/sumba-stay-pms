/* SumbaStay PMS — konfigurasi aplikasi (engine generik: ../../_template/app.js).
   Tanggal seed reservasi/housekeeping dibuat relatif terhadap hari ini (rel)
   agar demo selalu relevan saat pertama kali dibuka atau di-reset. */
function rel(n) {
  var d = new Date();
  d.setDate(d.getDate() + n);
  return d.toISOString().slice(0, 10);
}
function rowsOf(state, key) {
  return (state && state.collections && state.collections[key]) || [];
}

window.APP_CONFIG = {
  slug: "sumba-stay-pms",
  name: "SumbaStay PMS",
  tagline: "PMS Villa & Hotel — Sumba",
  description: "Kelola kamar villa/hotel, reservasi, tamu, dan housekeeping untuk villa & hotel di Sumba — demo offline, data tersimpan lokal di browser.",
  intro: "SumbaStay PMS membantu villa dan hotel kecil di Sumba mencatat ketersediaan kamar, reservasi dari OTA maupun WhatsApp langsung, profil tamu, dan tugas housekeeping dalam satu tempat. Dashboard menampilkan okupansi hari ini, check-in/check-out hari ini, pembayaran yang belum lunas, dan pendapatan per sumber reservasi.",
  chartTitle: "Pendapatan Reservasi per Sumber",
  accent: "#0f766e",
  accentDark: "#115e59",
  storageKey: "sumba-stay-v1",
  profile: {
    business: "Villa Mandorak Indah",
    owner: "Debora Umbu Rambu",
    phone: "0812-3456-7890",
    email: "reservasi@villamandorakindah.id",
    address: "Jl. Pantai Mandorak, Desa Lokory, Kecamatan Kodi Bangedo, Sumba Barat Daya, Nusa Tenggara Timur"
  },
  collections: [
    {
      key: "rooms",
      title: "Kamar & Villa",
      icon: "K",
      desc: "Inventaris kamar/villa: tipe, harga per malam, status siap jual, dan fasilitas.",
      fields: [
        { name: "nama", label: "Nama Kamar/Villa", type: "text", required: true },
        { name: "tipe", label: "Tipe", type: "select", options: ["Standard", "Deluxe", "Suite", "Villa 2 Kamar"] },
        { name: "harga", label: "Harga per Malam", type: "money" },
        { name: "status", label: "Status", type: "select", options: ["Aktif", "Maintenance", "Nonaktif"] },
        { name: "fasilitas", label: "Fasilitas", type: "textarea" },
        { name: "catatan", label: "Catatan", type: "textarea" }
      ],
      seed: [
        { id: "room-1", nama: "Villa Mandorak Sea View", tipe: "Villa 2 Kamar", harga: 3500000, status: "Aktif", fasilitas: "2 kamar tidur ber-AC, kolam pribadi, dapur, Wi-Fi Starlink, sarapan untuk 4 orang, gazebo sunset Mandorak.", catatan: "Unit unggulan dekat Pantai Mandorak. Prioritas untuk tamu keluarga dan honeymoon." },
        { id: "room-2", nama: "Nihiwatu Ocean Villa", tipe: "Villa 2 Kamar", harga: 2950000, status: "Aktif", fasilitas: "2 kamar tidur ber-AC, teras menghadap laut, bathtub, Wi-Fi, sarapan, akses jalan kaki ke area surf Nihiwatu.", catatan: "Populer untuk peselancar dan wisatawan asing pada musim ombak Mei–September." },
        { id: "room-3", nama: "Kamar Weekuri Lagoon", tipe: "Deluxe", harga: 1250000, status: "Aktif", fasilitas: "AC, tempat tidur king, kamar mandi air panas, balkon laguna, Wi-Fi, sarapan.", catatan: "Favorit tamu yang ingin berenang di Weekuri Blue Lagoon saat air pasang." },
        { id: "room-4", nama: "Suite Watumbela Hillside", tipe: "Suite", harga: 980000, status: "Maintenance", fasilitas: "Suite ber-AC dengan ruang duduk, bathtub, balkon bukit, Wi-Fi, sarapan.", catatan: "Sedang perbaikan keran shower dan pengecatan ulang. Target selesai besok, jangan dijual sebelum dinyatakan bersih oleh housekeeping." },
        { id: "room-5", nama: "Standard Room Waingapu City", tipe: "Standard", harga: 450000, status: "Aktif", fasilitas: "AC, tempat tidur double, kamar mandi dalam, Wi-Fi, parkir, sarapan sederhana.", catatan: "Praktis untuk transit satu malam dekat Kota Waingapu dan bandara sebelum tur ke Sumba Barat." }
      ]
    },
    {
      key: "reservations",
      title: "Reservasi",
      icon: "R",
      desc: "Buku reservasi: tamu, kamar, sumber booking, tanggal menginap, total bayar, dan status pembayaran.",
      fields: [
        { name: "tamu", label: "Nama Tamu", type: "text", required: true },
        { name: "kontak", label: "Kontak / WhatsApp", type: "tel" },
        { name: "kamar", label: "Kamar/Villa", type: "text", required: true },
        { name: "sumber", label: "Sumber Reservasi", type: "select", options: ["Booking.com", "Agoda", "Direct WhatsApp", "Traveloka", "Walk-in"] },
        { name: "checkin", label: "Check-in", type: "date" },
        { name: "checkout", label: "Check-out", type: "date" },
        { name: "total_bayar", label: "Total Bayar", type: "money" },
        { name: "pembayaran", label: "Pembayaran", type: "select", options: ["Lunas", "DP Belum Lunas", "Belum Bayar"] },
        { name: "status", label: "Status", type: "select", options: ["Menginap", "Reservasi", "Selesai", "Batal"] },
        { name: "catatan", label: "Catatan", type: "textarea" }
      ],
      seed: [
        { id: "res-1", tamu: "Sinta Maharani", kontak: "0812-3456-7891", kamar: "Villa Mandorak Sea View", sumber: "Booking.com", checkin: rel(-2), checkout: rel(0), total_bayar: 7000000, pembayaran: "DP Belum Lunas", status: "Menginap", catatan: "2 malam. DP Rp3.500.000 sudah masuk via transfer. Checkout hari ini pukul 12.00 — siapkan tagihan pelunasan dan tawarkan tur Weekuri sebelum flight." },
        { id: "res-2", tamu: "James Whitfield", kontak: "0812-3456-7892", kamar: "Nihiwatu Ocean Villa", sumber: "Agoda", checkin: rel(-1), checkout: rel(2), total_bayar: 8850000, pembayaran: "Lunas", status: "Menginap", catatan: "Tamu Australia, 3 malam sambil menunggu swell Nihiwatu. Minta sarapan lebih awal dan info pasang Weekuri." },
        { id: "res-3", tamu: "Budi Santoso & Keluarga", kontak: "0813-3456-7893", kamar: "Kamar Weekuri Lagoon", sumber: "Direct WhatsApp", checkin: rel(0), checkout: rel(3), total_bayar: 3750000, pembayaran: "DP Belum Lunas", status: "Reservasi", catatan: "Check-in hari ini. Keluarga dengan 1 anak — siapkan extra bed dan kursi bayi. DP Rp1.500.000 diterima via QRIS." },
        { id: "res-4", tamu: "Elena Fischer", kontak: "0813-3456-7894", kamar: "Suite Watumbela Hillside", sumber: "Booking.com", checkin: rel(2), checkout: rel(5), total_bayar: 2940000, pembayaran: "Belum Bayar", status: "Reservasi", catatan: "Tamu Jerman, 3 malam. Suite harus selesai maintenance sebelum check-in. Konfirmasi penjemputan bandara Waingapu." },
        { id: "res-5", tamu: "Rizky Pratama", kontak: "0812-3456-7895", kamar: "Standard Room Waingapu City", sumber: "Traveloka", checkin: rel(-5), checkout: rel(-2), total_bayar: 1350000, pembayaran: "Lunas", status: "Selesai", catatan: "Transit 3 malam untuk urusan dinas di Waingapu. Sudah check-out dan pembayaran lunas." },
        { id: "res-6", tamu: "Keluarga Hartono", kontak: "0812-3456-7896", kamar: "Villa Mandorak Sea View", sumber: "Direct WhatsApp", checkin: rel(1), checkout: rel(2), total_bayar: 3500000, pembayaran: "Belum Bayar", status: "Reservasi", catatan: "Repeat guest, 1 malam transit. Minta penjemputan di Bandara Waingapu dan late check-in karena penerbangan sore." }
      ]
    },
    {
      key: "guests",
      title: "Tamu",
      icon: "G",
      desc: "Data tamu dan preferensi agar layanan bisa dipersonalisasi dan tamu repeat mudah dikenali.",
      fields: [
        { name: "nama", label: "Nama Tamu", type: "text", required: true },
        { name: "kontak", label: "Kontak / WhatsApp", type: "tel" },
        { name: "email", label: "Email", type: "email" },
        { name: "asal", label: "Asal", type: "text" },
        { name: "preferensi", label: "Preferensi & Catatan", type: "textarea" }
      ],
      seed: [
        { id: "guest-1", nama: "Sinta Maharani", kontak: "0812-3456-7891", email: "sinta.maharani@example.com", asal: "Jakarta", preferensi: "Suka kamar menghadap laut dan sarapan lokal (ubi rebus, kopi Sumba). Ulang tahun pernikahan — beri dekorasi bunga sederhana di villa." },
        { id: "guest-2", nama: "James Whitfield", kontak: "0812-3456-7892", email: "james.whitfield@example.com", asal: "Sydney, Australia", preferensi: "Peselancar. Butuh info swell harian, papan surf disimpan di teras, sarapan pukul 06.00. Pembayaran kartu via OTA lunas." },
        { id: "guest-3", nama: "Budi Santoso & Keluarga", kontak: "0813-3456-7893", email: "budi.santoso@example.com", asal: "Surabaya", preferensi: "Bepergian dengan anak usia 5 tahun. Extra bed, menu anak pedas rendah, dan jadwal tur Weekuri mengikuti jam pasang." },
        { id: "guest-4", nama: "Elena Fischer", kontak: "0813-3456-7894", email: "elena.fischer@example.com", asal: "München, Jerman", preferensi: "Vegetarian. Minat tenun ikat dan kunjungan ke desa adat. Komunikasi via email/WhatsApp dalam Bahasa Inggris." }
      ]
    },
    {
      key: "housekeeping",
      title: "Housekeeping",
      icon: "H",
      desc: "Jadwal kebersihan kamar: petugas, tanggal pengerjaan, status bersih/kotor/maintenance, dan catatan.",
      fields: [
        { name: "kamar", label: "Kamar/Villa", type: "text" },
        { name: "tanggal", label: "Tanggal", type: "date" },
        { name: "petugas", label: "Petugas", type: "text" },
        { name: "status", label: "Status", type: "select", options: ["Bersih", "Sedang Dibersihkan", "Kotor", "Maintenance"] },
        { name: "catatan", label: "Catatan", type: "textarea" }
      ],
      seed: [
        { id: "hk-1", kamar: "Villa Mandorak Sea View", tanggal: rel(0), petugas: "Maria Lete", status: "Kotor", catatan: "Checkout Sinta Maharani hari ini. Ganti linen dan handuk, vakum, isi ulang amenitas, cek kolam pribadi sebelum Keluarga Hartono check-in besok." },
        { id: "hk-2", kamar: "Kamar Weekuri Lagoon", tanggal: rel(0), petugas: "Yosep Umbu", status: "Sedang Dibersihkan", catatan: "Persiapan check-in Keluarga Budi Santoso hari ini. Pasang extra bed anak dan cek air panas." },
        { id: "hk-3", kamar: "Nihiwatu Ocean Villa", tanggal: rel(-1), petugas: "Yosep Umbu", status: "Bersih", catatan: "Stay-over cleaning untuk James Whitfield. Ganti handuk pantai, bersihkan teras dari pasir, dan isi ulang air mineral." },
        { id: "hk-4", kamar: "Suite Watumbela Hillside", tanggal: rel(1), petugas: "Petrus Rambu", status: "Maintenance", catatan: "Perbaikan keran shower dan pengecatan ulang. Jangan serahkan kunci ke tamu sebelum selesai dan dinyatakan bersih." }
      ]
    }
  ],
  integrations: [
    {
      name: "Beds24",
      category: "Channel Manager & PMS",
      desc: "Channel manager untuk menyinkronkan ketersediaan dan harga ke Booking.com, Agoda, dan Traveloka sekaligus. Relevan untuk villa di Sumba yang mengandalkan OTA internasional tanpa risiko double booking saat tamu asing memesan dari zona waktu jauh.",
      steps: [
        "Buat properti Villa Mandorak Indah di Beds24, lalu daftarkan tiap kamar/villa beserta harga per malam dalam Rupiah.",
        "Hubungkan kanal Booking.com, Agoda, dan Traveloka melalui menu Channel Manager agar stok kamar tersinkron otomatis.",
        "Tetapkan aturan musim ramai (Juni–September, libur akhir tahun, Semana Santa) dan musim sepi khusus Sumba.",
        "Uji satu reservasi sandbox dari OTA, pastikan masuk ke kalender dan tidak bentrok dengan reservasi Direct WhatsApp.",
        "Simpan Property ID/API key hanya di server backend saat produksi — di demo ini cukup tandai statusnya, nilai tersimpan lokal."
      ],
      url: "https://beds24.com",
      keyLabel: "Property ID / API Key Beds24 (demo — tersimpan lokal hanya di browser ini)"
    },
    {
      name: "Cloudbeds",
      category: "PMS & Channel Manager",
      desc: "PMS berbasis cloud dengan channel manager dan modul housekeeping untuk hotel yang berkembang. Cocok sebagai jalur naik kelas ketika villa di Sumba menambah unit, staf resepsionis, dan perlu laporan okupansi lintas properti.",
      steps: [
        "Daftar properti di Cloudbeds dan impor data kamar/villa dari menu Rooms & Rates.",
        "Aktifkan channel Booking.com dan Agoda, lalu impor reservasi yang ada agar tidak ada kamar yang terdaftar ganda.",
        "Atur peran staf: resepsionis untuk reservasi, housekeeping untuk status kamar, owner untuk laporan.",
        "Jalankan mode training selama satu musim rendah untuk melatih tim sebelum beralih penuh.",
        "Catat API key di backend produksi; pada demo ini keyLabel hanya penanda dan tersimpan lokal di browser."
      ],
      url: "https://cloudbeds.com",
      keyLabel: "API Key Cloudbeds (demo — tersimpan lokal hanya di browser ini)"
    },
    {
      name: "Xendit",
      category: "Payment Gateway",
      desc: "Payment gateway Indonesia untuk menerima QRIS, virtual account bank lokal, e-wallet, dan kartu secara aman. Membantu villa di Sumba menagih DP reservasi OTA dan tamu asing tanpa menunggu transfer manual berhari-hari.",
      steps: [
        "Verifikasi akun usaha di Xendit dengan KTP penanggung jawab, NPWP bila ada, dan rekening bank operasional.",
        "Aktifkan kanal QRIS dan virtual account bank lokal (BCA/Mandiri/BRI) yang paling mudah dipakai tamu domestik.",
        "Buat tautan pembayaran/invoice per reservasi dan cantumkan masa berlaku DP, misalnya 24 jam.",
        "Atur webhook di server backend agar status pembayaran otomatis berubah menjadi Lunas saat dana masuk.",
        "Jangan menanam secret key di aplikasi publik — di demo ini key hanya penanda dan tersimpan lokal."
      ],
      url: "https://www.xendit.co",
      keyLabel: "Public Key / ID Merchant Xendit (demo — tersimpan lokal hanya di browser ini)"
    },
    {
      name: "Qontak",
      category: "CRM & WhatsApp Business",
      desc: "CRM dan WhatsApp Business API untuk mengelola chat reservasi, broadcast promo musim sepi, dan pengingat check-in secara terpusat. Sangat relevan di Sumba karena banyak reservasi Direct WhatsApp datang dari calon tamu yang belum berani pesan lewat OTA.",
      steps: [
        "Daftarkan nomor WhatsApp usaha villa ke Qontak dan verifikasi untuk WhatsApp Business API.",
        "Buat pipeline sederhana: Chat Baru → Kirim Penawaran → DP → Reservasi Terkonfirmasi → Menginap.",
        "Siapkan template pesan Bahasa Indonesia dan Inggris untuk pengingat check-in, checkout, dan ulasan.",
        "Hubungkan nomor staf agar chat tidak hilang saat resepsionis berganti shift.",
        "Simpan token API di backend saat produksi; di demo ini cukup isi keyLabel sebagai penanda lokal."
      ],
      url: "https://qontak.com",
      keyLabel: "Token / User ID Qontak (demo — tersimpan lokal hanya di browser ini)"
    },
    {
      name: "Google Business Profile",
      category: "Listing & Ulasan Google",
      desc: "Profil bisnis di Google Maps dan Penelusuran agar villa/hotel mudah ditemukan wisatawan yang mencari penginapan di Mandorak, Weekuri, atau Waingapu. Ulasan Google yang terkelola baik sangat berpengaruh untuk properti kecil di luar kota besar.",
      steps: [
        "Buat profil di Google Business Profile dengan nama usaha, kategori hotel/villa, dan titik pin yang akurat.",
        "Lengkapi foto asli Mandorak/Weekuri, harga per malam, jam check-in, fasilitas, dan tautan reservasi WhatsApp.",
        "Minta verifikasi dengan kode pos/video sesuai instruksi Google dan pastikan alamat di Sumba Barat Daya terbaca jelas.",
        "Balas semua ulasan dalam 1×24 jam, terutama ulasan tamu asing, dan tandai foto/listing yang sudah dibarui.",
        "Isi ID profil sebagai penanda integrasi pada versi demo — nilainya tersimpan lokal di browser, bukan dikirim ke Google."
      ],
      url: "https://business.google.com",
      keyLabel: "ID Profil Google / ID Listing (demo — tersimpan lokal hanya di browser ini)"
    }
  ],
  tips: [
    "Jadwalkan tur Weekuri Lagoon dan Mandorak mengikuti pasang surut air laut, bukan jam check-in semata: laguna Weekuri paling aman dikunjungi saat air pasang, dan jalan pedesaan bisa tertutup banjir saat hujan lebat. Cantumkan info pasang di pesan konfirmasi WhatsApp.",
    "Sediakan penjemputan Bandara Waingapu (WGP) dan Tambolaka (TMC) sebagai add-on terpisah: perjalanan Waingapu–Sumba Barat memakan waktu berjam-jam dan penerbangan sering terlambat. Beri toleransi late check-in dan siapkan welcome drink, jangan anggap tamu batal hanya karena belum tiba.",
    "Antisipasi air dan listrik yang tidak selalu stabil di Sumba: uji pompa sumur/PDAM, isi tangki penampung, sediakan genset/inverter untuk AC dan lampu darurat, serta jadwalkan maintenance berat (seperti Suite Watumbela) hanya di musim sepi.",
    "Manfaatkan momen musiman Sumba secara khusus: Pasola di Sumba Barat (Februari–Maret), Semana Santa di Waingapu, dan musim surf Nihiwatu (Mei–September) untuk menaikkan harga dan minimum stay, sambil menyiapkan paket tenun ikat dan tur desa adat bersama mitra lokal saat musim sepi Juni–September domestik."
  ],
  roadmap: [
    "Fase 1 — Backend & login: pindahkan data ke database server dengan akun multi-pengguna berbasis peran (owner, resepsionis, housekeeping), agar data tidak hanya tersimpan di satu browser.",
    "Fase 2 — Channel manager: sinkronkan kalender dan harga ke Booking.com, Agoda, dan Traveloka lewat Beds24/Cloudbeds untuk mencegah double booking antar-OTA dan reservasi Direct WhatsApp.",
    "Fase 3 — Pembayaran & folio: terima QRIS/virtual account/e-wallet lewat Xendit dengan webhook server-side, invoice DP/pelunasan per reservasi, dan laporan kas harian.",
    "Fase 4 — Otomasi & multi-properti: pengingat check-in/check-out via WhatsApp Business API (Qontak), laporan okupansi/ADR/RevPAR, dan dukungan mengelola beberapa villa/hotel dalam satu akun."
  ],
  dashboardCards: function (state, H) {
    var t = H.today();
    var rooms = rowsOf(state, "rooms");
    var res = rowsOf(state, "reservations");
    var aktif = rooms.filter(function (r) { return r.status === "Aktif"; }).length;
    var terisi = res.filter(function (r) {
      return r.status !== "Batal" && r.checkin && r.checkout && r.checkin <= t && t <= r.checkout;
    }).length;
    var masuk = res.filter(function (r) { return r.status !== "Batal" && r.checkin === t; }).length;
    var nonBatal = res.filter(function (r) { return r.status !== "Batal"; });
    return [
      { label: "Kamar Aktif", value: aktif, sub: "dari " + rooms.length + " kamar/villa terdaftar" },
      { label: "Okupansi Hari Ini", value: terisi, sub: "reservasi menginap hari ini (non-Batal)" },
      { label: "Check-in Hari Ini", value: masuk, sub: "reservasi masuk hari ini" },
      { label: "Pendapatan Reservasi", value: H.fmtMoney(H.sum(nonBatal, "total_bayar")), sub: "total_bayar reservasi non-Batal" }
    ];
  },
  getAlerts: function (state, H) {
    var t = H.today();
    var batas = H.addDays(t, 2);
    var alerts = [];
    var res = rowsOf(state, "reservations");
    var checkoutHariIni = res.filter(function (r) { return r.status !== "Batal" && r.checkout === t; });
    if (checkoutHariIni.length) {
      alerts.push("Checkout hari ini: " + checkoutHariIni.map(function (r) {
        return (r.tamu || "-") + " — " + (r.kamar || "-");
      }).join(", ") + ". Siapkan housekeeping dan penagihan pelunasan.");
    }
    res.filter(function (r) {
      return r.status !== "Batal" && r.pembayaran && r.pembayaran !== "Lunas" && r.checkout && r.checkout <= batas;
    }).forEach(function (r) {
      alerts.push("Pembayaran belum lunas: " + (r.tamu || "-") + " (" + (r.kamar || "-") + ") — checkout " + H.fmtDate(r.checkout) + ", status " + r.pembayaran + ". Tagih DP/pelunasan sekarang.");
    });
    var maintenance = rowsOf(state, "rooms").filter(function (r) { return r.status === "Maintenance"; });
    if (maintenance.length) {
      alerts.push("Kamar dalam Maintenance: " + maintenance.map(function (r) { return r.nama || "-"; }).join(", ") + ". Jangan dijual sampai dinyatakan bersih.");
    }
    return alerts;
  },
  chartData: function (state, H) {
    var order = ["Booking.com", "Agoda", "Direct WhatsApp", "Traveloka", "Walk-in"];
    var res = rowsOf(state, "reservations").filter(function (r) { return r.status !== "Batal"; });
    var seen = {};
    var out = [];
    order.forEach(function (s) {
      var rows = res.filter(function (r) { return r.sumber === s; });
      if (rows.length) {
        seen[s] = true;
        out.push({ label: s, value: H.sum(rows, "total_bayar") });
      }
    });
    res.forEach(function (r) {
      var s = r.sumber || "(tanpa sumber)";
      if (!seen[s]) {
        seen[s] = true;
        out.push({ label: s, value: H.sum(res.filter(function (x) { return (x.sumber || "(tanpa sumber)") === s; }), "total_bayar") });
      }
    });
    return out;
  },
  whatsappMessage: function (row, col, H) {
    var fmt = (H && H.fmtDate) ? function (v) { return H.fmtDate(v); } : function (v) { return v || ""; };
    if (row.tamu || row.checkin || (col && col.key === "reservations")) {
      return "Halo Bapak/Ibu " + (row.tamu || "") + ", terima kasih telah melakukan reservasi di Villa Mandorak Indah. " +
        "Kami ingatkan check-in di " + (row.kamar || "") + " pada " + fmt(row.checkin) + ". " +
        "Mohon kabari kami jika jadwal berubah atau membutuhkan penjemputan bandara. Terima kasih — SumbaStay PMS";
    }
    if (row.nama) {
      return "Halo " + row.nama + ", terima kasih sudah menghubungi Villa Mandorak Indah (SumbaStay PMS). " +
        "Kami siap membantu informasi kamar, harga, dan reservasi Anda. Terima kasih.";
    }
    return "Halo Bapak/Ibu, terkait data kami di Villa Mandorak Indah — SumbaStay PMS. Terima kasih.";
  }
};
