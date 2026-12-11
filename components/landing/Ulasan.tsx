import type { ComponentType } from "react";
import Image from "next/image";
import { BookOpen, Heart, Quote, Sparkle, Star } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import StarRating from "@/components/ui/StarRating";
import { Butterfly } from "@/components/ui/Sticker";
import WaveDivider from "@/components/ui/WaveDivider";
import { ulasanLanding } from "@/data/mock";
import type { Ulasan as DataUlasan } from "@/types";

const STRIP = ["bg-burgundy text-cream", "bg-babyblue text-burgundy", "bg-butter text-burgundy"];

type IkonLatar = { Ikon: ComponentType<{ className?: string }>; posisi: string; ukuran: string; durasi: string; jeda: string };

const IKON_LATAR: IkonLatar[] = [
  { Ikon: Sparkle, posisi: "left-[4%] top-[12%]", ukuran: "h-7 w-7", durasi: "5s", jeda: "0s" },
  { Ikon: BookOpen, posisi: "right-[6%] top-[18%]", ukuran: "h-10 w-10", durasi: "7s", jeda: "-2s" },
  { Ikon: Heart, posisi: "left-[8%] top-[58%]", ukuran: "h-8 w-8", durasi: "6s", jeda: "-1s" },
  { Ikon: Quote, posisi: "right-[3%] top-[62%]", ukuran: "h-12 w-12", durasi: "8s", jeda: "-3s" },
  { Ikon: Star, posisi: "left-[46%] top-[6%]", ukuran: "h-5 w-5", durasi: "4.5s", jeda: "-2.5s" },
  { Ikon: Sparkle, posisi: "right-[20%] bottom-[12%]", ukuran: "h-6 w-6", durasi: "5.5s", jeda: "-4s" },
  { Ikon: BookOpen, posisi: "left-[22%] bottom-[8%]", ukuran: "h-7 w-7", durasi: "6.5s", jeda: "-1.5s" },
];

function KartuUlasan({ ulasan }: { ulasan: DataUlasan }) {
  const warna = ulasanLanding.indexOf(ulasan);
  return (
    <article className="group relative mx-auto h-full w-full max-w-xs rounded-3xl bg-cream px-5 pb-14 pt-6 text-burgundy shadow-xl transition duration-300 ease-out hover:-translate-y-4 hover:rotate-1 hover:shadow-2xl motion-reduce:transition-none">
      <Image
        src={ulasan.foto}
        alt={`Foto ${ulasan.nama}`}
        width={64}
        height={64}
        className="absolute -top-6 right-4 h-16 w-16 rounded-full object-cover ring-4 ring-butter transition-[scale,rotate] duration-300 group-hover:rotate-6 group-hover:scale-110"
      />
      <h3 className="pr-16 font-display font-bold">{ulasan.nama}</h3>
      <p className="pr-16 text-xs text-burgundy/70">{ulasan.kelas}</p>
      <hr className="my-3 border-burgundy/15" />
      <p className="text-sm leading-relaxed">&ldquo;{ulasan.komentar}&rdquo;</p>

      <div className={`absolute bottom-0 left-0 rounded-bl-3xl rounded-tr-2xl px-4 py-2.5 ${STRIP[warna % STRIP.length]}`}>
        <StarRating rating={ulasan.rating} />
      </div>
      <Quote
        aria-hidden="true"
        className="absolute bottom-4 right-5 h-6 w-6 rotate-180 fill-babyblue text-babyblue motion-safe:group-hover:animate-goyang"
      />
    </article>
  );
}

export default function Ulasan() {
  return (
    <section id="ulasan" className="relative overflow-hidden bg-burgundy pt-12 md:pt-16">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {IKON_LATAR.map(({ Ikon, posisi, ukuran, durasi, jeda }, i) => (
          <span
            key={i}
            style={{ animationDuration: durasi, animationDelay: jeda }}
            className={`absolute ${posisi} text-butter/20 motion-safe:animate-melayang-putar`}
          >
            <Ikon className={`${ukuran} fill-current`} />
          </span>
        ))}
        <span className="absolute left-0 top-[38%] motion-safe:animate-seberang motion-reduce:hidden">
          <Butterfly className="h-12 w-12 animate-kepak" />
        </span>
      </div>

      <div className="relative mx-auto max-w-5xl px-6 pb-14 md:pb-20">
        <Reveal>
          <h2 className="text-center font-display text-3xl font-bold text-cream md:text-4xl">Apa Kata Mereka?!</h2>
        </Reveal>

        <ul className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {ulasanLanding.map((u, i) => (
            <li key={u.id} className={i === 2 ? "md:col-span-2 lg:col-span-1" : undefined}>
              <Reveal jeda={150 + i * 150} className="pt-9">
                <div style={{ animationDelay: `${i * -1.4}s` }} className="motion-safe:animate-melayang">
                  <KartuUlasan ulasan={u} />
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>

      <WaveDivider className="relative text-cream" />
    </section>
  );
}
