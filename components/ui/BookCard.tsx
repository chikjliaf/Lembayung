import Image from "next/image";
import Badge from "@/components/ui/Badge";
import type { Buku } from "@/types";

export default function BookCard({ buku }: { buku: Buku }) {
  return (
    <article className="group w-36 shrink-0 snap-start">
      <div className="relative aspect-[2/3] overflow-hidden rounded-2xl shadow-lg shadow-burgundy/20 transition duration-300 ease-out group-hover:-translate-y-2 group-hover:-rotate-2 group-hover:shadow-xl group-hover:shadow-burgundy/30 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0 motion-reduce:group-hover:rotate-0">
        <Image
          src={buku.sampul}
          alt={`Sampul buku ${buku.judul}`}
          fill
          sizes="144px"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full bg-linear-[110deg] from-transparent from-30% via-white/45 via-50% to-transparent to-70% transition-transform duration-700 ease-out group-hover:translate-x-full motion-reduce:hidden"
        />
        <div className="absolute inset-x-2 top-2 flex items-start justify-between gap-1">
          <Badge variant="white" className="px-2! py-0.5! text-[10px]!">
            {buku.jenis === "pelajaran" ? "Pelajaran" : "Fiksi"}
          </Badge>
          <Badge variant="burgundy" className="px-2! py-0.5! text-[9px]! tracking-wide">
            {buku.label}
          </Badge>
        </div>
      </div>

      <h3 className="mt-3 font-display text-sm font-bold leading-snug transition-colors group-hover:text-burgundy/75">{buku.judul}</h3>
      <p className="mt-0.5 text-xs text-burgundy/70">{buku.penulis}</p>
      <Badge variant={buku.tersedia ? "butter" : "burgundy"} className="mt-2 px-2.5! py-0.5! text-[10px]!">
        {buku.tersedia ? "Tersedia" : "Dipinjam"}
      </Badge>
    </article>
  );
}
