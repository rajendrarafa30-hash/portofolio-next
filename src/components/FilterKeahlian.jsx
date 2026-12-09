import SkillCard from "@/components/SkillCard";

export default function FilterKeahlian({ skills = [] }) {
  return (
    <div>
      <p className="mb-4 text-sm text-gray-600 dark:text-gray-300">
        Menampilkan {skills.length} keahlian
      </p>

      <div className="grid gap-4 md:grid-cols-3">
        {skills.map((skill) => (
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