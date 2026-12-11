import type { JadwalOperasional } from "@/types";

const NAMA_HARI = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];

export type StatusBuka =
  | { buka: true; jamBuka: string; jamTutup: string }
  | { buka: false; bukaLagi: { hari: string; jam: string } | null };

const keMenit = (jam: string) => {
  const [h, m] = jam.split(".").map(Number);
  return h * 60 + m;
};

export function hitungStatusBuka(jadwal: JadwalOperasional[], hari: number, menit: number): StatusBuka {
  const jamPada = (h: number) => jadwal.find((j) => j.hari.includes(h))?.jam ?? null;

  const hariIni = jamPada(hari);
  if (hariIni && menit >= keMenit(hariIni.buka) && menit < keMenit(hariIni.tutup)) {
    return { buka: true, jamBuka: hariIni.buka, jamTutup: hariIni.tutup };
  }

  for (let i = 0; i <= 7; i++) {
    const h = (hari + i) % 7;
    const jam = jamPada(h);
    if (!jam || (i === 0 && menit >= keMenit(jam.buka))) continue;
    return { buka: false, bukaLagi: { hari: i === 0 ? "hari ini" : NAMA_HARI[h], jam: jam.buka } };
  }
  return { buka: false, bukaLagi: null };
}

const HARI_INGGRIS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function waktuJakarta(tanggal: Date = new Date()): { hari: number; menit: number } {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Jakarta",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(tanggal);
  const ambil = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  return {
    hari: HARI_INGGRIS.indexOf(ambil("weekday")),
    menit: Number(ambil("hour")) * 60 + Number(ambil("minute")),
  };
}
