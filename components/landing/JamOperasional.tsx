import BukaTutupSign from "@/components/ui/BukaTutupSign";
import JadwalTabel from "@/components/ui/JadwalTabel";
import Reveal from "@/components/ui/Reveal";
import WaveDivider from "@/components/ui/WaveDivider";
import { jadwalOperasional } from "@/data/mock";

export default function JamOperasional() {
  return (
    <section id="jam-operasional" className="bg-butter pt-12 md:pt-16">
      <div className="mx-auto grid max-w-5xl items-center gap-14 px-6 pb-14 md:grid-cols-2 md:pb-20">
        <Reveal dari="kiri">
          <h2 className="font-display text-3xl font-bold md:text-4xl">Jam Operasional</h2>
          <JadwalTabel jadwal={jadwalOperasional} />
        </Reveal>

        <Reveal dari="kanan" jeda={200}>
          <BukaTutupSign jadwal={jadwalOperasional} />
        </Reveal>
      </div>

      <WaveDivider className="text-burgundy" />
    </section>
  );
}
