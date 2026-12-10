
import Kartu from "@/components/Kartu";

export const metadata = {
  title: "Tentang",
  description:
    "Cerita, hobi, cita-cita, dan jadwal belajar Rajendra Rafa Fatahillah.",
};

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
  { hari: "Senin", waktu: "15.00–16.00", kegiatan: "Belajar HTML dan CSS" },
  { hari: "Selasa", waktu: "15.00–16.00", kegiatan: "Belajar JavaScript" },
  { hari: "Rabu", waktu: "15.00–16.00", kegiatan: "Latihan membuat website" },
  { hari: "Kamis", waktu: "15.00–16.00", kegiatan: "Belajar Git dan GitHub" },
  { hari: "Jumat", waktu: "15.00–16.00", kegiatan: "Belajar Next.js" },
];

export default function Tentang() {
  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-10">
      <h1 className="text-3xl font-bold text-black dark:text-white md:text-4xl">
        Tentang Saya
      </h1>

      <div className="mt-8 grid gap-4">
        <Kartu judul="Cerita Saya">
          <p className="text-gray-700 dark:text-gray-300">
            Halo! Saya Rajendra Rafa Fatahillah, siswa SMK yang tertarik dengan
            dunia teknologi dan pengembangan website. Saya sedang belajar
            membuat website menggunakan HTML, CSS, JavaScript, dan Next.js.
          </p>
        </Kartu>

        <div className="grid gap-4 md:grid-cols-2">
          <Kartu judul="Hobi">
            <ul className="list-disc space-y-2 pl-5 text-gray-700 dark:text-gray-300">
              {hobi.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Kartu>

          <Kartu judul="Cita-cita">
            <p className="mb-2 text-gray-700 dark:text-gray-300">
              Menjadi seorang Junior Web Developer. Langkah yang saya
              rencanakan:
            </p>

            <ol className="list-decimal space-y-2 pl-5 text-gray-700 dark:text-gray-300">
              {rencana.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ol>
          </Kartu>
        </div>

        <Kartu judul="Jadwal Belajar">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-gray-900 dark:text-white">
              <thead className="bg-black text-white dark:bg-white dark:text-black">
                <tr>
                  <th className="p-3">Hari</th>
                  <th className="p-3">Waktu</th>
                  <th className="p-3">Kegiatan</th>
                </tr>
              </thead>

              <tbody>
                {jadwal.map((item) => (
                  <tr
                    key={item.hari}
                    className="border-b border-gray-200 dark:border-gray-700"
                  >
                    <td className="p-3">{item.hari}</td>
                    <td className="p-3">{item.waktu}</td>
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
