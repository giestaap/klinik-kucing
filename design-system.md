---
name: "Klinik Kucing Nirmala"
description: "Warm, trustworthy feline veterinary design system pairing botanical sage-teal with warm cream surfaces and soft rounded shapes."
---

## Overview

**Klinik Kucing Nirmala** adalah sistem desain untuk website profil klinik kesehatan khusus kucing (*feline-only veterinary clinic*) di Jakarta Selatan. Kepribadian mereknya adalah **hangat, tenang, dan terpercaya**—memberi rasa aman bagi pemilik kucing yang sedang mencari pemeriksaan rutin maupun penanganan darurat.

Target audiens utama adalah pemilik kucing di perkotaan yang mengutamakan kenyamanan hewan peliharaan (bebas stres anjing), kejelasan biaya medis, serta transparansi rekam medis.

## Colors

Palet warna berpusat pada **Botanical Sage-Teal** yang menenangkan dan identik dengan dunia medis ramah hewan, dipadukan dengan permukaan **Warm Cream** yang lembut serta aksen **Warm Apricot-Terracotta** yang hangat.

- **Primary:** Digunakan untuk tombol aksi utama, elemen navigasi aktif, dan blok penekanan klinik.
- **Secondary:** Mendukung lencana fasilitas khusus kucing, tag kategori layanan, dan kontainer pendukung.
- **Tertiary / Accent:** Digunakan untuk sorotan jadwal, label kategori medis, dan detail visual hangat.
- **Surfaces:** Menggunakan lapisan tonal krem hangat (`surface` ke `surface-container-low`) dengan sudut membulat lembut.

```yaml
colors:
  accent: "#A84824"
  light:
    primary: "#1B5E4F"
    on-primary: "#FFFFFF"
    primary-container: "#14493D"
    on-primary-container: "#C7E6DC"
    secondary: "#4D635B"
    on-secondary: "#FFFFFF"
    secondary-container: "#E3EFEA"
    on-secondary-container: "#2C423B"
    tertiary: "#472318"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#633628"
    on-tertiary-container: "#F2CEC1"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FAF8F4"
    on-background: "#1A1C1B"
    surface: "#FAF8F4"
    surface-dim: "#DAD8D3"
    surface-bright: "#FAF8F4"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F3F1EC"
    surface-container: "#ECEAE4"
    surface-container-high: "#E6E4DE"
    surface-container-highest: "#E0DDD7"
    on-surface: "#1A1C1B"
    surface-variant: "#DCE5E1"
    on-surface-variant: "#3E4744"
    outline: "#6E7773"
    outline-variant: "#C2CCC7"
    inverse-surface: "#2F3130"
    inverse-on-surface: "#F1F1EF"
    inverse-primary: "#A3D3C4"
  dark:
    primary: "#ABCEC2"
    on-primary: "#16362E"
    primary-container: "#1A3A32"
    on-primary-container: "#82A499"
    secondary: "#BCCAC4"
    on-secondary: "#27332F"
    secondary-container: "#424E4A"
    on-secondary-container: "#B1BFB9"
    tertiary: "#EDBBB0"
    on-tertiary: "#472821"
    tertiary-container: "#4C2C25"
    on-tertiary-container: "#C09288"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#121413"
    on-background: "#E3E2E1"
    surface: "#121413"
    surface-dim: "#121413"
    surface-bright: "#383938"
    surface-container-lowest: "#0D0F0E"
    surface-container-low: "#1A1C1B"
    surface-container: "#1E201F"
    surface-container-high: "#292A29"
    surface-container-highest: "#333534"
    on-surface: "#E3E2E1"
    surface-variant: "#414846"
    on-surface-variant: "#C1C8C4"
    outline: "#8B928F"
    outline-variant: "#414846"
    inverse-surface: "#E3E2E1"
    inverse-on-surface: "#2F3130"
    inverse-primary: "#45655B"
```

## Typography

Sistem tipografi memadukan **Playfair Display** untuk judul utama guna menghadirkan otoritas editorial, **Montserrat** untuk teks isi dan elemen antarmuka karena keterbacaannya yang tinggi di layar, serta **Space Mono** untuk angka metrik, kode proyek, dan label teknis.

```yaml
typography:
  display-lg:
    fontFamily: "Playfair Display"
    fontSize: 52px
    fontWeight: 600
    lineHeight: 58px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Playfair Display"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 38px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Playfair Display"
    fontSize: 36px
    fontWeight: 600
    lineHeight: 44px
    letterSpacing: -0.25px
  headline-lg-mobile:
    fontFamily: "Playfair Display"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 34px
    letterSpacing: -0.15px
  headline-md:
    fontFamily: "Playfair Display"
    fontSize: 28px
    fontWeight: 500
    lineHeight: 36px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Montserrat"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "Montserrat"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Montserrat"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0px
  body-md:
    fontFamily: "Montserrat"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Montserrat"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-sm:
    fontFamily: "Montserrat"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.2px
  mono-sm:
    fontFamily: "Space Mono"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0.25px
```

## Layout & Spacing

Tata letak menggunakan **Fixed-Max-Width Grid** (maksimum `1280px`) dengan 12 kolom di desktop (`1280px` ke atas) dan **Fluid Grid** 4 kolom di perangkat seluler. Ritme jarak mengikuti skala dasar **8px** (dengan langkah 4px untuk penyesuaian mikro). Ruang putih yang lega di sekitar bagian hero dan studi kasus menjaga halaman tetap mudah dipindai tanpa kepadatan berlebih.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 64px
  page-margin: 24px
