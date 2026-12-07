import { useEffect, useRef } from "react"
import type { Project } from "@/types"

type Props = {
    project: Project
    onClose: () => void
}

export default function ProjectDialog({ project, onClose }: Props) {
    const {
        images = [],
        name,
        desc,
        content,
        techStack,
        role,
        period,
        teamSize,
        links,
    } = project

    const ref = useRef<HTMLDialogElement>(null)

    // 描画された瞬間にモーダルとして開く
    useEffect(() => {
        ref.current?.showModal()
    }, [])

    return (
        <dialog
            ref={ref}
            className="project-dialog"
            aria-labelledby="project-dialog-title"
            onClose={onClose} // Esc・閉じるボタンのどちらでもここに来る
            onClick={(e) => {
                // 暗い背景（dialog自身）をクリックしたら閉じる
                if (e.target === e.currentTarget) ref.current?.close()
            }}
        >
            <div className="project-dialog-inner">
                <button
                    type="button"
                    className="project-dialog-close"
                    aria-label="閉じる"
                    onClick={() => ref.current?.close()}
                >
                    ✖
                </button>

                {/* Gallery */}
                {images.length > 0 && (
                    <div
                        className="project-dialog-gallery"
                        data-count={Math.min(images.length, 2)}
                    >
                        {images.slice(0, 2).map((src, i) => (
                            <img
                                key={src}
                                src={src}
                                alt={`${name} のスクリーンショット ${i + 1}`}
                                className="project-dialog-image"
                            />
                        ))}
                    </div>
                )}

                <div className="project-dialog-content">
                    <h2 id="project-dialog-title" className="project-dialog-title">
                        {name}
                    </h2>

                    <div className="project-card-meta">
                        <div><strong>役割:</strong> {role}</div>
                        <div><strong>期間:</strong> {period}</div>
                        {teamSize && <div><strong>チーム人数:</strong> {teamSize}人</div>}
                    </div>

                    {/* 概要 */}
                    {desc && (
                        <div className="project-section">
                            <h4 className="project-section-title">概要</h4>
                            <p className="project-section-body">{desc}</p>
                        </div>
                    )}

                    {/* 詳細 */}
                    {content && (
                        <div className="project-section">
                            <h4 className="project-section-title">役割・工夫</h4>
                            <p className="project-section-body">{content}</p>
                        </div>
                    )}

                    {/* 使用技術 */}
                    <div className="project-section">
                        <h4 className="project-section-title">使用技術</h4>
                        <div className="project-card-tech">
                            {techStack.map((t) => (
                                <span key={t} className="project-card-tech-item">{t}</span>
                            ))}
                        </div>
                    </div>

                    <div className="project-card-links">
                        {links.map((l) => (
                            <a
                                key={l.label}
                                href={l.href}
                                className="project-card-link"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                {l.label}
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </dialog>
    )
}