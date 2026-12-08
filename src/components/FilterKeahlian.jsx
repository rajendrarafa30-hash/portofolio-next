
"use client";

import { useState } from "react";
import SkillCard from "@/components/SkillCard";

const daftarLevel = ["Semua", "Dasar", "Menengah", "Mahir"];

export default function FilterKeahlian({ skills }) {
  const [level, setLevel] = useState("Semua");

  const hasil =
    level === "Semua"
      ? skills
      : skills.filter((skill) => skill.level === level);

  return (
    <div>
      <div className="mb-4 flex flex-wrap gap-2">
        {daftarLevel.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setLevel(item)}
            className={
              level === item
                ? "rounded-full border border-black bg-black px-4 py-2 text-sm font-semibold text-white dark:border-white dark:bg-white dark:text-black"
                : "rounded-full border border-gray-400 bg-white px-4 py-2 text-sm font-semibold text-gray-800 hover:bg-gray-100 dark:border-gray-600 dark:bg-gray-800 dark:text-white dark:hover:bg-gray-700"
            }
          >
            {item}
          </button>
        ))}
      </div>

      <p className="mb-4 text-sm text-gray-600 dark:text-gray-300">
        Menampilkan {hasil.length} keahlian
      </p>

      <div className="grid gap-4 md:grid-cols-3">
        {hasil.map((skill) => (
          <SkillCard
            key={skill.nama}
            nama={skill.nama}
            level={skill.level}
          />
        ))}
      </div>
    </div>
  );
}
