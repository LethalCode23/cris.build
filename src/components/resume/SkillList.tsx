import type { SkillGroup } from "@/content/types";

/** Habilidades por área, sin barras ni porcentajes. */
export function SkillList({ skills }: { skills: SkillGroup[] }) {
  return (
    <dl className="mt-6 grid gap-5 sm:gap-4">
      {skills.map((group) => (
        <div key={group.area} className="sm:grid sm:grid-cols-[10rem_1fr] sm:gap-6">
          <dt className="font-semibold">{group.area}</dt>
          <dd className="max-w-[45ch] text-muted">{group.items.join(", ")}</dd>
        </div>
      ))}
    </dl>
  );
}
