# SumbaStay PMS

**PMS Villa & Hotel — Sumba**

SumbaStay PMS adalah aplikasi pengelolaan properti (Property Management System) versi demo untuk villa dan hotel kecil di Sumba. Aplikasi ini membantu mencatat kamar/villa, reservasi, data tamu, dan tugas housekeeping dalam satu tempat — tanpa perlu server, tanpa npm install, dan tetap dapat dipakai saat koneksi internet tidak stabil.

## Untuk Siapa

Aplikasi ini ditujukan untuk:

- Pemilik dan pengelola villa, homestay premium, dan hotel kecil di Sumba Barat, Sumba Barat Daya, Sumba Timur, dan Sumba Tengah.
- Resepsionis yang menangani reservasi dari Booking.com, Agoda, Traveloka, WhatsApp langsung, maupun walk-in.
- Tim housekeeping yang perlu tahu kamar mana yang kotor, sedang dibersihkan, bersih, atau maintenance.
- Pemilik properti yang ingin melihat okupansi hari ini, tamu yang check-in/check-out hari ini, pembayaran yang belum lunas, dan pendapatan per sumber reservasi secara sekilas.

## Fitur Utama

### Koleksi Data

| Koleksi | Isi Data | Keterangan |
| --- | --- | --- |
| **Kamar & Villa** | Nama, tipe (Standard, Deluxe, Suite, Villa 2 Kamar), harga per malam, status (Aktif, Maintenance, Nonaktif), fasilitas, catatan | Inventaris unit yang siap dijual beserta harga dan statusnya. Harga contoh berkisar Rp450.000–Rp3.500.000 per malam. |
| **Reservasi** | Nama tamu, kontak/WhatsApp, kamar, sumber reservasi (Booking.com, Agoda, Direct WhatsApp, Traveloka, Walk-in), tanggal check-in/check-out, total bayar, status pembayaran (Lunas, DP Belum Lunas, Belum Bayar), status (Menginap, Reservasi, Selesai, Batal) | Buku reservasi utama. Dari data ini dashboard menghitung okupansi, check-in hari ini, dan pendapatan. |
| **Tamu** | Nama, kontak, email, asal, preferensi & catatan | Profil tamu untuk personalisasi layanan, termasuk wisatawan asing. |
| **Housekeeping** | Kamar, tanggal, petugas, status (Bersih, Sedang Dibersihkan, Kotor, Maintenance), catatan | Jadwal kebersihan dan kesiapan kamar sebelum diserahkan ke tamu. |

Setiap koleksi mendukung tambah, ubah, hapus, pencarian, filter berdasarkan kolom pilihan pertama (misalnya status atau sumber), ekspor CSV, cetak, dan tombol WhatsApp bila nomor telepon tersedia. Pada reservasi, tombol WhatsApp menghasilkan pesan pengingat check-in yang menyebut nama tamu, kamar, dan tanggal check-in.

### Dashboard

Dashboard menampilkan:

- **Kamar Aktif** — jumlah kamar/villa berstatus Aktif dari total unit terdaftar.
- **Okupansi Hari Ini** — jumlah reservasi non-Batal yang tanggal check-in-nya sudah lewat atau hari ini sampai dengan tanggal check-out (check-in ≤ hari ini ≤ check-out).
- **Check-in Hari Ini** — jumlah reservasi non-Batal yang tiba hari ini.
- **Pendapatan Reservasi** — total `total_bayar` seluruh reservasi non-Batal, diformat dalam Rupiah.

Selain itu dashboard memuat **grafik pendapatan per sumber reservasi** (Booking.com, Agoda, Direct WhatsApp, Traveloka, Walk-in — hanya reservasi non-Batal) dan **daftar perhatian** berisi:

- Tamu yang check-out hari ini (beserta nama dan kamarnya).
- Pembayaran yang belum lunas (DP Belum Lunas/Belum Bayar) untuk reservasi dengan check-out maksimal dua hari lagi — termasuk reservasi yang sudah lewat tanggal check-out.
- Kamar yang sedang Maintenance agar tidak terjual sebelum siap.

Menu lain mencakup **Integrasi SaaS** (panduan menghubungkan layanan pihak ketiga) dan **Pengaturan & Backup** (profil usaha, unduh/import backup JSON, dan reset ke data contoh).

