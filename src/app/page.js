
import Link from "next/link";
import Hero from "@/components/Hero";
import FilterKeahlian from "@/components/FilterKeahlian";
import Kartu from "@/components/Kartu";
import ProyekCard from "@/components/ProyekCard";
import { supabase } from "@/lib/supabase";
import { buttonVariants } from "@/components/ui/button";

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

export default async function Home() {
  const { data: proyekTerbaru } = await supabase
    .from("projects")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(3);

  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <Hero
        nama="Rajendra Rafa Fatahillah"
        tagline="Siswa kelas X SMK, calon Junior Web Developer di Kelas Industri UBIG."
      />

      <div className="mt-10 grid gap-6">
        <Kartu>
          <FilterKeahlian skills={skills} />
        </Kartu>

        <section>
          <h2 className="mb-4 text-2xl font-bold text-utama">
            Proyek Terbaru
          </h2>

          <div className="grid gap-6 md:grid-cols-3">
            {proyekTerbaru &&
              proyekTerbaru.map((item) => (
                <ProyekCard key={item.slug} proyek={item} />
              ))}
          </div>

          <Link
            href="/proyek"
            className={buttonVariants({
              size: "lg",
              className: "mt-6",
            })}
          >
            Lihat semua proyek
          </Link>
        </section>
      </div>
    </main>
  );
}
