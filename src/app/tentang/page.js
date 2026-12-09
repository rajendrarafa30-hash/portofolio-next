
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function Tentang() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <Card>
        <CardHeader>
          <CardTitle className="text-3xl font-bold text-utama md:text-4xl">
            Tentang Saya
          </CardTitle>
        </CardHeader>

        <CardContent>
          <p className="text-lg text-gray-700 dark:text-gray-300">
            Halaman ini akan berisi cerita, hobi, dan cita-cita saya.
          </p>
        </CardContent>
      </Card>
    </main>
  );
}
