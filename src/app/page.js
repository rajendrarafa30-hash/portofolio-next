
import Hero from "@/components/Hero";
import FilterKeahlian from "@/components/FilterKeahlian";
import Kartu from "@/components/Kartu";
import ProyekCard from "@/components/ProyekCard";
import { proyek } from "@/data/proyek";

export const metadata = {
  title: "Beranda",
  description:
    "Portofolio Rajendra Rafa Fatahillah, siswa SMK calon Junior Web Developer.",
};

const skills = [
  { nama: "HTML", level: "Menengah" },
  { nama: "CSS", level: "Menengah" },
  { nama: "Git dan GitHub", level: "Dasar" },
  { nama: "Desain poster dengan Canva", level: "Mahir" },
  { nama: "JavaScript", level: "Dasar" },
];

const proyekTerbaru = [...proyek].slice(-3).reverse();

export default function Home() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <Hero
        nama="Rajendra Rafa Fatahillah"
        tagline="Siswa kelas X SMK, calon Junior Web Developer di Kelas Industri UBIG."
      />

      <div className="mt-10 grid gap-6">
        <Kartu judul="Keahlian">
          <FilterKeahlian skills={skills} />
        </Kartu>

        <section>
          <h2 className="mb-4 text-2xl font-bold text-utama">
            Proyek Terbaru
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            {proyekTerbaru.map((item) => (
              <ProyekCard key={item.slug} proyek={item} />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
