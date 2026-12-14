import type { SkillCategory, SkillLevel } from "@/types"

export const skillLevels: { level: SkillLevel; label: string }[] = [
    { level: 1, label: "触れたことがある" },
    { level: 2, label: "基礎的な知識がある" },
    { level: 3, label: "自力で実装ができる" },
    { level: 4, label: "実務レベルで使える" },
    { level: 5, label: "他人に教えられる/改善できる" },
]

export const skillCategories: SkillCategory[] = [
    {
        title: "FRONTEND",
        items: [
            { name: "HTML / CSS", level: 4 },
            { name: "JavaScript", level: 4 },
            { name: "TypeScript", level: 3 },
            { name: "React", level: 3, works: [{ title: "Portfolio", href: "/works/portfolio" }] },
            { name: "Tailwind CSS", level: 3 },
        ],
    },
    {
        title: "BACKEND",
        items: [
            { name: "Python", level: 3 },
            { name: "FastAPI", level: 3 },
            { name: "Node.js", level: 2 },
            { name: "Express", level: 2 },
        ],
    },
    {
        title: "CLOUD / INFRASTRUCTURE",
        items: [
            { name: "AWS", level: 2 },
            { name: "Docker", level: 2 },
            { name: "Kubernetes", level: 2 },
            { name: "Linux", level: 2 },
        ],
    },
    {
        title: "DESIGN",
        items: [
            { name: "Figma", level: 3 },
            { name: "FigJam", level: 3 },
            { name: "Canva", level: 3 },
        ],
    },
    {
        title: "DATABASE",
        items: [
            { name: "MySQL", level: 3 },
            { name: "SQLite", level: 2 },
        ],
    },
    {
        title: "TOOLING",
        items: [{ name: "Git / GitHub", level: 4 }],
    },
]
