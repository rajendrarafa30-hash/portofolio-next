
import FormKontak from "@/components/FormKontak";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export const metadata = {
  title: "Kontak",
  description:
    "Hubungi Rajendra Rafa Fatahillah melalui form kontak, email, atau GitHub.",
};

export default function Kontak() {
  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-10">
      <Card>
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