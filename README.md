<div align="center">

<img src="images/logo.svg" alt="Logo Klinik Kucing Nirmala" width="72">

# Klinik Kucing Nirmala

Website profil klinik kesehatan **khusus kucing** di Kemang, Jakarta Selatan:<br>
tenang, ramah kucing, dan jelas soal jadwal maupun biaya.

**[🌐 Lihat Website](https://giestaap.github.io/klinik-kucing/)**

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_v4-06B6D4?logo=tailwindcss&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![Responsive](https://img.shields.io/badge/Responsive-HP_%7C_Tablet_%7C_Laptop-1B5E4F)

</div>

---

## 📸 Tampilan

**Beranda**

![Tampilan halaman Beranda di laptop](screenshots/beranda.png)

**Katalog layanan dengan filter kategori**

![Tampilan katalog layanan di laptop](screenshots/layanan.png)

**Tampilan di HP**: Beranda, tabel jadwal yang berubah menjadi kartu, dan halaman Lokasi

![Tampilan tiga halaman di HP](screenshots/tampilan-hp.png)

---

## 📑 Daftar Isi

- [Halaman](#-halaman)
- [Fitur](#-fitur)
- [Teknologi](#-teknologi)
- [Cara Menjalankan](#-cara-menjalankan)
- [Struktur Folder](#-struktur-folder)
- [Pengaturan Tailwind](#-pengaturan-tailwind)

---

## 🗂️ Halaman

| Halaman | Isi | Buka |
|---|---|---|
| **Beranda** | Hero, info jam praktik & lokasi, layanan dan estimasi biaya, fasilitas, tim dokter | [index.html](https://giestaap.github.io/klinik-kucing/) |
| **Layanan & Fasilitas** | Katalog layanan dengan filter kategori, tiga zona klinik, panduan sebelum berkunjung | [layanan.html](https://giestaap.github.io/klinik-kucing/layanan.html) |
| **Tim Dokter** | Profil dokter dan tombol untuk memilih jadwal dokter tersebut | [tim-dokter.html](https://giestaap.github.io/klinik-kucing/tim-dokter.html) |
| **Jadwal Praktik** | Tabel jadwal dengan filter per dokter, jam operasional, form buat janji | [jadwal.html](https://giestaap.github.io/klinik-kucing/jadwal.html) |
| **Lokasi & IGD** | Alamat, akses parkir, hotline IGD 24 jam, daftar kondisi darurat kucing | [lokasi.html](https://giestaap.github.io/klinik-kucing/lokasi.html) |

---

## ✨ Fitur

### 📱 Responsive
Tampilan menyesuaikan HP, tablet, dan laptop:
- di HP, menu navigasi berubah menjadi tombol garis tiga (☰)
- tabel jadwal berubah menjadi kartu
- form buat janji tersusun satu kolom

### 🎬 Animasi
Setiap jenis elemen punya gerakan sendiri agar halaman tidak monoton:

| Kapan | Gerakan |
|---|---|
| Halaman dibuka | Lencana turun dari atas, judul geser dari kiri, paragraf buram menjadi jelas, foto geser dari kanan |
| Di-scroll | Kartu layanan **membesar**, kartu berfoto **dibalik (3D)**, kartu kecil **meletup**, kartu darurat **berayun**, kotak ajakan **terbuka seperti tirai** |
| Disorot (hover) | Kartu terangkat, foto membesar, panah tombol bergeser ke kanan |
| Terus-menerus | Ikon lencana bergoyang singkat, ikon IGD berdenyut |

Animasi otomatis dimatikan bila pengguna memilih **"kurangi gerakan"** di pengaturan perangkatnya.

### 🔍 Filter
- Layanan bisa disaring per kategori: Preventif, Bedah & Gigi, Lab & Rawat Inap.
- Jadwal bisa disaring per dokter.

### 📝 Form Buat Janji
- Tanggal yang dipilih dicek dengan hari praktik dokter. Contohnya, drh. Nadia tidak praktik hari Minggu.
- Sesi yang jamnya sudah lewat hari ini otomatis dikunci.
- Tombol **Pilih Jadwal** dan **Pilih Dokter** mengisi dokter dan tanggal terdekat secara otomatis.
- Setelah dikirim, muncul ringkasan janji temu.

---

## 🛠️ Teknologi

| Teknologi | Kegunaan |
|---|---|
| **HTML5** | Struktur halaman |
| **Tailwind CSS v4** (CDN `@tailwindcss/browser@4`) | Seluruh tampilan dan animasi, tanpa proses build |
| **JavaScript** (tanpa library) | Menu HP, filter, form buat janji, animasi saat di-scroll |
| **Google Fonts** | Playfair Display (judul), Montserrat (teks), Space Mono (angka & label) |
| **Material Symbols** | Ikon |

---

## 🚀 Cara Menjalankan

Website ini murni HTML, CSS, dan JavaScript, jadi **tidak perlu server** seperti Apache/XAMPP (server baru dibutuhkan kalau ada PHP). Pilih salah satu cara:

| Cara | Langkah |
|---|---|
| **Online** | Buka **https://giestaap.github.io/klinik-kucing/** |
| **Di komputer** | Download/clone repository ini, lalu klik dua kali `index.html` |

```bash
git clone https://github.com/giestaap/klinik-kucing.git
```

> [!NOTE]
> Tailwind CSS dan font dimuat dari internet, jadi koneksi internet diperlukan agar tampilan muncul dengan benar.

---

## 📁 Struktur Folder

```
klinik-kucing/
├── index.html          Beranda
├── layanan.html        Layanan & Fasilitas
├── tim-dokter.html     Tim Dokter
├── jadwal.html         Jadwal Praktik & form buat janji
├── lokasi.html         Lokasi & IGD
├── js/
│   └── script.js       Menu HP, filter, form buat janji, animasi scroll
├── images/             Foto, logo, ikon dropdown, dan gambar pratinjau link
├── screenshots/        Gambar untuk README ini
└── design-system.md    Panduan desain: warna, huruf, jarak, bentuk, animasi
```

---

## 🎨 Pengaturan Tailwind

Warna, font, dan animasi diatur di `<style type="text/tailwindcss">` pada bagian `<head>` setiap halaman. Nilainya mengikuti panduan di [`design-system.md`](design-system.md).

**Warna utama**

| Nama class | Warna | Dipakai untuk |
|---|---|---|
| `hijau` | `#1B5E4F` | Warna utama, tombol, menu aktif |
| `krem` | `#FAF8F4` | Latar halaman |
| `mint` | `#E3EFEA` | Lencana, kotak info, tombol filter |
| `oranye` | `#A84824` | Label kecil dan harga |

Contoh pemakaian: `bg-hijau`, `text-oranye`, `font-judul`.

**Animasi**

| Bagian | Isi |
|---|---|
| `@keyframes` | Gerakan: `muncul`, `turun`, `geser-kiri`, `geser-kanan`, `memudar`, `membesar`, `balik`, `meletup`, `berayun`, `terbuka`, `goyang` |
| `@utility animasi-scroll` | Elemen yang muncul saat di-scroll |

Gerakan dan jeda sebuah elemen diatur langsung di class-nya:

```html
<article class="animasi-scroll [--gerak:balik] [--jeda:200ms] ...">
```

Untuk mengganti gerakan, ubah nilai `[--gerak:...]`, misalnya dari `balik` menjadi `meletup`.
