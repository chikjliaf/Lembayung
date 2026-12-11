export type JenisBuku = "pelajaran" | "fiksi";

export type Buku = {
  id: number;
  judul: string;
  penulis: string;
  jenis: JenisBuku;
  label: string; 
  sampul: string;
  tersedia: boolean;
};

export type Ulasan = {
  id: number;
  nama: string;
  kelas: string;
  komentar: string;
  rating: number;
  foto: string;
};

export type LangkahPinjam = {
  nomor: number;
  judul: string;
  deskripsi: string;
};

export type Faq = {
  tanya: string;
  jawab: string;
};

export type Statistik = {
  buku: number;
  anggota: number;
  kategori: number;
};

export type AturanPinjam = {
  nilai: string;
  label: string;
};

/** hari: 0 = Minggu … 6 = Sabtu (sama dengan Date.getDay). jam null = tutup. */
export type JadwalOperasional = {
  label: string;
  hari: number[];
  jam: { buka: string; tutup: string } | null;
};

export type KontakSosial = {
  jenis: "instagram" | "tiktok" | "email" | "chat";
  label: string;
  href: string;
};
