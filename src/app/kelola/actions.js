
"use server";

import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { sudahMasuk } from "@/lib/pin";
import { supabaseAdmin } from "@/lib/supabase-admin";

// LOGIN ADMIN
export async function masukKelola(stateSebelum, formData) {
  const pin = formData.get("pin");

  if (!pin || pin !== process.env.ADMIN_PIN) {
    return {
      error: "PIN salah. Coba lagi.",
    };
  }

  const cookieStore = await cookies();

  cookieStore.set("pin_admin", pin, {
    httpOnly: true,
    sameSite: "strict",
    maxAge: 3600,
    path: "/",
    secure: process.env.NODE_ENV === "production",
  });

  return {};
}

// KELUAR DARI HALAMAN KELOLA
export async function keluarKelola() {
  const cookieStore = await cookies();

  cookieStore.delete("pin_admin");

  redirect("/kelola");
}

// SEMATKAN PESAN
export async function sematkanPesan(formData) {
  if (!(await sudahMasuk())) {
    return;
  }

  const id = formData.get("id");
  const sematkan = formData.get("sematkan") === "ya";

  const { error } = await supabaseAdmin
    .from("buku_tamu")
    .update({
      disematkan: sematkan,
    })
    .eq("id", id);

  if (error) {
    throw new Error("Gagal mengubah status pesan.");
  }

  revalidatePath("/kelola");
  revalidatePath("/buku-tamu");
}

// HAPUS PESAN
export async function hapusPesan(formData) {
  if (!(await sudahMasuk())) {
    return;
  }

  const id = formData.get("id");

  const { error } = await supabaseAdmin
    .from("buku_tamu")
    .delete()
    .eq("id", id);

  if (error) {
    throw new Error("Gagal menghapus pesan.");
  }

  revalidatePath("/kelola");
  revalidatePath("/buku-tamu");
}

// DAFTAR KATEGORI PROYEK
const daftarKategori = ["HTML", "CSS", "JavaScript", "Next.js"];

// MEMBACA ISIAN FORM PROYEK
function bacaProyek(formData) {
  return {
    judul: formData.get("judul").trim(),
    slug: formData.get("slug").trim(),
    kategori: formData.get("kategori").trim(),
    minggu: formData.get("minggu").trim(),
    deskripsi: formData.get("deskripsi").trim(),
    fitur: formData
      .get("fitur")
      .split("\n")
      .map((f) => f.trim())
      .filter((f) => f !== ""),
    gambar_url: formData.get("gambar_url").trim(),
  };
}

// VALIDASI ISIAN PROYEK
function cekProyek(proyek) {
  if (
    proyek.judul === "" ||
    proyek.slug === "" ||
    proyek.deskripsi === ""
  ) {
    return "Judul, slug, dan deskripsi wajib diisi.";
  }

  if (proyek.slug.includes(" ")) {
    return "Slug tidak boleh memakai spasi. Gunakan tanda hubung, contoh: buku-tamu.";
  }

  if (!daftarKategori.includes(proyek.kategori)) {
    return "Kategori harus HTML, CSS, JavaScript, atau Next.js.";
  }

  if (!proyek.gambar_url.startsWith("/proyek/")) {
    return "Alamat gambar harus diawali /proyek/, contoh: /proyek/proyek-buku-tamu.png.";
  }

  return "";
}

// MEMPERBARUI HALAMAN
function perbaruiHalaman(slug) {
  revalidatePath("/");
  revalidatePath("/proyek");
  revalidatePath(`/proyek/${slug}`);
  revalidatePath("/kelola");
}

// TAMBAH PROYEK
export async function tambahProyek(stateSebelum, formData) {
  const proyek = bacaProyek(formData);

  if (!(await sudahMasuk())) {
    return {
      error: "Masukkan PIN dulu di halaman Kelola.",
      proyek,
    };
  }

  const error = cekProyek(proyek);

  if (error !== "") {
    return { error, proyek };
  }

  const hasil = await supabaseAdmin
    .from("projects")
    .insert(proyek);

  if (hasil.error) {
    if (hasil.error.code === "23505") {
      return {
        error: "Slug sudah dipakai proyek lain.",
        proyek,
      };
    }

    return {
      error: `Proyek gagal disimpan: ${hasil.error.message}`,
      proyek,
    };
  }

  perbaruiHalaman(proyek.slug);
  redirect("/kelola");
}

// UBAH PROYEK
export async function ubahProyek(stateSebelum, formData) {
  const proyek = bacaProyek(formData);
  const id = formData.get("id");

  if (!(await sudahMasuk())) {
    return {
      error: "Masukkan PIN dulu di halaman Kelola.",
      proyek,
    };
  }

  const error = cekProyek(proyek);

  if (error !== "") {
    return { error, proyek };
  }

  const hasil = await supabaseAdmin
    .from("projects")
    .update(proyek)
    .eq("id", id);

  if (hasil.error) {
    if (hasil.error.code === "23505") {
      return {
        error: "Slug sudah dipakai proyek lain.",
        proyek,
      };
    }

    return {
      error: `Proyek gagal diubah: ${hasil.error.message}`,
      proyek,
    };
  }

  perbaruiHalaman(proyek.slug);
  redirect("/kelola");
}

// HAPUS PROYEK
export async function hapusProyek(formData) {
  if (!(await sudahMasuk())) {
    return;
  }

  const id = formData.get("id");

  const { error } = await supabaseAdmin
    .from("projects")
    .delete()
    .eq("id", id);

  if (error) {
    throw new Error("Gagal menghapus proyek.");
  }

  revalidatePath("/");
  revalidatePath("/proyek");
  revalidatePath("/kelola");
}
