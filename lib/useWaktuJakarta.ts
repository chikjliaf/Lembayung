"use client";

import { useEffect, useState } from "react";
import { waktuJakarta } from "@/lib/utils";

/** Hari & menit sekarang di Asia/Jakarta, diperbarui tiap menit. null saat render server (hindari hydration mismatch). */
export function useWaktuJakarta() {
  const [waktu, setWaktu] = useState<ReturnType<typeof waktuJakarta> | null>(null);

  useEffect(() => {
    const perbarui = () => setWaktu(waktuJakarta());
    perbarui();
    const id = setInterval(perbarui, 60_000);
    return () => clearInterval(id);
  }, []);

  return waktu;
}
