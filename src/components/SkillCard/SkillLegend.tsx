import { skillLevels } from "@/data/skills"
import Diamonds from "./Diamonds"

export default function SkillLegend() {
    return (
        <ul className="skill-legend">
            {skillLevels.map(({ level, label }) => (
                <li key={level} className="skill-legend-item">
                    <Diamonds level={level} />
                    <span>{label}</span>
                </li>
            ))}
        </ul>
    )
}