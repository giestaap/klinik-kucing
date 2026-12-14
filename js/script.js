/* =========================================================
   KLINIK KUCING NIRMALA - script.js
   Dipakai di semua halaman. Isinya:
   1. Menu HP (tombol garis tiga)
   2. Tombol filter (halaman Layanan & Jadwal)
   3. Form Buat Janji (halaman Jadwal)
   4. Animasi muncul saat di-scroll
   ========================================================= */


/* ---------- 1. MENU HP ---------- */
var tombolMenu = document.getElementById('tombol-menu');
var menuHp     = document.getElementById('menu-hp');

if (tombolMenu && menuHp) {
    tombolMenu.addEventListener('click', function () {
        menuHp.hidden = !menuHp.hidden;

        // ganti ikon: "menu" (garis tiga) <-> "close" (silang)
        var ikon = tombolMenu.querySelector('.ikon');
        ikon.textContent = menuHp.hidden ? 'menu' : 'close';
    });
}


/* ---------- 2. TOMBOL FILTER ----------
   Cara kerja:
   - tiap tombol punya data-filter, contoh: data-filter="bedah"
   - tiap item punya data-kategori, contoh: data-kategori="bedah"
   - item yang kategorinya tidak cocok disembunyikan
*/
var tombolFilter = document.querySelectorAll('[data-filter]');
var itemFilter   = document.querySelectorAll('[data-kategori]');

tombolFilter.forEach(function (tombol) {
    tombol.addEventListener('click', function () {
        var pilihan = tombol.dataset.filter;

        // tandai tombol yang diklik sebagai aktif
        tombolFilter.forEach(function (t) {
            t.classList.remove('aktif');
        });
        tombol.classList.add('aktif');

        // tampilkan item yang cocok, sembunyikan yang lain
        itemFilter.forEach(function (item) {
            var cocok = (pilihan === 'semua' || item.dataset.kategori === pilihan);
            item.hidden = !cocok;
        });
    });
});


/* ---------- 3. FORM BUAT JANJI ---------- */
var form = document.getElementById('booking-form');

