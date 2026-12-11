"use client";

import type { CSSProperties } from "react";
import { useWaktuJakarta } from "@/lib/useWaktuJakarta";
import type { JadwalOperasional } from "@/types";

export default function JadwalTabel({ jadwal }: { jadwal: JadwalOperasional[] }) {
  const waktu = useWaktuJakarta();

  return (
    <div className="mt-6 overflow-hidden rounded-2xl border-2 border-burgundy bg-cream shadow-lg shadow-burgundy/10">
      <table className="w-full text-sm">
        <caption className="sr-only">Jadwal buka perpustakaan</caption>
        <tbody className="divide-y divide-burgundy/20">
          {jadwal.map((j, i) => {
            const hariIni = waktu !== null && j.hari.includes(waktu.hari);
            return (
              <tr
                key={j.label}
                aria-current={hariIni ? "date" : undefined}
                style={{ "--jeda": `${300 + i * 150}ms` } as CSSProperties}
                className={`reveal-naik transition-colors duration-700 ${
                  hariIni
                    ? "bg-butter bg-[linear-gradient(110deg,transparent_40%,color-mix(in_oklab,var(--color-cream)_70%,transparent)_50%,transparent_60%)] bg-size-[250%_100%] motion-safe:animate-kilau"
                    : ""
                }`}
              >
                <th
                  scope="row"
                  className={`px-5 py-4 text-left font-display font-bold transition-shadow duration-500 ${
                    hariIni ? "shadow-[inset_5px_0_0_var(--color-burgundy)]" : ""
                  }`}
                >
                  {j.label}
                  {hariIni && (
                    <span className="ml-2 inline-block animate-muncul rounded-full bg-burgundy px-2 py-0.5 align-middle font-sans text-[10px] font-bold text-cream motion-reduce:animate-none">
                      Hari ini
                    </span>
                  )}
                </th>
                <td className={`px-5 py-4 text-right ${j.jam ? "" : "text-xs font-bold"}`}>
                  {j.jam ? `${j.jam.buka} – ${j.jam.tutup}` : "Tutup"}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
