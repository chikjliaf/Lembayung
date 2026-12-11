import Image from "next/image";
import { Check } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { Butterfly } from "@/components/ui/Sticker";
import WaveDivider from "@/components/ui/WaveDivider";
import { poinTentang } from "@/data/mock";

const BLOB_PATH =
  "M0.55,0.02 C0.8,0 0.99,0.2 0.99,0.48 C0.99,0.77 0.8,0.98 0.52,0.98 C0.3,0.99 0.12,0.9 0.07,0.74 C0.04,0.63 0.11,0.57 0.06,0.47 C0.01,0.35 0.05,0.2 0.17,0.12 C0.27,0.05 0.4,0.03 0.55,0.02 Z";

function BlobPhoto() {
  return (
    <Reveal dari="kiri" className="relative mx-auto w-full max-w-md">
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <clipPath id="tentang-blob" clipPathUnits="objectBoundingBox">
          <path d={BLOB_PATH} />
        </clipPath>
      </svg>

      <div className="group relative aspect-[5/4] animate-napas motion-reduce:animate-none">
        <div className="absolute inset-0 [clip-path:url(#tentang-blob)]">
          <Image
            src="/img/tentang-rak.jpg"
            alt="Rak-rak buku tertata rapi di perpustakaan"
            fill
            sizes="(min-width: 768px) 28rem, 100vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-110 motion-reduce:transition-none"
          />
        </div>
        <svg
          viewBox="0 0 1 1"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full text-burgundy"
          aria-hidden="true"
        >
          <path d={BLOB_PATH} fill="none" stroke="currentColor" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        </svg>
      </div>

      <span
        aria-hidden="true"
        className="absolute -left-1 bottom-6 h-5 w-5 animate-melayang rounded-full border-2 border-burgundy bg-cream motion-reduce:animate-none"
      />
      <span
        aria-hidden="true"
        style={{ animationDelay: "-2s" }}
        className="absolute bottom-1 left-5 h-3 w-3 animate-melayang rounded-full border-2 border-burgundy bg-cream motion-reduce:animate-none"
      />
      <span className="absolute -top-4 right-4 animate-terbang motion-reduce:animate-none md:right-0">
        <Butterfly className="h-12 w-12 animate-kepak motion-reduce:animate-none" />
      </span>
    </Reveal>
  );
}

export default function Tentang() {
  return (
    <section id="tentang" className="bg-cream pt-16 md:pt-24">
      <div className="mx-auto grid max-w-5xl items-center gap-12 px-6 pb-16 md:grid-cols-2 md:pb-24">
        <BlobPhoto />

        <div>
          <Reveal>
            <h2 className="font-display text-3xl font-bold leading-snug">
              Setiap Rak Adalah Pintu Menuju{" "}
              <span className="bg-[linear-gradient(transparent_62%,var(--color-butter)_62%)] bg-no-repeat [background-size:var(--sorot,0%)_100%] transition-[background-size] delay-500 duration-700 ease-out in-data-[tampil=true]:[--sorot:100%] motion-reduce:transition-none">
                Dunia Baru
              </span>
            </h2>
          </Reveal>
          <Reveal jeda={150}>
            <p className="mt-5 leading-relaxed text-burgundy/80">
              Lembayung hadir sebagai perpustakaan digital sekolah yang memudahkan seluruh warga
              sekolah untuk menemukan, meminjam, dan mengembalikan buku dengan lebih praktis.
              Melalui satu platform, kegiatan perpustakaan menjadi lebih mudah, terorganisir, dan
              menyenangkan.
            </p>
          </Reveal>
          <ul className="mt-6 space-y-3">
            {poinTentang.map((poin, i) => (
              <li key={poin}>
                <Reveal dari="kanan" jeda={300 + i * 150} className="group flex items-center gap-3">
                  <span className="reveal-pop grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 border-burgundy bg-butter group-hover:rotate-12">
                    <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" />
                  </span>
                  {poin}
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <WaveDivider className="text-babyblue" />
    </section>
  );
}
