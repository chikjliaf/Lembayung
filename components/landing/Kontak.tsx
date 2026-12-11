import type { CSSProperties, ReactNode } from "react";
import { Mail, MessageCircle, Sparkle } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { Butterfly } from "@/components/ui/Sticker";
import { kontakLanding } from "@/data/mock";
import type { KontakSosial } from "@/types";

const garis = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

const ikon: Record<KontakSosial["jenis"], ReactNode> = {
  instagram: (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" {...garis}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </svg>
  ),
  tiktok: (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" {...garis}>
      <path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5" />
      <path d="M14 3c.4 2.6 2.4 4.6 5 4.8" />
    </svg>
  ),
  email: <Mail className="h-5 w-5" aria-hidden="true" />,
  chat: <MessageCircle className="h-5 w-5" aria-hidden="true" />,
};

export default function Kontak() {
  return (
    <footer id="kontak" className="relative overflow-hidden bg-burgundy text-cream">
      <div className="mx-auto max-w-5xl px-6 pb-12 pt-8 text-center md:pb-16">
        <Reveal className="flex items-center justify-center gap-3">
          <Sparkle aria-hidden="true" className="h-4 w-4 fill-butter text-butter motion-safe:animate-kerlip" />
          <h2 className="font-display text-3xl font-bold md:text-4xl">Mari Terhubung</h2>
          <Sparkle
            aria-hidden="true"
            style={{ animationDelay: "-1.2s" }}
            className="h-4 w-4 fill-butter text-butter motion-safe:animate-kerlip"
          />
        </Reveal>
        <Reveal jeda={150}>
          <ul className="mt-7 flex justify-center gap-4">
            {kontakLanding.map((k, i) => (
              <li
                key={k.jenis}
                style={{ "--jeda": `${150 + i * 120}ms`, animationDelay: `${i * 0.35}s` } as CSSProperties}
                className="reveal-pop motion-safe:animate-gelombang"
              >
                <a
                  href={k.href}
                  aria-label={k.label}
                  className="grid h-12 w-12 place-items-center rounded-full border-2 border-cream bg-butter text-burgundy transition duration-300 hover:-translate-y-1.5 hover:rotate-12 hover:bg-cream active:scale-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-butter motion-reduce:transition-none"
                >
                  {ikon[k.jenis]}
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      <span aria-hidden="true" className="absolute bottom-10 right-4 motion-safe:animate-terbang md:right-12">
        <Butterfly className="h-12 w-12 motion-safe:animate-kepak md:h-16 md:w-16" />
      </span>

      <div className="border-t border-cream/15">
        <Reveal jeda={500}>
          <p className="mx-auto max-w-5xl px-6 py-5 text-center text-xs text-cream/70">
            © 2026 Lembayung. Tempat cerita bertemu senja.
          </p>
        </Reveal>
      </div>
    </footer>
  );
}
