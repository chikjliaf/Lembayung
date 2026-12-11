import type { CSSProperties } from "react";
import { Sparkle } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import WaveDivider from "@/components/ui/WaveDivider";
import { aturanPinjam } from "@/data/mock";

const MIRING = ["-3deg", "2deg", "-1.5deg", "3deg"];
const DURASI_ANGIN = ["4.6s", "5.4s", "5s", "5.8s"];
const BENTUK = "M1,1 H149 V259 L75,219 L1,259 Z";

export default function Aturan() {
  return (
    <section id="aturan" className="bg-babyblue pt-12 md:pt-16">
      <div className="mx-auto max-w-5xl px-6 pb-14 md:pb-20">
        <Reveal>
          <h2 className="text-center font-display text-3xl font-bold md:text-4xl">
            Aturan Singkat yang Perlu Kamu Tahu
          </h2>
        </Reveal>

        <Reveal jeda={150} className="relative mt-10">
          <span
            aria-hidden="true"
            className="absolute inset-x-0 top-0 hidden h-1.5 origin-left scale-x-0 rounded-full bg-burgundy transition-[scale] delay-200 duration-1000 ease-out in-data-[tampil=true]:scale-x-100 motion-reduce:scale-x-100 motion-reduce:transition-none md:block"
          />
          <ul className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 md:gap-x-8">
            {aturanPinjam.map((a, i) => {
              const butter = i % 2 === 0;
              return (
                <li
                  key={a.label}
                  style={
                    {
                      "--miring": MIRING[i % MIRING.length],
                      "--durasi": DURASI_ANGIN[i % DURASI_ANGIN.length],
                    } as CSSProperties
                  }
                  className="relative mx-auto aspect-[150/260] w-full max-w-[150px] origin-top rotate-(--miring) motion-safe:animate-angin motion-safe:hover:animate-ayun not-hover:[animation-duration:var(--durasi)]"
                >
                  <div
                    style={{ animationDelay: `${600 + i * 200}ms` }}
                    className="absolute inset-0 origin-top motion-safe:in-data-[tampil=true]:animate-gantung"
                  >
                    <svg
                      viewBox="0 0 150 260"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                      className={`absolute inset-0 h-full w-full drop-shadow-lg drop-shadow-burgundy/15 ${butter ? "fill-butter" : "fill-cream"}`}
                    >
                      <path d={BENTUK} className="stroke-burgundy" strokeWidth="2" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
                    </svg>
                    <span aria-hidden="true" className="absolute left-1/2 top-2 h-3.5 w-3.5 -translate-x-1/2 rounded-full border-2 border-burgundy bg-cream" />

                    <div className="relative flex h-[84%] flex-col items-center justify-center px-3 text-center">
                      <p className="font-display text-2xl font-bold md:text-3xl">{a.nilai}</p>
                      <p className="mt-1 text-xs leading-snug text-burgundy/80">{a.label}</p>
                    </div>
                    <span aria-hidden="true" className="absolute bottom-[25%] left-1/2 -translate-x-1/2">
                      {butter ? (
                        <Sparkle
                          style={{ animationDelay: `${i * -0.6}s` }}
                          className="h-3.5 w-3.5 fill-burgundy motion-safe:animate-kerlip"
                        />
                      ) : (
                        <span className="block h-2.5 w-2.5 rounded-full border-2 border-burgundy" />
                      )}
                    </span>
                  </div>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>

      <WaveDivider className="text-butter" />
    </section>
  );
}
