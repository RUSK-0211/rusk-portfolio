import { useState } from "react"
import type { Project } from "@/types"
import ProjectDialog from "@/components/ProjectDialog"

export default function ProjectCard(project: Project) {
    const {
        thumb,
        thumbImage,
        thumbVariant = "icon",
        name,
        desc,
        tags,
    } = project

    const [open, setOpen] = useState(false)

    const isBanner = thumbVariant === "banner"

    const cardClassName = isBanner
        ? "project-card project-card--banner"
        : "project-card"

    const thumbClassName = [
        "project-card-thumb",
        thumbImage && "project-card-thumb--image",
    ]
        .filter(Boolean)
        .join(" ")

    return (
        <div className={cardClassName}>
            <div className={thumbClassName}>
                {thumbImage ? (
                    <img
                        src={thumbImage}
                        alt={`${name} のサムネイル`}
                        className="project-card-thumb-img"
                    />
                ) : (
                    thumb
                )}
            </div>
            <div className="project-card-body">
                <div className="project-card-title">{name}</div>

                {/* 概要（一覧では見出しなしの短い説明のみ） */}
                {desc && <p className="project-card-desc">{desc}</p>}

                <div className="project-card-tags">
                    {tags.map((t) => (
                        <span key={t} className="project-card-tag">{t}</span>
                    ))}
                </div>

                <div className="project-card-links">
                    <button
                        type="button"
                        className="project-card-link project-card-link--button"
                        onClick={() => setOpen(true)}
                    >
                        詳細を見る
                    </button>
                </div>
            </div>

            {/* 詳細ウィンドウ（開いている間だけ描画） */}
            {open && (
                <ProjectDialog project={project} onClose={() => setOpen(false)} />
            )}
        </div>
    )
}