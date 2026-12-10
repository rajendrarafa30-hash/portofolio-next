
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

const kelasInput =
  "mt-1 w-full rounded-lg border border-gray-300 bg-white p-3 text-gray-900 dark:border-gray-600 dark:bg-gray-800 dark:text-white";

export default function FormKontak() {
  const [nama, setNama] = useState("");
  const [email, setEmail] = useState("");
  const [hp, setHp] = useState("");
  const [keperluan, setKeperluan] = useState("");
  const [pesan, setPesan] = useState("");
  const [error, setError] = useState({});
  const [berhasil, setBerhasil] = useState(false);

  function kirim(e) {
    e.preventDefault();

    const errorBaru = {};

    if (nama.trim() === "") errorBaru.nama = "Nama wajib diisi.";
    if (!email.includes("@")) errorBaru.email = "Email harus memuat tanda @.";
    if (hp.length < 10) errorBaru.hp = "Nomor HP minimal 10 angka.";
    if (keperluan === "") errorBaru.keperluan = "Pilih salah satu keperluan.";
    if (pesan.trim().length < 10) errorBaru.pesan = "Pesan minimal 10 karakter.";

    setError(errorBaru);
    setBerhasil(Object.keys(errorBaru).length === 0);
  }

  return (
    <form onSubmit={kirim} noValidate className="mt-8 max-w-2xl space-y-4">
      <div>
        <label htmlFor="nama" className="block font-semibold">
          Nama lengkap
        </label>
        <input
          type="text"
          id="nama"
          value={nama}
          onChange={(e) => setNama(e.target.value)}
          placeholder="Contoh: Budi Santoso"
          className={kelasInput}
        />
        {error.nama && (
          <p className="mt-1 text-sm text-red-600">{error.nama}</p>
        )}
      </div>

      <div>
        <label htmlFor="email" className="block font-semibold">
          Email
        </label>
        <input
          type="email"
          id="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="nama@gmail.com"
          className={kelasInput}
        />
        {error.email && (
          <p className="mt-1 text-sm text-red-600">{error.email}</p>
        )}
      </div>

      <div>
        <label htmlFor="hp" className="block font-semibold">
          Nomor HP
        </label>
        <input
          type="tel"
          id="hp"
          value={hp}
          onChange={(e) => setHp(e.target.value)}
          placeholder="Contoh: 081234567890"
          className={kelasInput}
        />
        {error.hp && (
          <p className="mt-1 text-sm text-red-600">{error.hp}</p>
        )}
      </div>

      <div>
        <label htmlFor="keperluan" className="block font-semibold">
          Keperluan
        </label>
        <select
          id="keperluan"
          value={keperluan}
          onChange={(e) => setKeperluan(e.target.value)}
          className={kelasInput}
        >
          <option value="">-- Pilih keperluan --</option>
          <option value="bertanya">Bertanya</option>
          <option value="kerja-sama">Kerja sama proyek</option>
          <option value="lainnya">Lainnya</option>
        </select>
        {error.keperluan && (
          <p className="mt-1 text-sm text-red-600">{error.keperluan}</p>
        )}
      </div>

      <div>
        <label htmlFor="pesan" className="block font-semibold">
          Pesan
        </label>
        <textarea
          id="pesan"
          value={pesan}
          onChange={(e) => setPesan(e.target.value)}
          placeholder="Tulis pesan minimal 10 karakter..."
          rows={5}
          className={kelasInput}
        />
        {error.pesan && (
          <p className="mt-1 text-sm text-red-600">{error.pesan}</p>
        )}
      </div>

      <Button
        type="submit"
        size="lg"
        className="border border-black bg-black px-6 py-3 font-semibold text-white hover:bg-gray-800 dark:border-white dark:bg-white dark:text-black dark:hover:bg-gray-200"
      >
        Kirim Pesan
      </Button>

      {berhasil && (
        <p className="rounded-lg border border-gray-300 bg-gray-100 p-3 text-gray-900 dark:border-gray-600 dark:bg-gray-800 dark:text-white">
          Terima kasih, {nama}! Pesanmu sudah lolos pemeriksaan.
        </p>
      )}
    </form>
  );
}
