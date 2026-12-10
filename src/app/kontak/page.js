
import FormKontak from "@/components/FormKontak";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export const metadata = {
  title: "Kontak",
  description: "Hubungi saya melalui formulir kontak.",
};

export default function Kontak() {
  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-10">
      <Card className="border border-gray-200 bg-white text-gray-900 dark:border-gray-700 dark:bg-gray-800 dark:text-white">
        <CardHeader>
          <CardTitle className="text-3xl font-bold text-black dark:text-white md:text-4xl">
            Hubungi Saya
          </CardTitle>
        </CardHeader>

        <CardContent>
          <p className="mb-6 text-lg text-gray-700 dark:text-gray-300">
            Silakan isi formulir berikut untuk menghubungi saya.
          </p>

          <FormKontak />
        </CardContent>
      </Card>
    </main>
  );
}
