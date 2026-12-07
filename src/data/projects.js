/**
 * Sumber: reference/projects/bekas-dicintai.md dan reference/projects/pergudangan.md
 *
 * Urutan: Bekas Dicintai lebih dulu sebagai proyek utama (sesuai PRD bagian 6).
 * Tidak ada link demo/repo sengaja ditambahkan — file referensi melarang link palsu,
 * dan repository/demo yang asli belum tersedia.
 *
 * Gambar di-import langsung dari folder assets/ di root proyek (di luar public/).
 * width/height = dimensi asli file, supaya browser menghitung rasio tanpa layout shift.
 */

import bekasDicintaiBerandaBuyer from '../../assets/projects/bekas-dicintai/berandabuyer.webp'
import bekasDicintaiDashboard from '../../assets/projects/bekas-dicintai/dashboard.webp'
import bekasDicintaiProduk from '../../assets/projects/bekas-dicintai/produk.webp'
import cuanlogMain from '../../assets/projects/pencatatan-keuangan/cuanlog.webp'
import cuanlog2 from '../../assets/projects/pencatatan-keuangan/cuanlog2.webp'
import cuanlog3 from '../../assets/projects/pencatatan-keuangan/cuanlog3.webp'
import gaskabar1 from '../../assets/projects/gaskabar/porbet.webp'
import gaskabar2 from '../../assets/projects/gaskabar/porbet2.webp'
import kostopia1 from '../../assets/projects/kostopia/Kostopia.webp'
import kostopia2 from '../../assets/projects/kostopia/kostopia2.webp'
import kostopia3 from '../../assets/projects/kostopia/kostopia3.webp'
import pergudanganDaftar from '../../assets/projects/pergudangan/daftar.webp'
import pergudanganDashboard from '../../assets/projects/pergudangan/dashboard.webp'
import pergudanganLaporan from '../../assets/projects/pergudangan/laporan.webp'

