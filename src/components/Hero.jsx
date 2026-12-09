
import Image from "next/image";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export default function Hero({ nama, tagline }) {
  return (
    <section className="flex flex-col items-center gap-6 text-center md:flex-row md:text-left">
      <div className="relative h-48 w-48 shrink-0 overflow-hidden rounded-full border-4 border-gray-200 dark:border-gray-600">
        <Image
          src="/foto-profil.png"
          alt={`Foto profil ${nama}`}
          fill
          sizes="192px"
          priority
          className="object-cover"
        />
      </div>

      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white md:text-5xl">
          Halo, saya {nama}!
        </h1>

        <p className="mt-3 text-lg text-gray-700 dark:text-gray-300">
          {tagline}
        </p>

        <div className="mt-5 flex justify-center gap-3 md:justify-start">
          <Link
            href="/proyek"
            className={buttonVariants({ size: "lg" })}
          >
            Lihat Proyek
          </Link>

          <Link
            href="/kontak"
            className={buttonVariants({
              variant: "outline",
              size: "lg",
            })}
          >
            Hubungi Saya
          </Link>
        </div>
      </div>
    </section>
  );
}
