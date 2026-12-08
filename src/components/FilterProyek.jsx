
"use client";

import { useState } from "react";
import ProyekCard from "@/components/ProyekCard";

const kategori = ["Semua", "HTML", "CSS", "JavaScript"];

export default function FilterProyek({ proyek }) {
  const [pilihan, setPilihan] = useState("Semua");
  const [kata, setKata] = useState("");

  const hasil = proyek.filter((item) => {
    const cocokKategori =
      pilihan === "Semua" || item.kategori === pilihan;

    const teks = kata.toLowerCase();

    const cocokKata =
      item.judul.toLowerCase().includes(teks) ||
      item.deskripsi.toLowerCase().includes(teks);

    return cocokKategori && cocokKata;
  });

  return (
    <div className="mt-8">
      <div className="flex flex-wrap gap-3">
        {kategori.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setPilihan(item)}
            className={
              pilihan === item
                ? "rounded-full bg-black px-5 py-2 font-semibold text-white dark:bg-white dark:text-black"
                : "rounded-full border border-gray-400 bg-white px-5 py-2 font-semibold text-gray-800 dark:border-gray-600 dark:bg-gray-900 dark:text-white"
            }
          >
            {item}
          </button>
        ))}
      </div>

      <div className="mt-6">
        <label
          htmlFor="pencarian-proyek"
          className="mb-2 block font-semibold text-gray-800 dark:text-white"
        >
          Cari Proyek
        </label>

        <input
          id="pencarian-proyek"
          type="text"
          value={kata}
          onChange={(e) => setKata(e.target.value)}
          placeholder="Cari judul atau deskripsi proyek..."
          className="w-full rounded-lg border border-gray-400 bg-white p-3 text-black placeholder-gray-500 dark:border-gray-600 dark:bg-gray-900 dark:text-white dark:placeholder-gray-400 md:w-96"
        />

        {kata !== "" && (
          <button
            type="button"
            onClick={() => setKata("")}
            className="mt-2 font-semibold text-gray-800 hover:underline dark:text-white"
          >
            Hapus pencarian
          </button>
        )}
      </div>

      <p className="mt-5 text-sm text-gray-600 dark:text-gray-300">
        Menampilkan {hasil.length} dari {proyek.length} proyek
      </p>

      <div className="mt-6 grid gap-6 md:grid-cols-3">
        {hasil.map((item) => (
          <ProyekCard key={item.slug} proyek={item} />
        ))}
      </div>

      {hasil.length === 0 && (
        <p className="mt-6 rounded-lg border border-dashed border-gray-400 p-6 text-center text-gray-600 dark:text-gray-300">
          Tidak ada proyek yang cocok dengan pencarian.
        </p>
      )}
    </div>
  );
}