```

## Elevation & Depth

Hierarki visual dibangun melalui **Tonal Layers** dan **Low-Contrast Outlines** (`outline-variant`) alih-alih bayangan tebal. Kartu dan kontainer informasi menggunakan permukaan `surface-container-lowest` di atas latar `surface` atau `surface-container-low`, dengan garis tepi tipis 1px yang halus. Dalam keadaan diam, kartu tidak memakai bayangan. Saat disorot (hover), kartu yang bisa diklik atau dibaca terangkat 4px dan mendapat bayangan lembut berwarna hijau transparan (`shadow-lg`, `hijau/10`) agar pengguna tahu kartu tersebut aktif. Kartu bergambar juga sedikit memperbesar fotonya (`scale 1.05`).

```yaml
elevation:
  rest:
    shadow: none
    border: 1px solid outline-variant
  hover:
    translateY: -4px
    shadow: "0 10px 15px -3px rgb(27 94 79 / 0.10)"
    duration: 300ms
    timingFunction: ease-out
```

## Shapes

Bahasa bentuk memadukan ketegasan arsitektural dengan kelengkungan yang terukur. Tombol utama dan kartu menggunakan sudut membulat `8px` (`DEFAULT`) hingga `12px` (`md`), sedangkan chip kategori dan lencana status menggunakan `full` (`9999px`). Kontainer gambar editorial menggunakan `12px` (`md`) untuk menjaga keselarasan visual.

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Gerakan bersifat **hidup tetapi tetap tenang**, sesuai karakter klinik yang ramah kucing. Ada tiga jenis gerakan:

1. **Umpan balik interaksi**: cepat dan fungsional. Tombol dan tautan berubah warna dalam 150ms, tombol mengecil sedikit saat ditekan, dan panah pada tombol bergeser ke kanan saat disorot.
2. **Masuk halaman & masuk saat di-scroll**: setiap jenis elemen punya gerakan masuk sendiri agar halaman tidak terasa monoton. Elemen dalam satu kelompok muncul berurutan dengan jeda 100ms.
3. **Penanda perhatian**: hanya untuk ikon kecil yang memang perlu diperhatikan. Ikon lencana bergoyang singkat setiap 3 detik, ikon IGD berdenyut (`pulse`/`ping`) karena menyangkut keadaan darurat.

Semua animasi dimatikan otomatis bila pengguna memilih **"kurangi gerakan"** (`prefers-reduced-motion`) di pengaturan perangkatnya.

| Elemen | Gerakan masuk | Keyframes |
|---|---|---|
| Lencana di atas judul | turun dari atas | `turun` |
| Judul halaman & judul section | geser dari kiri | `geser-kiri` |
| Paragraf intro, judul section dengan filter | buram menjadi jelas | `memudar` |
| Foto + teks berdampingan | foto dari kiri, teks dari kanan | `geser-kiri`, `geser-kanan` |
| Kartu layanan, tombol hero | membesar dari 85% | `membesar` |
| Kartu bergambar (fasilitas, zona, dokter) | dibalik ke depan (3D) | `balik` |
| Kartu kecil (info, persiapan, komitmen, akses) | meletup lalu memantul | `meletup` |
| Kartu kondisi darurat | berayun seperti tanda peringatan | `berayun` |
| Baris tabel jadwal | geser dari kiri, berurutan | `geser-kiri` |
| Form buat janji | geser dari kanan | `geser-kanan` |
| Kotak ajakan "Buat Janji" | terbuka seperti tirai | `terbuka` |
| Menu HP | turun singkat | `turun` (250ms) |

```yaml
motion:
  state-change:            # warna tombol, tautan, filter
    duration: 150ms
    timingFunction: ease-out
  press:                   # tombol ditekan
    scale: 0.95
  card-hover:              # kartu terangkat
    duration: 300ms
    timingFunction: ease-out
  page-enter:              # saat halaman dibuka
    duration: 600-900ms
    stagger: 100ms
    timingFunction: cubic-bezier(0.2, 0.7, 0.3, 1)
  scroll-enter:            # saat elemen terlihat di layar
    duration: 800ms
    stagger: 100ms
    trigger: "15% elemen terlihat (IntersectionObserver)"
    timingFunction: cubic-bezier(0.2, 0.7, 0.3, 1)
  attention:               # ikon penanda
    wiggle: 3s infinite    # ikon lencana
    pulse: 2s infinite     # ikon IGD
  reduced-motion: semua animasi dimatikan
```

Implementasi: seluruh `@keyframes` dan pengaturan `--animate-*` ada di `<style type="text/tailwindcss">` setiap halaman. Elemen yang muncul saat di-scroll memakai class `animasi-scroll`, dengan gerakan dipilih lewat `[--gerak:nama]` dan jeda lewat `[--jeda:100ms]`.

## Voice & Content Strategy

- **Nada suara:** Profesional, lugas, dan berbasis hasil—menghindari jargon pemasaran yang berlebihan. Contoh: "Membangun infrastruktur perbankan digital untuk 2 juta nasabah aktif" alih-alih "Merevolusi masa depan keuangan Anda."
- **Kapitalisasi:** Sentence case untuk judul bagian, deskripsi, dan label tombol; Title Case hanya untuk nama perusahaan dan nama proyek studi kasus.
- **Label aksi:** Selalu gunakan kata kerja yang spesifik pada tujuan ("Jadwalkan Konsultasi", "Lihat Studi Kasus", "Pelajari Layanan").
- **Angka & metrik:** Gunakan pemisah ribuan titik atau koma sesuai standar Indonesia (`48+`, `99,4%`, `12 Tahun`) dengan `tabular-nums` untuk konsistensi kolom.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
