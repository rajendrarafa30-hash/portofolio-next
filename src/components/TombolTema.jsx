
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
      variant="outline"
      onClick={ubahTema}
      className="border-white bg-transparent text-white hover:bg-aksen hover:text-white"
    >
      {gelap ? "Mode Terang" : "Mode Gelap"}
    </Button>
  );
}
