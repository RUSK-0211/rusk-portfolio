import { skillLevels } from "@/data/skills"
import type { SkillLevel } from "@/types"

export default function Diamonds({ level }: { level: SkillLevel }) {
    const label = skillLevels.find((l) => l.level === level)?.label

    return (
        <span className="diamonds" role="img" aria-label={`${label}(5段階中${level})`}>
            {Array.from({ length: 5 }, (_, i) => (
                <span
                    key={i}
                    className={`diamond ${i < level ? "diamond-on" : ""}`}
                    aria-hidden="true"
                />
            ))}
        </span>
    )
}