## Cara Menjalankan

Tidak ada proses build dan **tidak perlu `npm install`**. Aplikasi ini murni berkas statis (HTML, CSS, JavaScript).

1. **Buka langsung** — klik dua kali `index.html` di folder aplikasi ini. Aplikasi akan terbuka di browser dan langsung dapat dipakai.
2. **Atau melalui server statis lokal** (disarankan agar Service Worker dan penyimpanan lokal berperilaku konsisten), misalnya dari folder aplikasi:
   - Dengan Node.js: `npx serve .`
   - Dengan Python: `python -m http.server 8000`, lalu buka `http://localhost:8000`
3. Isi profil usaha di menu **Pengaturan & Backup** (nama villa/hotel, penanggung jawab, telepon/WhatsApp, email, alamat) sebelum dipakai untuk keperluan nyata.

## Data Demo & Cara Reset

- Saat pertama kali dibuka, aplikasi terisi data contoh: 5 kamar/villa (Mandorak, Weekuri, Nihiwatu, Watumbela, Waingapu), 6 reservasi, 4 tamu, dan 4 tugas housekeeping.
- **Tanggal reservasi dan housekeeping dibuat relatif terhadap hari ini** (misalnya check-in kemarin, check-out hari ini, check-in dua hari lagi). Dengan begitu demo selalu relevan kapan pun pertama kali dibuka: selalu ada tamu yang check-out hari ini, ada yang check-in hari ini, dan ada pembayaran yang perlu ditagih.
- Semua perubahan tersimpan otomatis di `localStorage` browser dengan kunci **`sumba-stay-v1`**. Data tidak dikirim ke server mana pun.
- **Reset ke data contoh:** buka menu **Pengaturan & Backup** → **Reset ke data contoh**. Seluruh data saat ini akan diganti dengan data contoh bawaan, termasuk tanggal relatif yang dihitung ulang dari hari ini.
- **Cara reset manual:** hapus data situs/localStorage untuk origin ini di pengaturan browser, atau jalankan `localStorage.removeItem('sumba-stay-v1')` di konsol pengembang, lalu muat ulang halaman.
- **Backup:** unduh berkas JSON secara berkala lewat tombol **Download backup JSON**, dan impor kembali melalui menu yang sama bila berganti perangkat/browser. Ekspor CSV tersedia per koleksi untuk laporan sederhana.

## Integrasi

Versi demo menyediakan panduan langkah demi langkah (menu **Integrasi SaaS**) untuk menghubungkan SumbaStay PMS dengan layanan berikut. Pada tahap demo, kolom ID/API key hanya berfungsi sebagai penanda status dan **tersimpan lokal di browser** — belum ada koneksi API sungguhan.

