
import Hero from "@/components/Hero";
import SkillCard from "@/components/SkillCard";
import Kartu from "@/components/Kartu";

const skills = [
  { nama: "HTML", level: "Menengah" },
  { nama: "CSS", level: "Menengah" },
  { nama: "Git dan GitHub", level: "Dasar" },
  { nama: "Desain poster dengan Canva", level: "Mahir" },
  { nama: "JavaScript", level: "Dasar" },
];

const hobi = [
  "Belajar pemrograman",
  "Mendesain poster",
  "Mempelajari teknologi",
];

const rencana = [
  "Meningkatkan kemampuan HTML dan CSS",
  "Memperdalam JavaScript dan Next.js",
  "Membuat website yang bermanfaat",
];

const jadwal = [
  { hari: "Senin", kegiatan: "Belajar HTML dan CSS" },
  { hari: "Selasa", kegiatan: "Belajar JavaScript" },
  { hari: "Rabu", kegiatan: "Latihan membuat website" },
  { hari: "Kamis", kegiatan: "Belajar Git dan GitHub" },
  { hari: "Jumat", kegiatan: "Belajar Next.js" },
];

export default function Home() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-10">

      <Hero
        nama="Rajendra Rafa Fatahillah"
        tagline="Siswa kelas X SMK, calon Junior Web Developer di Kelas Industri UBIG."
      />

      <div className="mt-10 grid gap-4">

        <Kartu judul="Tentang Saya">
          <p className="text-gray-700">
            Halo! Saya Rajendra Rafa Fatahillah,
            siswa SMK yang tertarik dengan dunia
            teknologi dan pengembangan website.
            Saya sedang belajar membuat website
            menggunakan HTML, CSS, JavaScript,
            dan Next.js.
          </p>
        </Kartu>

        <div className="grid gap-4 md:grid-cols-2">

          <Kartu judul="Hobi">
            <ul className="list-disc space-y-2 pl-5 text-gray-700">
              {hobi.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Kartu>

          <Kartu judul="Cita-cita">
            <p className="mb-2 text-gray-700">
              Menjadi seorang Junior Web Developer.
              Langkah yang saya rencanakan:
            </p>

            <ol className="list-decimal space-y-2 pl-5 text-gray-700">
              {rencana.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ol>
          </Kartu>

        </div>

        <Kartu judul="Keahlian">
          <div className="grid gap-4 md:grid-cols-3">
            {skills.map((skill) => (
              <SkillCard
                key={skill.nama}
                nama={skill.nama}
                level={skill.level}
              />
            ))}
          </div>
        </Kartu>

        <Kartu judul="Jadwal Belajar">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-utama text-white">
                <tr>
                  <th className="p-3">Hari</th>
                  <th className="p-3">Kegiatan</th>
                </tr>
              </thead>

              <tbody>
                {jadwal.map((item) => (
                  <tr key={item.hari} className="border-b">
                    <td className="p-3">{item.hari}</td>
                    <td className="p-3">{item.kegiatan}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Kartu>

      </div>
    </main>
  );
}
