"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import WaveDivider from "@/components/ui/WaveDivider";
import { faqLanding } from "@/data/mock";

export default function Faq() {
  const [terbuka, setTerbuka] = useState<number | null>(null);

  return (
    <section id="faq" className="bg-cream pt-12 md:pt-16">
      <div className="mx-auto max-w-3xl px-6 pb-14 md:pb-20">
        <div className="text-center">
          <h2 className="font-display text-3xl font-bold md:text-4xl">Pertanyaan yang Sering Ditanyakan</h2>
        </div>

        <ul className="mt-10 space-y-4">
          {faqLanding.map((f, i) => {
            const buka = terbuka === i;
            return (
              <li key={f.tanya} className="overflow-hidden rounded-2xl border-2 border-burgundy bg-cream">
                <h3>
                  <button
                    type="button"
                    id={`faq-tombol-${i}`}
                    aria-expanded={buka}
                    aria-controls={`faq-panel-${i}`}
                    onClick={() => setTerbuka(buka ? null : i)}
                    className={`flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-display font-bold transition-colors hover:bg-butter/40 ${
                      buka ? "bg-butter/40" : ""
                    }`}
                  >
                    {f.tanya}
                    <ChevronDown
                      aria-hidden="true"
                      className={`h-5 w-5 shrink-0 transition-transform duration-300 motion-reduce:transition-none ${buka ? "rotate-180" : ""}`}
                    />
                  </button>
                </h3>
                <div
                  id={`faq-panel-${i}`}
                  role="region"
                  aria-labelledby={`faq-tombol-${i}`}
                  inert={!buka}
                  className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${
                    buka ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="border-t border-burgundy/20 px-5 py-4 text-sm leading-relaxed text-burgundy/80">{f.jawab}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      <WaveDivider className="text-burgundy" />
    </section>
  );
}
