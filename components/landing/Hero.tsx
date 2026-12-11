import Image from "next/image";
import Button from "@/components/ui/Button";
import WaveDivider from "@/components/ui/WaveDivider";
import CountUp from "@/components/ui/CountUp";
import { Butterfly, Sun } from "@/components/ui/Sticker";
import { statistik } from "@/data/mock";

const statistikHero = [
  { nilai: statistik.buku, akhiran: "", label: "Buku" },
  { nilai: statistik.anggota, akhiran: "+", label: "Anggota" },
  { nilai: statistik.kategori, akhiran: "", label: "Kategori" },
];

const JUDUL = "Temukan Ceritamu, Buka Dunia Baru!";

export default function Hero() {
  return (
    <section
      id="beranda"
      className="relative overflow-hidden bg-[repeating-linear-gradient(90deg,var(--color-butter)_0_64px,var(--color-cream)_64px_128px)]"
    >
      <div className="mx-auto grid max-w-5xl items-center gap-14 px-6 pb-12 pt-12 md:grid-cols-[1.15fr_1fr] md:pb-16 md:pt-16">
        <div className="relative rounded-3xl border-2 border-burgundy bg-cream p-8 shadow-xl shadow-burgundy/10 animate-muncul motion-reduce:animate-none md:p-10">
          <h1 aria-label={JUDUL} className="font-display text-4xl font-bold leading-tight lg:text-5xl">
            {JUDUL.split(" ").map((kata, i) => (
              <span key={i} aria-hidden="true">
                <span
                  className="inline-block animate-kata motion-reduce:animate-none"
                  style={{ animationDelay: `${0.3 + i * 0.12}s` }}
                >
                  {kata}
                </span>{" "}
              </span>
            ))}
          </h1>
          <p className="mt-5 max-w-md leading-relaxed">
            Setiap buku menyimpan cerita dan pengetahuan yang menunggu untuk ditemukan.
            Jelajahi koleksi buku di Lembayung, temukan bacaan favoritmu, dan nikmati
            pengalaman meminjam buku dengan lebih mudah.
          </p>
          <div className="mt-7">
            <Button href="/login">Mulai Meminjam</Button>
          </div>
          <dl className="mt-7 grid grid-cols-3 divide-x divide-burgundy/25 border-t border-burgundy/25 pt-5 text-center">
            {statistikHero.map((s) => (
              <div key={s.label} className="flex flex-col-reverse px-2">
                <dt className="mt-1 text-[10px] font-bold uppercase tracking-wider text-burgundy/70">{s.label}</dt>
                <dd className="font-display text-2xl font-bold md:text-3xl">
                  <CountUp nilai={s.nilai} akhiran={s.akhiran} />
                </dd>
              </div>
            ))}
          </dl>
          <Sun className="absolute -bottom-6 -left-6 h-14 w-14 animate-putar-pelan motion-reduce:animate-none" />
        </div>

        <div className="relative ml-auto w-[78%] max-w-sm animate-masuk-kanan motion-reduce:animate-none md:mr-0 xl:-mr-10">
          <Image
            src="/img/hero-pintu-polos.png"
            alt=""
            width={468}
            height={495}
            preload
            className="h-auto w-full"
          />
          <Image
            src="/img/hero-anak.png"
            alt="Anak berkacamata sedang membaca buku di depan pintu"
            width={1022}
            height={1184}
            preload
            className="absolute -bottom-3 -left-[22%] h-auto w-[68%] drop-shadow-lg animate-melayang motion-reduce:animate-none"
          />
          <span className="absolute -right-3 -top-3 animate-terbang motion-reduce:animate-none">
            <Butterfly className="h-14 w-14 animate-kepak motion-reduce:animate-none" />
          </span>
        </div>
      </div>

      <WaveDivider className="text-cream" />
    </section>
  );
}
