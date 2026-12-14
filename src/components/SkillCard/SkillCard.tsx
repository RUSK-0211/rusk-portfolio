import type { SkillCategory } from "@/types"
import Diamonds from "./Diamonds"

export default function SkillCard({ title, items }: SkillCategory) {
    return (
        <div className="skill-card">
            <h3 className="skill-card-title">{title}</h3>

            {items.map((item) => (
                <div key={item.name} className="skill-item">
                    <div className="skill-item-header">
                        <span className="skill-name">{item.name}</span>
                        <Diamonds level={item.level} />
                    </div>

                    {item.works && item.works.length > 0 && (
                        <div className="skill-works">
                            <span className="skill-works-label">使った作品</span>
                            {item.works.map((w) => (
                                <a key={w.href} href={w.href} className="skill-work-tag">
                                    {w.title}
                                </a>
                            ))}
                        </div>
                    )}
                </div>
            ))}
        </div>
    )
}