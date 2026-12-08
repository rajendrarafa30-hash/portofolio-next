
export default function Footer() {
  const tahun = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-gray-200 bg-white p-6 text-center text-black dark:border-gray-700 dark:bg-black dark:text-white">
      <p>
        &copy; {tahun} Rajendra Rafa Fatahillah. Dibuat dengan Next.js di Kelas
        Industri UBIG.
      </p>
    </footer>
  );
}