if (form) {
    var inputNama    = document.getElementById('nama-pemilik');
    var pilihDokter  = document.getElementById('pilih-dokter');
    var inputTanggal = document.getElementById('pilih-tanggal');
    var pilihSesi    = document.getElementById('pilih-sesi');
    var infoTanggal  = document.getElementById('info-tanggal');
    var pesanTerima  = document.getElementById('booking-confirm');

    // jadwal tiap dokter
    // hari: 0 = Minggu, 1 = Senin, ... 6 = Sabtu
    var jadwalDokter = {
        nadia   : { nama: 'drh. Nadia', hari: [1, 2, 3, 4, 5],       sesi: ['pagi', 'siang'] },
        bagus   : { nama: 'drh. Bagus', hari: [2, 3, 4, 5, 6],       sesi: ['pagi', 'siang', 'sore'] },
        citra   : { nama: 'drh. Citra', hari: [0, 3, 4, 5, 6],       sesi: ['pagi', 'siang'] },
        tercepat: { nama: 'Dokter',     hari: [0, 1, 2, 3, 4, 5, 6], sesi: ['pagi', 'siang', 'sore'] }
    };

    var jamMulaiSesi = { pagi: 8, siang: 13, sore: 17 };
    var namaHari  = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    var namaBulan = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli',
                     'Agustus', 'September', 'Oktober', 'November', 'Desember'];

    // ubah tanggal menjadi teks "2026-12-14" (format input type="date")
    function tanggalKeTeks(tgl) {
        var bulan = String(tgl.getMonth() + 1).padStart(2, '0');
        var hari  = String(tgl.getDate()).padStart(2, '0');
        return tgl.getFullYear() + '-' + bulan + '-' + hari;
    }

    // ubah teks "2026-12-14" menjadi tanggal
    function teksKeTanggal(teks) {
        var bagian = teks.split('-');
        return new Date(bagian[0], bagian[1] - 1, bagian[2]);
    }

    // sesi yang masih bisa dipilih pada tanggal tertentu
    // (kalau tanggalnya hari ini, sesi yang jamnya sudah lewat tidak bisa dipilih)
    function sesiTersedia(dokter, tgl) {
        var sekarang = new Date();
        var hariIni  = tanggalKeTeks(tgl) === tanggalKeTeks(sekarang);

        return jadwalDokter[dokter].sesi.filter(function (sesi) {
            return !hariIni || sekarang.getHours() < jamMulaiSesi[sesi];
        });
    }

    // cari hari praktik terdekat mulai hari ini
    function hariPraktikTerdekat(dokter) {
        var tgl = new Date();
        tgl.setHours(0, 0, 0, 0);

        for (var i = 0; i < 14; i++) {
            var praktik = jadwalDokter[dokter].hari.includes(tgl.getDay());
            if (praktik && sesiTersedia(dokter, tgl).length > 0) {
                return tgl;
            }
            tgl.setDate(tgl.getDate() + 1);  // coba besoknya
        }
        return null;
    }

    // kunci (disable) sesi yang tidak sesuai jadwal dokter
    function aturPilihanSesi(dokter, tgl) {
        var boleh = tgl ? sesiTersedia(dokter, tgl) : jadwalDokter[dokter].sesi;

        for (var i = 0; i < pilihSesi.options.length; i++) {
            var opsi = pilihSesi.options[i];
            opsi.disabled = !boleh.includes(opsi.value);
        }

        // kalau sesi yang sedang dipilih terkunci, pindah ke sesi pertama yang boleh
        if (pilihSesi.selectedOptions[0].disabled) {
            pilihSesi.value = boleh[0];
        }
    }

    // cek tanggal yang dipilih: apakah dokter praktik di hari itu?
    function cekTanggal() {
        var dokter = pilihDokter.value;

        if (inputTanggal.value === '') {
            inputTanggal.setCustomValidity('');
            infoTanggal.classList.remove('error');
            infoTanggal.textContent = '';
            aturPilihanSesi(dokter, null);
            return;
        }

        var tgl     = teksKeTanggal(inputTanggal.value);
        var praktik = jadwalDokter[dokter].hari.includes(tgl.getDay());

        if (praktik) {
            inputTanggal.setCustomValidity('');
            infoTanggal.classList.remove('error');
            infoTanggal.textContent = namaHari[tgl.getDay()] + ', ' + tgl.getDate() + ' ' +
                                      namaBulan[tgl.getMonth()] + ' ' + tgl.getFullYear();
        } else {
            var pesan = jadwalDokter[dokter].nama + ' tidak praktik hari ' +
                        namaHari[tgl.getDay()] + '. Silakan pilih hari lain.';
            inputTanggal.setCustomValidity(pesan);  // form tidak bisa dikirim
            infoTanggal.classList.add('error');
            infoTanggal.textContent = pesan;
        }

        aturPilihanSesi(dokter, tgl);
    }

    // isi otomatis dokter, tanggal terdekat, dan sesi pertama
    function pilihJadwal(dokter) {
        pilihDokter.value = dokter;

        var tgl = hariPraktikTerdekat(dokter);
        if (tgl) {
            inputTanggal.value = tanggalKeTeks(tgl);
            pilihSesi.value    = sesiTersedia(dokter, tgl)[0];
        }
        cekTanggal();
    }

    // tanggal yang sudah lewat tidak bisa dipilih
    inputTanggal.min = tanggalKeTeks(new Date());

    pilihDokter.addEventListener('change', function () {
        pilihJadwal(pilihDokter.value);
    });
    inputTanggal.addEventListener('change', cekTanggal);

    // tombol "Pilih Jadwal" di tabel
    document.querySelectorAll('[data-pilih]').forEach(function (link) {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            pilihJadwal(link.dataset.pilih);
            document.getElementById('form-janji').scrollIntoView({ behavior: 'smooth' });
            setTimeout(function () {
                inputNama.focus({ preventScroll: true });
            }, 500);
        });
    });

    // saat form dikirim: tampilkan ringkasan, lalu kosongkan form
    form.addEventListener('submit', function (e) {
        e.preventDefault();  // halaman tidak di-refresh

        var namaDokter = pilihDokter.selectedOptions[0].text.split(' (')[0];
        var namaSesi   = pilihSesi.selectedOptions[0].text;

        pesanTerima.querySelector('p').textContent =
            'Terima kasih, ' + inputNama.value.trim() + '! Permintaan janji dengan ' + namaDokter +
            ' pada ' + infoTanggal.textContent + ', sesi ' + namaSesi + ' sudah kami terima. ' +
            'Tim resepsionis Klinik Kucing Nirmala akan mengirim konfirmasi ruang periksa melalui WhatsApp dalam 15 menit.';

        form.reset();
        cekTanggal();

        pesanTerima.hidden = false;
        pesanTerima.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });

    // pesan terima kasih hilang saat mulai mengisi form lagi
    form.addEventListener('input', function () {
        pesanTerima.hidden = true;
    });

    // dari halaman Tim Dokter: jadwal.html?dokter=nadia
    var dokterDariLink = new URLSearchParams(location.search).get('dokter');
    pilihJadwal(jadwalDokter[dokterDariLink] ? dokterDariLink : 'nadia');
}


/* ---------- 4. ANIMASI MUNCUL SAAT DI-SCROLL ----------
   Cara kerja:
   - elemen yang punya class "animasi-scroll" awalnya transparan
   - saat elemen terlihat di layar, class "tampil" ditambahkan
   - class "tampil" menjalankan animasi "muncul" (lihat <style> di <head>)
   - jeda antar kartu diatur di HTML, contoh: [--jeda:100ms]
*/
var elemenAnimasi = document.querySelectorAll('.animasi-scroll');

if ('IntersectionObserver' in window) {
    var pengamat = new IntersectionObserver(function (daftar) {
        daftar.forEach(function (entri) {
            if (entri.isIntersecting) {
                entri.target.classList.add('tampil');
                pengamat.unobserve(entri.target);  // cukup sekali saja
            }
        });
    }, { threshold: 0.15 });

    elemenAnimasi.forEach(function (el) {
        pengamat.observe(el);
    });
} else {
    // browser lama: langsung tampilkan semua
    elemenAnimasi.forEach(function (el) {
        el.classList.add('tampil');
    });
}
