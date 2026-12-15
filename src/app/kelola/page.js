
import Link from "next/link";

import FormPin from "@/components/FormPin";
import KonfirmasiHapus from "@/components/KonfirmasiHapus";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { sudahMasuk } from "@/lib/pin";
import { supabaseAdmin } from "@/lib/supabase-admin";

import {
  keluarKelola,
  sematkanPesan,
  hapusPesan,
  hapusProyek,
} from "./actions";

export const metadata = {
  title: "Kelola Data",
};

export default async function Kelola() {
  if (!(await sudahMasuk())) {
    return (
      <main className="mx-auto w-full max-w-md px-4 py-10">
        <h1 className="text-3xl font-bold text-primary">
          Kelola Data
        </h1>

        <p className="mt-3 text-muted-foreground">
          Halaman ini khusus pemilik portofolio.
        </p>

        <Card className="mt-6">
          <CardContent>
            <FormPin />
          </CardContent>
        </Card>
      </main>
    );
  }

  const { data: daftarPesan, error: errorPesan } =
    await supabaseAdmin
      .from("buku_tamu")
      .select("*")
      .order("created_at", { ascending: false });

  if (errorPesan) {
    throw new Error("Gagal mengambil data buku tamu.");
  }

  const { data: daftarProyek, error: errorProyek } =
    await supabaseAdmin
      .from("projects")
      .select("*")
      .order("created_at", { ascending: false });

  if (errorProyek) {
    throw new Error("Gagal mengambil data proyek.");
  }

  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-10">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-primary">
          Kelola Data
        </h1>

        <form action={keluarKelola}>
          <Button type="submit" variant="outline">
            Keluar
          </Button>
        </form>
      </div>

      {/* KELOLA PROYEK */}
      <div className="mt-8 flex items-center justify-between">
        <h2 className="text-2xl font-bold text-primary">
          Daftar Proyek
        </h2>

        <Button asChild>
          <Link href="/kelola/proyek/tambah">
            Tambah Proyek
          </Link>
        </Button>
      </div>

      <div className="mt-4 space-y-4">
        {daftarProyek && daftarProyek.map((item) => (
          <Card key={item.id}>
            <CardHeader>
              <CardTitle>
                {item.judul}
              </CardTitle>

              <CardDescription>
                {item.deskripsi}
              </CardDescription>

              <Badge>
                {item.kategori}
              </Badge>
            </CardHeader>

            <CardContent>
              <div className="flex flex-wrap gap-2">
                <Button asChild variant="outline" size="sm">
                  <Link href={`/kelola/proyek/${item.id}/edit`}>
                    Edit
                  </Link>
                </Button>

                <KonfirmasiHapus
                  id={item.id}
                  aksi={hapusProyek}
                  judul="Hapus proyek ini?"
                  keterangan={`Proyek ${item.judul} akan dihapus permanen.`}
                />
              </div>
            </CardContent>
          </Card>
        ))}

        {(!daftarProyek || daftarProyek.length === 0) && (
          <p className="text-muted-foreground">
            Belum ada proyek.
          </p>
        )}
      </div>

      {/* KELOLA BUKU TAMU */}
      <h2 className="mt-10 text-2xl font-bold text-primary">
        Pesan Buku Tamu
      </h2>

      <div className="mt-4 space-y-4">
        {daftarPesan && daftarPesan.map((item) => (
          <Card key={item.id}>
            <CardHeader>
              <CardTitle>
                {item.nama}
              </CardTitle>

              <CardDescription>
                {item.pesan}
              </CardDescription>

              {item.disematkan && (
                <Badge>
                  Disematkan
                </Badge>
              )}
            </CardHeader>

            <CardContent>
              <div className="flex flex-wrap gap-2">
                <form action={sematkanPesan}>
                  <input
                    type="hidden"
                    name="id"
                    value={item.id}
                  />

                  <input
                    type="hidden"
                    name="sematkan"
                    value={item.disematkan ? "tidak" : "ya"}
                  />

                  <Button
                    type="submit"
                    variant="outline"
                    size="sm"
                  >
                    {item.disematkan
                      ? "Lepas Sematan"
                      : "Sematkan"}
                  </Button>
                </form>

                <KonfirmasiHapus
                  id={item.id}
                  aksi={hapusPesan}
                  judul="Hapus pesan ini?"
                  keterangan={`Pesan dari ${item.nama} akan dihapus permanen.`}
                />
              </div>
            </CardContent>
          </Card>
        ))}

        {(!daftarPesan || daftarPesan.length === 0) && (
          <p className="text-muted-foreground">
            Belum ada pesan buku tamu.
          </p>
        )}
      </div>
    </main>
  );
}
