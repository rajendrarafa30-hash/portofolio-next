
"use client";

import { useEffect, useState } from "react";

export default function TombolTema() {
  const [gelap, setGelap] = useState(false);

  useEffect(() => {
    const tema = localStorage.getItem("tema");
    if (tema === "gelap") {
      setGelap(true);
      document.documentElement.classList.add("dark");
    }
  }, []);

  function ubahTema() {
    const temaBaru = !gelap;
    setGelap(temaBaru);

    document.documentElement.classList.toggle("dark", temaBaru);
    localStorage.setItem("tema", temaBaru ? "gelap" : "terang");
  }

  return (
    <button
  type="button"
  onClick={ubahTema}
  className="rounded-lg border border-gray-300 px-3 py-2 font-semibold text-black dark:border-gray-600 dark:bg-gray-800 dark:text-white"
>
      {gelap ? " Mode Terang" : " Mode Gelap"}
    </button>
  );
}
