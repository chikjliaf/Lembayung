import type { AturanPinjam, Buku, Faq, JadwalOperasional, KontakSosial, LangkahPinjam, Statistik, Ulasan } from "@/types";

export const statistik: Statistik = { buku: 40, anggota: 200, kategori: 11 };

export const poinTentang: string[] = [
  "Jelajahi berbagai koleksi buku",
  "Peminjaman tanpa antre",
  "Pengelolaan perpustakaan lebih terorganisir",
];

export const bukuLanding: Buku[] = [
  { id: 1, judul: "Rekayasa Perangkat Lunak SMK", penulis: "Tim Kurikulum", jenis: "pelajaran", label: "KELAS XI", sampul: "/covers/rpl-smk.jpg", tersedia: true },
  { id: 2, judul: "Laut Bercerita", penulis: "Leila S. Chudori", jenis: "fiksi", label: "NOVEL", sampul: "/covers/laut-bercerita.jpg", tersedia: true },
  { id: 3, judul: "Sejarah Indonesia", penulis: "Tim Kurikulum", jenis: "pelajaran", label: "KELAS X", sampul: "/covers/sejarah-indonesia.jpg", tersedia: true },
  { id: 4, judul: "Bumi", penulis: "Tere Liye", jenis: "fiksi", label: "SAGA", sampul: "/covers/bumi.jpg", tersedia: false },
  { id: 5, judul: "Master Key SNBT 2026", penulis: "Tim Penyusun", jenis: "pelajaran", label: "UTBK", sampul: "/covers/master-key-snbt.jpg", tersedia: true },
  { id: 6, judul: "Mariposa", penulis: "Luluk HF", jenis: "fiksi", label: "REMAJA", sampul: "/covers/mariposa.jpg", tersedia: true },
];

export const langkahPinjam: LangkahPinjam[] = [
  { nomor: 1, judul: "Masuk", deskripsi: "Pakai akun siswa dari sekolahmu." },
  { nomor: 2, judul: "Cari buku", deskripsi: "Ketik judul atau pilih kategori." },
  { nomor: 3, judul: "Pinjam", deskripsi: "Ambil bukunya di perpustakaan." },
  { nomor: 4, judul: "Kembalikan", deskripsi: "Tepat waktu, sebelum jatuh tempo." },
];

export const ulasanLanding: Ulasan[] = [
  { id: 1, nama: "Lauzah Nurul A.", kelas: "Siswa Kelas XI", rating: 5, foto: "/img/avatar-1.jpg", komentar: "Suka sama detail informasi nya, jadi aku bisa tau buku yang mau dicari sebelum datang ke perpustakaan. Hemat waktu banget!" },
  { id: 2, nama: "Muslimah", kelas: "Siswa Kelas XII", rating: 5, foto: "/img/avatar-2.jpg", komentar: "Dulu jarang tertarik baca buku, tapi setelah nemu beberapa bacaan yang sesuai, jadi semangat baca lagi!" },
  { id: 3, nama: "Alin Marlianti", kelas: "Siswa Kelas XII", rating: 4, foto: "/img/avatar-3.jpg", komentar: "Senang kalau sekolah punya fasilitas seperti ini. Bisa dimanfaatkan buat belajar di luar jam pelajaran." },
];

export const faqLanding: Faq[] = [
  { tanya: "Siapa saja yang bisa meminjam buku?", jawab: "Seluruh siswa, guru, dan staf sekolah yang sudah terdaftar sebagai anggota perpustakaan dapat meminjam buku melalui Lembayung." },
  { tanya: "Bagaimana cara mencari buku yang diinginkan?", jawab: "Gunakan kolom pencarian untuk mengetik judul, penulis, atau kategori. Kamu juga bisa menyaring berdasarkan jenis buku." },
  { tanya: "Bagaimana kalau lupa mengembalikan buku?", jawab: "Keterlambatan dikenakan denda Rp1.000 per hari. Kembalikan secepatnya supaya dendanya tidak bertambah." },
  { tanya: "Bisakah memperpanjang masa pinjam?", jawab: "Bisa satu kali, selama peminjaman belum melewati tenggat." },
  { tanya: "Bagaimana jika buku yang dicari tidak ditemukan?", jawab: "Coba kata kunci lain atau tanyakan langsung ke petugas perpustakaan." },
];

export const aturanPinjam: AturanPinjam[] = [
  { nilai: "7 hari", label: "Lama pinjam" },
  { nilai: "3 buku", label: "Maksimal pinjam sekaligus" },
  { nilai: "1x", label: "Perpanjangan" },
  { nilai: "Rp1.000", label: "Denda per hari terlambat" },
];

export const jadwalOperasional: JadwalOperasional[] = [
  { label: "Senin – Kamis", hari: [1, 2, 3, 4], jam: { buka: "07.00", tutup: "15.00" } },
  { label: "Jumat", hari: [5], jam: { buka: "07.00", tutup: "11.30" } },
  { label: "Sabtu – Minggu", hari: [6, 0], jam: null },
];

// shortcut: tautan masih placeholder, ganti dengan akun/email resmi sekolah.
export const kontakLanding: KontakSosial[] = [
  { jenis: "instagram", label: "Instagram Lembayung", href: "#" },
  { jenis: "tiktok", label: "TikTok Lembayung", href: "#" },
  { jenis: "email", label: "Kirim email ke Lembayung", href: "#" },
  { jenis: "chat", label: "Chat dengan petugas perpustakaan", href: "#" },
];
