import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";
import Tentang from "@/components/landing/Tentang";
import Koleksi from "@/components/landing/Koleksi";
import CaraMeminjam from "@/components/landing/CaraMeminjam";
import Aturan from "@/components/landing/Aturan";
import JamOperasional from "@/components/landing/JamOperasional";
import Ulasan from "@/components/landing/Ulasan";
import Faq from "@/components/landing/Faq";
import Kontak from "@/components/landing/Kontak";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Tentang />
        <Koleksi />
        <CaraMeminjam />
        <Aturan />
        <JamOperasional />
        <Ulasan />
        <Faq />
      </main>
      <Kontak />
    </>
  );
}
