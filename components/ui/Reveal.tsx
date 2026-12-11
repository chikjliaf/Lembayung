"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** arah datangnya elemen */
  dari?: "bawah" | "kiri" | "kanan";
  /** jeda dalam milidetik, untuk efek berurutan */
  jeda?: number;
};

export default function Reveal({ children, className = "", dari = "bawah", jeda = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [tampil, setTampil] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTampil(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-reveal={dari}
      data-tampil={tampil}
      style={{ "--jeda": `${jeda}ms` } as CSSProperties}
      className={className}
    >
      {children}
    </div>
  );
}