export const projects = [
  {
    slug: 'bekas-dicintai',
    name: 'Bekas Dicintai',
    type: 'E-Commerce Berbasis Web',
    context: 'Proyek Skripsi',
    featured: true,
    descriptionId:
      'Bekas Dicintai merupakan aplikasi e-commerce berbasis website yang dirancang untuk memfasilitasi jual beli barang preloved. Aplikasi ini menyediakan fitur tawar menawar di mana pembeli dapat menawar harga barang dengan bantuan AI sebagai negosiator.',
    featuresId: [
      'Autentikasi pengguna dengan hak akses admin dan pembeli',
      'Katalog produk dan penelusuran kategori',
      'Pencarian produk berbasis Content-Based Filtering',
      'Keranjang belanja',
      'Negosiasi harga antara pembeli dan penjual',
      'Alur transaksi dan pembayaran',
      'Integrasi pembayaran Midtrans (sandbox)',
      'Integrasi ongkir RajaOngkir Komerce',
      'Manajemen produk untuk admin',
    ],
    // Detail sistem pencarian/rekomendasi (bagian yang di-highlight sesuai file referensi)
    searchDetailId: [
      'Metode Content-Based Filtering (CBF) dengan TF-IDF dan cosine similarity.',
      'Pemrosesan teks produk: lowercase, normalisasi, stopword removal, dan stemming menggunakan Sastrawi.',
      'Relevansi pencarian menggunakan nama produk, kategori, dan deskripsi dengan bobot berbeda.',
      'Layanan pencarian dibangun dengan Python (Flask) dan dipanggil dari aplikasi Laravel melalui API.',
    ],
    techStack: [
      'PHP',
      'Laravel',
      'MySQL',
      'Tailwind CSS',
      'Python',
      'Flask',
      'Sastrawi',
      'Midtrans Sandbox',
      'RajaOngkir Komerce',
    ],
    contributionId: [
      'Analisis kebutuhan dan desain sistem',
      'Desain dan implementasi database',
      'Pengembangan backend dan frontend',
      'Implementasi dan integrasi algoritma pencarian',
      'Testing dan deployment',
      'Dokumentasi dan evaluasi',
    ],
    screenshots: [
      {
        src: bekasDicintaiBerandaBuyer,
        alt: 'Tampilan Proyek Skripsi Bekas Dicintai — beranda pembeli',
        width: 1763,
        height: 1285,
      },
      {
        src: bekasDicintaiDashboard,
        alt: 'Tampilan Proyek Skripsi Bekas Dicintai — dashboard admin',
        width: 1763,
        height: 1957,
      },
      {
        src: bekasDicintaiProduk,
        alt: 'Tampilan Proyek Skripsi Bekas Dicintai — halaman produk',
        width: 1763,
        height: 1602,
      },
    ],
  },
  {
    slug: 'product-inventory',
    name: 'Product Inventory',
    type: 'Aplikasi Berbasis Web',
    context: 'Proyek Kuliah',
    featured: false,
    descriptionId:
      'Sistem pergudangan dengan dua peran pengguna, admin dan pemilik, yang dibuat untuk menyelesaikan persoalan pencatatan alur barang masuk dan keluar.',
    featuresId: [
      'Autentikasi pengguna dengan hak akses admin dan pemilik',
      'Manajemen produk untuk admin',
      'Dashboard dengan grafik transaksi',
    ],
    techStack: ['PHP', 'Laravel', 'MySQL', 'Tailwind CSS'],
    contributionId: [
      'Analisis kebutuhan dan desain sistem',
      'Desain dan implementasi database',
      'Pengembangan backend dan frontend',
    ],
    screenshots: [
      {
        src: pergudanganDashboard,
        alt: 'Tampilan Proyek Kuliah Product Inventory — dashboard grafik transaksi',
        width: 1600,
        height: 832,
      },
      {
        src: pergudanganDaftar,
        alt: 'Tampilan Proyek Kuliah Product Inventory — daftar produk',
        width: 1600,
        height: 838,
      },
      {
        src: pergudanganLaporan,
        alt: 'Tampilan Proyek Kuliah Product Inventory — laporan transaksi',
        width: 1600,
        height: 832,
      },
    ],
  },
  {
    slug: 'cuanlog',
    name: 'cuanlog',
    type: 'Aplikasi Berbasis Web',
    context: 'Proyek Pribadi',
    featured: false,
    descriptionId:
      'Aplikasi keuangan pribadi berbasis website untuk mencatat dan memantau pemasukan dan pengeluaran, dengan fitur input suara untuk mencatat transaksi dengan cepat.',
    featuresId: [
      'Halaman ringkasan bulanan ("Bulan ini")',
      'Halaman daftar transaksi ("Transaksi")',
      'Halaman laporan ("Laporan")',
      'Halaman manajemen kategori ("Kategori")',
      'Input suara untuk mencatat transaksi ("Catat seketika")',
      'Grafik pengeluaran',
      'Login dengan Google OAuth',
    ],
    techStack: [
      'PHP',
      'Laravel',
      'PostgreSQL',
      'Tailwind CSS',
      'JavaScript',
      'Web Speech API',
    ],
    contributionId: [
      'Analisis kebutuhan dan desain sistem',
      'Desain dan implementasi database',
      'Pengembangan backend dan frontend',
      'Implementasi dan integrasi algoritma pencarian',
      'Testing dan deployment',
      'Dokumentasi dan evaluasi',
    ],
    screenshots: [
      {
        src: cuanlogMain,
        alt: 'Tampilan Proyek Pribadi cuanlog — ringkasan keuangan bulanan',
        width: 1763,
        height: 1626,
      },
      {
        src: cuanlog2,
        alt: 'Tampilan Proyek Pribadi cuanlog — daftar transaksi',
        width: 1763,
        height: 1152,
      },
      {
        src: cuanlog3,
        alt: 'Tampilan Proyek Pribadi cuanlog — grafik dan laporan pengeluaran',
        width: 1763,
        height: 1006,
      },
    ],
  },
  {
    slug: 'gaskabar',
    name: 'Gaskabar',
    type: 'Portal Berita Web',
    context: 'Proyek Kuliah',
    featured: false,
    descriptionId:
      'Portal berita berbasis website dengan dua peran pengguna, yaitu admin dan pembaca. Admin mengelola seluruh artikel berita, sedangkan pembaca dapat membaca berita dan memberikan komentar pada artikel.',
    featuresId: [
      'Manajemen artikel untuk admin: tambah, edit, dan hapus artikel',
      'Membaca berita publik tanpa login',
      'Pembaca dapat menyukai dan berkomentar pada artikel',
      'Autentikasi admin',
    ],
    techStack: ['PHP', 'Laravel', 'PostgreSQL', 'Tailwind CSS', 'JavaScript'],
    contributionId: [
      'Analisis kebutuhan dan desain sistem',
      'Desain dan implementasi database',
      'Pengembangan backend dan frontend',
      'Implementasi dan integrasi algoritma pencarian',
      'Testing dan deployment',
      'Dokumentasi dan evaluasi',
    ],
    screenshots: [
      {
        src: gaskabar1,
        alt: 'Tampilan Proyek Kuliah Gaskabar — halaman utama portal berita',
        width: 1763,
        height: 3937,
      },
      {
        src: gaskabar2,
        alt: 'Tampilan Proyek Kuliah Gaskabar — halaman detail dan manajemen artikel',
        width: 1763,
        height: 3067,
      },
    ],
  },
  {
    slug: 'kostopia',
    name: 'Kostopia',
    type: 'Aplikasi Pencarian Properti',
    context: 'Proyek Pribadi',
    featured: false,
    descriptionId:
      'Aplikasi berbasis website untuk mencari kos dan kontrakan, sehingga pengguna lebih mudah menemukan tempat tinggal yang sesuai.',
    featuresId: [
      'Pencarian kos dan kontrakan',
      'Melakukan penyewaan langsung di website',
      'Filter lokasi/harga, detail listing, dan manajemen listing oleh pemilik',
    ],
    techStack: [
      'PHP',
      'Laravel',
      'Postgresql',
      'Tailwind CSS',
      'JavaScript',
      'Midtrans Sandbox',
    ],
    contributionId: [
      'Analisis kebutuhan dan desain sistem',
      'Desain dan implementasi database',
      'Pengembangan backend dan frontend',
      'Implementasi dan integrasi algoritma pencarian',
      'Testing dan deployment',
      'Dokumentasi dan evaluasi',
    ],
    screenshots: [
      {
        src: kostopia1,
        alt: 'Tampilan Proyek Pribadi Kostopia — halaman pencarian kos dan kontrakan',
        width: 1763,
        height: 1507,
      },
      {
        src: kostopia2,
        alt: 'Tampilan Proyek Pribadi Kostopia — detail listing dan penyewaan',
        width: 1763,
        height: 2525,
      },
      {
        src: kostopia3,
        alt: 'Tampilan Proyek Pribadi Kostopia — manajemen listing pemilik',
        width: 1763,
        height: 955,
      },
    ],
  },
]
