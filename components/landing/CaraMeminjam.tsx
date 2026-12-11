import type { CSSProperties } from "react";
import { BookOpen } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import WaveDivider from "@/components/ui/WaveDivider";
import { langkahPinjam } from "@/data/mock";

const JEDA_PER_LANGKAH = 350;

// kuning mengisi langkah 1 → 4 bergantian, lalu memudar dan mengulang (keyframes langkah-N & buku-jalan di globals.css)
const ISI_KUNING = [
  "motion-safe:in-data-[tampil=true]:animate-langkah-1",
  "motion-safe:in-data-[tampil=true]:animate-langkah-2",
  "motion-safe:in-data-[tampil=true]:animate-langkah-3",
  "motion-safe:in-data-[tampil=true]:animate-langkah-4",
];

export default function CaraMeminjam() {
  return (
    <section id="cara-meminjam" className="bg-cream pt-12 md:pt-16">
      <div className="mx-auto max-w-5xl px-6 pb-14 md:pb-20">
        <div className="text-center">
          <Reveal>
            <h2 className="font-display text-3xl font-bold md:text-4xl">Pinjam buku dalam 4 langkah</h2>
          </Reveal>
          <Reveal jeda={120}>
            <p className="mt-3 text-burgundy/80">Dari masuk sampai kembali, semuanya ringkas.</p>
          </Reveal>
        </div>

        <Reveal jeda={200}>
          <ol className="relative mx-auto mt-12 grid max-w-sm gap-8 md:mt-16 md:max-w-none md:grid-cols-4 md:gap-6">
            <span
              aria-hidden="true"
              className="absolute bottom-8 left-8 top-8 origin-top scale-y-0 border-l-2 border-dashed border-burgundy/60 transition-[scale] delay-300 duration-[1400ms] ease-in-out in-data-[tampil=true]:scale-y-100 motion-reduce:scale-100 motion-reduce:transition-none md:bottom-auto md:left-[12.5%] md:right-[12.5%] md:origin-left md:scale-x-0 md:scale-y-100 md:border-l-0 md:border-t-2 md:in-data-[tampil=true]:scale-x-100 md:motion-reduce:scale-100"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-10 left-[12.5%] hidden -translate-x-1/2 opacity-0 md:block motion-safe:in-data-[tampil=true]:animate-buku-jalan"
            >
              <BookOpen className="h-8 w-8 animate-melayang fill-butter text-burgundy motion-reduce:animate-none" strokeWidth={2} />
            </span>
            {langkahPinjam.map((l, i) => (
              <li
                key={l.nomor}
                style={{ "--jeda": `${200 + i * JEDA_PER_LANGKAH}ms` } as CSSProperties}
                className="group relative flex items-center gap-5 md:flex-col md:gap-0 md:text-center"
              >
                <span
                  className={`reveal-pop relative grid h-16 w-16 shrink-0 place-items-center rounded-full border-[3px] border-burgundy bg-white font-display text-2xl font-bold group-hover:-translate-y-1.5 group-hover:-rotate-6 ${
                    ISI_KUNING[i % ISI_KUNING.length]
                  } ${l.nomor === 1 ? "motion-reduce:bg-butter" : ""}`}
                >
                  {l.nomor}
                </span>
                <div className="reveal-naik md:mt-4">
                  <h3 className="font-display text-lg font-bold">{l.judul}</h3>
                  <p className="mt-1 text-sm text-burgundy/80">{l.deskripsi}</p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>

      <WaveDivider className="text-babyblue" />
    </section>
  );
}
