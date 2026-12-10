
"use client";

import { useEffect, useSyncExternalStore } from "react";
import { Button } from "@/components/ui/button";

function berlangganan(callback) {
  window.addEventListener("tema-berubah", callback);

  return () => {
    window.removeEventListener("tema-berubah", callback);
  };
}

function ambilTema() {
  return localStorage.getItem("tema") === "gelap";
}

function ambilTemaServer() {
  return false;
}

export default function TombolTema() {
  const gelap = useSyncExternalStore(
    berlangganan,
    ambilTema,
    ambilTemaServer
  );

  useEffect(() => {
    document.documentElement.classList.toggle("dark", gelap);
  }, [gelap]);

  function ubahTema() {
    const temaBaru = !gelap;

    localStorage.setItem(
      "tema",
      temaBaru ? "gelap" : "terang"
    );

    window.dispatchEvent(new Event("tema-berubah"));
  }

  return (
    <Button
      type="button"
      variant="outline"
      onClick={ubahTema}
      className="border-gray-300 bg-transparent px-3 py-2 font-semibold text-black dark:border-gray-600 dark:bg-gray-800 dark:text-white"
    >
      {gelap ? "Mode Terang" : "Mode Gelap"}
    </Button>
  );
}