| Integrasi | Kategori | Relevansi untuk Villa/Hotel di Sumba | Status Demo |
| --- | --- | --- | --- |
| [Beds24](https://beds24.com) | Channel Manager & PMS | Sinkronisasi stok dan harga ke Booking.com, Agoda, Traveloka sekaligus; mencegah double booking dari tamu di zona waktu jauh. | Panduan tersedia, belum terhubung |
| [Cloudbeds](https://cloudbeds.com) | PMS & Channel Manager | Jalur naik kelas saat unit bertambah: peran staf, housekeeping, dan laporan multi-properti. | Panduan tersedia, belum terhubung |
| [Xendit](https://www.xendit.co) | Payment Gateway | Tagih DP dan pelunasan via QRIS, virtual account bank lokal, e-wallet, dan kartu — termasuk dari tamu asing. | Panduan tersedia, belum terhubung |
| [Qontak](https://qontak.com) | CRM & WhatsApp Business | Mengelola chat reservasi Direct WhatsApp, pengingat check-in, dan broadcast promo musim sepi dalam satu pipeline. | Panduan tersedia, belum terhubung |
| [Google Business Profile](https://business.google.com) | Direktori Bisnis | Listing di Google Maps/Penelusuran dan pengelolaan ulasan agar properti mudah ditemukan wisatawan di Mandorak, Weekuri, dan Waingapu. | Panduan tersedia, belum terhubung |

## Roadmap Produksi

| Fase | Rencana | Status |
| --- | --- | --- |
| Fase 1 | Backend & login multi-pengguna berbasis peran (owner, resepsionis, housekeeping) dengan database server | Direncanakan |
| Fase 2 | Channel manager sungguhan lewat Beds24/Cloudbeds untuk sinkronisasi OTA dan anti-double-booking | Direncanakan |
| Fase 3 | Pembayaran Xendit server-side dengan webhook, invoice/folio DP dan pelunasan per reservasi | Direncanakan |
| Fase 4 | Otomasi WhatsApp (Qontak), laporan okupansi/ADR/RevPAR, dan dukungan multi-properti | Direncanakan |

Rincian tahapan, arsitektur yang disarankan, dan urutan pengerjaannya tersedia di [docs/ROADMAP-PRODUKSI.md](docs/ROADMAP-PRODUKSI.md), sedangkan skema harga dan paket layanan tersedia di [docs/PRICING.md](docs/PRICING.md).

## Cara Deploy ke GitHub Pages

Aplikasi ini sepenuhnya statis, sehingga dapat langsung diterbitkan lewat GitHub Pages tanpa langkah build:

1. Salin seluruh isi folder aplikasi (termasuk `index.html`, `config.js`, `app.js`, `styles.css`, dan berkas pendukung lainnya) ke root repositori GitHub yang dituju.
2. Commit dan push ke branch utama, misalnya `main`:
   ```bash
   git add .
   git commit -m "Deploy SumbaStay PMS"
   git push origin main
   ```
3. Di GitHub, buka **Settings → Pages**, pilih **Deploy from a branch**, branch `main`, folder `/ (root)`, lalu simpan.
4. Tunggu beberapa menit, lalu buka alamat `https://<username>.github.io/<repo>/` untuk mengakses aplikasi.

Bila repositori lain sudah memakai folder ini sebagai subdirektori, cukup atur Pages dari root repositori dan arahkan pengguna ke subdirektori aplikasi tersebut. Tidak ada variabel lingkungan atau kunci rahasia yang perlu disiapkan untuk versi demo.

## Batasan Versi Demo

- **Data hanya di perangkat ini:** seluruh data tersimpan di `localStorage` browser (`sumba-stay-v1`). Menghapus data browser atau mengganti perangkat/browser akan menghapus data, kecuali sudah di-backup sebagai JSON.
- **Belum ada backend dan login:** siapa pun yang membuka aplikasi di perangkat yang sama dapat melihat dan mengubah data. Jangan gunakan versi demo untuk data tamu yang bersifat sensitif.
- **Integrasi masih berupa panduan:** Beds24, Cloudbeds, Xendit, Qontak, dan Google Business Profile belum terhubung secara nyata. Kolom API key hanya penanda lokal; pada versi produksi API key **wajib** disimpan dan dipanggil dari server backend, bukan ditanam di halaman publik.
- **Belum ada pembayaran online:** pembayaran hanya dicatat statusnya (Lunas, DP Belum Lunas, Belum Bayar), tidak diproses oleh payment gateway.
- **Backup manual:** tidak ada pencadangan otomatis ke cloud. Unduh backup JSON secara berkala.
- **Satu properti per instalasi:** profil usaha diatur untuk satu villa/hotel; dukungan multi-properti direncanakan pada Fase 4. Lihat [docs/ROADMAP-PRODUKSI.md](docs/ROADMAP-PRODUKSI.md) dan [docs/PRICING.md](docs/PRICING.md) untuk jalur pengembangan dan komersialisasinya.

## SaaS Suite Lain

SumbaStay PMS adalah bagian dari keluarga aplikasi SumbaSuite yang dibangun dengan engine generik yang sama untuk kebutuhan usaha di Sumba. Aplikasi saudara lainnya meliputi [sumba-tour-booking](../sumba-tour-booking) untuk pemesanan paket tur dan open trip, [sumba-tenun-pos](../sumba-tenun-pos) untuk kasir dan penjualan kain tenun ikat, [sumba-ternak](../sumba-ternak) untuk pencatatan ternak dan kesehatan hewan, serta [sumba-desa-digital](../sumba-desa-digital) untuk layanan administrasi desa. Seluruhnya memakai pola yang sama: dapat berjalan langsung dari berkas statis tanpa npm install, menyimpan data secara lokal pada versi demo, dan memiliki jalur integrasi serta roadmap produksi masing-masing.
