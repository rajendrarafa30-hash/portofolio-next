# Struktur Database Portofolio

Database disimpan di Supabase, project `portofolip=rafa` (region Southeast Asia, Singapore). Alamat project dan publishable key disimpan di `.env.local`, yang tidak ikut di-commit karena tercantum di `.gitignore` (`.env*`).

## Tabel `projects`

Daftar proyek portofolio.

| Kolom | Tipe | Keterangan |
|---|---|---|
| `id` | `int8` | Primary key, nomor otomatis |
| `created_at` | `timestamptz` | Waktu baris dibuat secara otomatis |
| `slug` | `text` | Penanda unik proyek |
| `judul` | `text` | Judul proyek |
| `deskripsi` | `text` | Penjelasan singkat proyek |
| `kategori` | `text` | Kategori proyek, seperti HTML, CSS, atau JavaScript |
| `minggu` | `text` | Minggu proyek dibuat |
| `fitur` | `text[]` | Daftar fitur atau hal yang dipelajari |
| `gambar_url` | `text` | Alamat gambar proyek |

RLS aktif. Policy `Pengunjung boleh membaca proyek` memberikan izin `select` kepada peran `anon`.

## Tabel `messages`

Tabel untuk menyimpan pesan dari form kontak.

| Kolom | Tipe | Keterangan |
|---|---|---|
| `id` | `int8` | Primary key, nomor otomatis |
| `created_at` | `timestamptz` | Waktu pesan dibuat secara otomatis |
| `nama` | `text` | Nama pengirim |
| `email` | `text` | Email pengirim |
| `pesan` | `text` | Isi pesan |

RLS aktif tanpa policy baca, sehingga pengunjung tidak bisa membaca pesan. Policy `insert` dibuat di Minggu 15.

## Tabel `skills`

Daftar keahlian yang dimiliki.

| Kolom | Tipe | Keterangan |
| --- | --- | --- |
| `id` | `int8` | Primary key, nomor otomatis |
| `created_at` | `timestamptz` | Waktu baris dibuat secara otomatis |
| `nama` | `text` | Nama keahlian |
| `level` | `text` | Tingkat keahlian |

RLS aktif. Policy `Pengunjung boleh membaca keahlian`: peran `anon` boleh membaca semua baris.