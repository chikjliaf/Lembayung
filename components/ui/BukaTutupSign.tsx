"use client";

import type { CSSProperties } from "react";
import { Butterfly } from "@/components/ui/Sticker";
import { useWaktuJakarta } from "@/lib/useWaktuJakarta";
import { hitungStatusBuka } from "@/lib/utils";
import type { JadwalOperasional } from "@/types";

export default function BukaTutupSign({ jadwal }: { jadwal: JadwalOperasional[] }) {
  const waktu = useWaktuJakarta();
  const status = waktu ? hitungStatusBuka(jadwal, waktu.hari, waktu.menit) : null;

  const tutup = status?.buka === false;

  return (
    <div
      style={{ "--miring": "3deg" } as CSSProperties}
      className="relative mx-auto w-64 origin-top rotate-(--miring) pt-14 motion-safe:animate-papan motion-safe:hover:animate-ayun sm:w-72"
    >
      <svg viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden="true" className="absolute inset-x-0 top-0 h-14 w-full text-burgundy">
        <path d="M14,20 L50,2 L86,20" fill="none" stroke="currentColor" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      </svg>
      <span aria-hidden="true" className="absolute left-1/2 top-0 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-burgundy bg-cream" />

      <div
        aria-live="polite"
        className={`relative rounded-2xl border-2 border-burgundy px-6 pb-7 pt-8 text-center shadow-xl shadow-burgundy/20 transition-colors ${
          tutup ? "bg-burgundy text-cream" : "bg-cream"
        }`}
      >
        <span aria-hidden="true" className="absolute left-[11%] top-3 h-3 w-3 rounded-full border-2 border-current" />
        <span aria-hidden="true" className="absolute right-[11%] top-3 h-3 w-3 rounded-full border-2 border-current" />
        <span className="absolute -right-5 -top-5 motion-safe:animate-terbang">
          <Butterfly className="h-11 w-11 motion-safe:animate-kepak" />
        </span>

        <p className="text-[10px] font-bold uppercase tracking-[0.2em] opacity-70">Sekarang</p>
        <p className="mt-1 font-display text-6xl font-bold tracking-wide">
          {status === null ? "…" : status.buka ? "BUKA" : "TUTUP"}
        </p>

        {status?.buka && (
          <>
            <p className="mx-auto mt-3 w-fit rounded-full border-2 border-burgundy bg-butter px-4 py-1 text-xs font-bold">
              Hari ini {status.jamBuka} – {status.jamTutup}
            </p>
            <p className="mt-2 text-sm opacity-80">Tutup pukul {status.jamTutup}</p>
          </>
        )}
        {status?.buka === false && status.bukaLagi && (
          <p className="mx-auto mt-3 w-fit rounded-full border-2 border-cream px-4 py-1 text-xs font-bold">
            Buka lagi {status.bukaLagi.hari} {status.bukaLagi.jam}
          </p>
        )}
        {status === null && <p className="mt-3 text-sm opacity-70">Memeriksa jam buka…</p>}
      </div>
    </div>
  );
}
