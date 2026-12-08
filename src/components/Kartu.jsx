
export default function Kartu({ judul, children }) {
  return (
    <section className="rounded-xl border border-gray-200 bg-white p-6 text-gray-900 shadow-sm dark:border-gray-700 dark:bg-gray-800 dark:text-white">
      <h2 className="mb-3 text-2xl font-bold text-gray-900 dark:text-white">
        {judul}
      </h2>
      {children}
    </section>
  );
}
