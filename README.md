# Klinik Kucing Nirmala

Website profil untuk **Klinik Kucing Nirmala**, klinik kesehatan khusus kucing di Kemang, Jakarta Selatan. Website ini terdiri dari lima halaman statis yang dibuat dengan HTML, **Tailwind CSS**, dan JavaScript biasa.

## Halaman

| Halaman | File | Isi |
|---|---|---|
| Beranda | `index.html` | Hero, info jam praktik & lokasi, layanan dan estimasi biaya, fasilitas, tim dokter |
| Layanan & Fasilitas | `layanan.html` | Katalog layanan dengan filter kategori, tiga zona klinik, panduan sebelum berkunjung |
| Tim Dokter | `tim-dokter.html` | Profil dokter dan tombol untuk memilih jadwal dokter tersebut |
| Jadwal Praktik | `jadwal.html` | Tabel jadwal dengan filter per dokter, jam operasional, form buat janji |
| Lokasi & IGD | `lokasi.html` | Alamat, akses parkir, hotline IGD 24 jam, daftar kondisi darurat kucing |

## Teknologi

- **HTML5**
- **Tailwind CSS v4** lewat CDN (`@tailwindcss/browser@4`), tanpa proses build
- **JavaScript** tanpa library tambahan
- **Google Fonts**: Playfair Display (judul), Montserrat (teks), Space Mono (angka & label)
- **Material Symbols** untuk ikon

## Fitur

- **Responsive**: tampilan menyesuaikan HP, tablet, dan laptop. Di HP, tabel jadwal berubah menjadi kartu dan menu berubah menjadi tombol garis tiga.
- **Animasi**:
  - saat halaman dibuka: geser dari kiri/kanan, turun dari atas, buram ke jelas
  - saat di-scroll: membesar, kartu dibalik (3D), meletup, berayun, tirai terbuka
  - saat disorot (hover): kartu terangkat, foto membesar, panah tombol bergeser
  - animasi otomatis dimatikan bila pengguna memilih "kurangi gerakan" di pengaturan perangkatnya
- **Filter**: layanan bisa disaring per kategori, jadwal bisa disaring per dokter.
- **Form buat janji**:
  - tanggal yang dipilih dicek dengan hari praktik dokter
  - sesi yang jamnya sudah lewat dikunci
  - dokter dan tanggal terdekat terisi otomatis dari tombol "Pilih Jadwal" atau "Pilih Dokter"

## Struktur Folder

```
klinik-kucing-nirmala/
├── index.html          Beranda
├── layanan.html        Layanan & Fasilitas
├── tim-dokter.html     Tim Dokter
├── jadwal.html         Jadwal Praktik & form buat janji
├── lokasi.html         Lokasi & IGD
├── js/
│   └── script.js       Menu HP, filter, form buat janji, animasi scroll
├── images/             Foto, logo, dan ikon panah dropdown
└── design-system.md    Catatan warna, font, dan gaya desain
```

## Cara Menjalankan

Website ini tidak perlu instalasi apa pun. Pilih salah satu cara:

1. **Langsung**: buka `index.html` di browser.
2. **XAMPP**: taruh folder di `C:\xampp\htdocs\`, nyalakan Apache, lalu buka `http://localhost/klinik-kucing-nirmala/`.
3. **GitHub Pages**: di repository, buka **Settings → Pages**, pilih branch `main` dan folder `/ (root)`, lalu klik **Save**.

> Tailwind CSS dan font dimuat dari internet, jadi koneksi internet diperlukan agar tampilan muncul dengan benar.

## Pengaturan Tailwind

Warna, font, dan animasi diatur di `<style type="text/tailwindcss">` pada bagian `<head>` setiap halaman.

| Bagian | Isi | Contoh class |
|---|---|---|
| `@theme` | warna klinik dan font | `bg-hijau`, `text-oranye`, `font-judul` |
| `@keyframes` | gerakan animasi | `muncul`, `geser-kiri`, `balik`, `meletup`, dll. |
| `@utility ikon` | gaya ikon Material Symbols | `ikon` |
| `@utility animasi-scroll` | elemen yang muncul saat di-scroll | `animasi-scroll [--gerak:balik] [--jeda:200ms]` |

Untuk mengganti gerakan sebuah elemen, ubah nilai `[--gerak:...]` pada class-nya.
