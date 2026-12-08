import FormKontak from "@/components/FormKontak";

export const metadata = {
  title: "Kontak",
  description:
    "Hubungi Rajendra Rafa Fatahillah melalui form kontak, email, atau GitHub.",
};

export default function Kontak() {
  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-10">
      <h1 className="text-3xl font-bold text-black dark:text-white md:text-4xl">
        Hubungi Saya
      </h1>

      <p className="mt-3 text-lg text-gray-700 dark:text-gray-300">
        Silakan isi formulir berikut untuk menghubungi saya.
      </p>

      <FormKontak />
    </main>
  );
}
