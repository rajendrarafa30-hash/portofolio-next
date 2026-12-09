
import FilterProyek from "@/components/FilterProyek";
import { supabase } from "@/lib/supabase";

export const metadata = {
  title: "Proyek",
  description:
    "Daftar proyek HTML, CSS, dan JavaScript karya Rajendra Rafa Fatahillah.",
};

export default async function DaftarProyek() {
  const { data: proyek, error } = await supabase
    .from("projects")
    .select("*")
    .order("created_at");

  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="text-3xl font-bold text-black dark:text-white md:text-4xl">
        Proyek Saya
      </h1>

      <p className="mt-3 text-lg text-gray-700 dark:text-gray-300">
        Kumpulan hasil belajar saya di Kelas Industri UBIG.
        Klik kartu untuk melihat detailnya.
      </p>

      {error && (
        <p className="mt-8 rounded-xl border border-dashed border-gray-400 p-6 text-center text-red-600 dark:text-red-400">
          Data proyek gagal dimuat: {error.message}
        </p>
      )}

      {proyek && proyek.length === 0 && (
        <p className="mt-8 rounded-xl border border-dashed border-gray-400 p-6 text-center text-gray-600 dark:text-gray-300">
          Belum ada proyek di database.
        </p>
      )}

      {proyek && proyek.length > 0 && (
        <FilterProyek proyek={proyek} />
      )}
    </main>
  );
}
