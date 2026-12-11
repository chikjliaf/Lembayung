"use client";

import { useEffect, useRef, useState } from "react";

type CountUpProps = {
  nilai: number;
  akhiran?: string;
  durasi?: number;
};

export default function CountUp({ nilai, akhiran = "", durasi = 1400 }: CountUpProps) {
  const [angka, setAngka] = useState(nilai);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const mulai = performance.now();
      const langkah = (now: number) => {
        const t = Math.min((now - mulai) / durasi, 1);
        setAngka(Math.round(nilai * (1 - (1 - t) ** 3)));
        if (t < 1) frame = requestAnimationFrame(langkah);
      };
      setAngka(0);
      frame = requestAnimationFrame(langkah);
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [nilai, durasi]);

  return (
    <span ref={ref} className="tabular-nums">
      <span className="sr-only">{nilai}{akhiran}</span>
      <span aria-hidden="true">{angka}{akhiran}</span>
    </span>
  );
}
