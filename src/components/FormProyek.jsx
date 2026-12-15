
"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";

function TombolSimpan() {
  const { pending } = useFormStatus();

  return (
    <button type="submit" disabled={pending}>
      {pending ? "Menyimpan..." : "Simpan Proyek"}
    </button>
  );
}

export default function FormProyek({
  aksi,
  proyek = {},
}) {
  const [state, formAction] = useActionState(aksi, {});

  const data = state?.proyek || proyek;

  return (
    <form action={formAction}>
      {proyek.id && (
        <input
          type="hidden"
          name="id"
          value={proyek.id}
        />
      )}

      <div>
        <label htmlFor="judul">Judul Proyek</label>
        <input
          id="judul"
          name="judul"
          defaultValue={data.judul || ""}
          required
        />
      </div>

      <div>
        <label htmlFor="slug">Slug</label>
        <input
          id="slug"
          name="slug"
          defaultValue={data.slug || ""}
          required
        />
      </div>

      <div>
        <label htmlFor="kategori">Kategori</label>
        <select
          id="kategori"
          name="kategori"
          defaultValue={data.kategori || "Next.js"}
          required
        >
          <option value="HTML">HTML</option>
          <option value="CSS">CSS</option>
          <option value="JavaScript">JavaScript</option>
          <option value="Next.js">Next.js</option>
        </select>
      </div>

      <div>
        <label htmlFor="minggu">Minggu</label>
        <input
          id="minggu"
          name="minggu"
          defaultValue={data.minggu || ""}
        />
      </div>

      <div>
        <label htmlFor="deskripsi">Deskripsi</label>
        <textarea
          id="deskripsi"
          name="deskripsi"
          defaultValue={data.deskripsi || ""}
          required
        />
      </div>

      <div>
        <label htmlFor="fitur">
          Fitur (satu fitur setiap baris)
        </label>
        <textarea
          id="fitur"
          name="fitur"
          defaultValue={
            Array.isArray(data.fitur)
              ? data.fitur.join("\n")
              : ""
          }
        />
      </div>

      <div>
        <label htmlFor="gambar_url">Alamat Gambar</label>
        <input
          id="gambar_url"
          name="gambar_url"
          defaultValue={data.gambar_url || ""}
          placeholder="/proyek/nama-gambar.png"
          required
        />
      </div>

      {state?.error && (
        <p style={{ color: "red" }}>{state.error}</p>
      )}

      <TombolSimpan />
    </form>
  );
}
