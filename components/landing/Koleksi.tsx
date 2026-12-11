"use client";

import { useState } from "react";
import BookCard from "@/components/ui/BookCard";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import WaveDivider from "@/components/ui/WaveDivider";
import { bukuLanding } from "@/data/mock";
import type { JenisBuku } from "@/types";

type Filter = "semua" | JenisBuku;

const filters: { value: Filter; label: string }[] = [
  { value: "semua", label: "Semua" },
  { value: "pelajaran", label: "Buku pelajaran" },
  { value: "fiksi", label: "Fiksi" },
];

export default function Koleksi() {
  const [filter, setFilter] = useState<Filter>("semua");
  const buku = filter === "semua" ? bukuLanding : bukuLanding.filter((b) => b.jenis === filter);

  return (
    <section id="koleksi" className="bg-babyblue pt-12 md:pt-16">
      <div className="mx-auto max-w-5xl px-6 pb-14 text-center md:pb-20">
        <Reveal>
          <h2 className="font-display text-3xl font-bold md:text-4xl">Koleksi kami</h2>
        </Reveal>
        <Reveal jeda={120}>
          <p className="mt-3 text-burgundy/80">20 buku pelajaran dan 20 fiksi, siap dipinjam.</p>
        </Reveal>

        <Reveal jeda={240} className="mt-7 flex flex-wrap justify-center gap-2">
          {filters.map((f) => (
            <button
              key={f.value}
              type="button"
              aria-pressed={filter === f.value}
              onClick={() => setFilter(f.value)}
              className={`rounded-full border-2 border-burgundy px-5 py-1.5 text-xs font-bold transition duration-300 hover:-translate-y-0.5 active:scale-95 motion-reduce:transition-none ${
                filter === f.value ? "bg-burgundy text-cream" : "bg-cream hover:bg-butter"
              }`}
            >
              {f.label}
            </button>
          ))}
        </Reveal>

        <div
          role="region"
          aria-label="Daftar buku"
          tabIndex={0}
          className="-mx-6 mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-4 pt-4 text-left justify-center-safe"
        >
          {buku.map((b, i) => (
            // key ikut filter, supaya kartu dimunculkan ulang setiap filter diganti
            <Reveal key={`${filter}-${b.id}`} jeda={i * 90} className="shrink-0 snap-start">
              <BookCard buku={b} />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-8">
          <Button href="/koleksi">Lihat semua buku</Button>
        </Reveal>
      </div>

      <WaveDivider className="text-cream" />
    </section>
  );
}
