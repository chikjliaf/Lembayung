"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import Button from "@/components/ui/Button";

const menu = [
  { label: "BERANDA", id: "beranda" },
  { label: "KOLEKSI", id: "koleksi" },
  { label: "ULASAN", id: "ulasan" },
  { label: "KONTAK", id: "kontak" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [aktif, setAktif] = useState(menu[0].id);
  const headerRef = useRef<HTMLElement>(null);
  const terkunci = useRef(false);

  useEffect(() => {
    const perbarui = () => {
      if (terkunci.current) return;
      const batas = (headerRef.current?.offsetHeight ?? 0) + 8;
      const diDasar = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      let id = menu[0].id;
      for (const m of menu) {
        const el = document.getElementById(m.id);
        if (el && el.getBoundingClientRect().top <= batas) id = m.id;
      }
      setAktif(diDasar ? menu[menu.length - 1].id : id);
    };
    perbarui();
    window.addEventListener("scroll", perbarui, { passive: true });
    return () => window.removeEventListener("scroll", perbarui);
  }, []);

  const pilih = (id: string) => {
    setOpen(false);
    setAktif(id);
    // tahan scroll-spy selama scroll halus, supaya sorotan tidak loncat ke menu yang dilewati
    terkunci.current = true;
    const lepas = () => {
      terkunci.current = false;
    };
    window.addEventListener("scrollend", lepas, { once: true });
    setTimeout(lepas, 1500);
  };

  return (
    <header ref={headerRef} className="sticky top-0 z-50 bg-burgundy text-cream">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
        <Link href="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
          <Image src="/img/logo.png" alt="Logo Lembayung" width={1204} height={1254} className="h-12 w-auto" />
          <span className="font-display text-xl font-bold text-butter">Lembayung</span>
        </Link>

        <div className="flex items-center gap-6">
          <ul className="hidden gap-6 text-xs font-bold tracking-wide md:flex">
            {menu.map((m) => (
              <li key={m.id}>
                <a
                  href={`#${m.id}`}
                  onClick={() => pilih(m.id)}
                  aria-current={aktif === m.id ? "location" : undefined}
                  className={`relative py-1 transition-colors duration-300 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:rounded-full after:bg-butter after:transition-transform after:duration-300 hover:text-butter hover:after:scale-x-100 focus-visible:text-butter focus-visible:after:scale-x-100 ${
                    aktif === m.id ? "text-butter after:scale-x-100" : "after:scale-x-0"
                  }`}
                >
                  {m.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="hidden items-center gap-2 sm:flex">
            <Button href="/login" variant="ghost" size="sm">Masuk</Button>
            <Button href="/daftar" variant="ghost" size="sm">Daftar</Button>
          </div>
          <button
            type="button"
            className="rounded-full p-2 hover:bg-cream/10 md:hidden"
            aria-label={open ? "Tutup menu" : "Buka menu"}
            aria-expanded={open}
            aria-controls="menu-mobile"
            onClick={() => setOpen(!open)}
          >
            {open ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="menu-mobile" className="border-t border-cream/20 px-6 pb-5 md:hidden">
          <ul className="flex flex-col text-sm font-bold tracking-wide">
            {menu.map((m) => (
              <li key={m.id}>
                <a
                  href={`#${m.id}`}
                  onClick={() => pilih(m.id)}
                  aria-current={aktif === m.id ? "location" : undefined}
                  className={`block py-3 transition-colors duration-300 hover:text-butter ${aktif === m.id ? "text-butter underline decoration-2 underline-offset-8" : ""}`}
                >
                  {m.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-2 flex gap-2 sm:hidden">
            <Button href="/login" variant="ghost" size="sm">Masuk</Button>
            <Button href="/daftar" variant="ghost" size="sm">Daftar</Button>
          </div>
        </div>
      )}
    </header>
  );
}
