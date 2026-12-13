"use client";

import { useRouter } from "next/navigation";
import type { Locale } from "@/lib/i18n";
import type { ProjectMeta } from "@/lib/projects";
import GlassFolder, { type ArtRecipe, type FolderFile } from "@/components/ui/glass-folder-cards";
import styles from "./CaseStudyFolders.module.css";

export type CaseStudyItem = {
  slug: string;
  meta: ProjectMeta;
};

// 3 recettes d'art génératif fidèles aux tokens d'Antoine (dark_khaki, dusty_olive, dry_sage, ash_brown, white_smoke, amber)
const PALETTE_RECIPES: ArtRecipe[] = [
  {
    // 01 · Olive profond & pointe ambre (Design System & MCP)
    style: "marble",
    colors: ["#16180d", "#2c3019", "#5b6037", "#373d20", "#c47d12", "#e8ad42", "#f1f2e8"],
    scale: 0.68,
    warp: 3.1,
    angle: -0.45,
    gloss: 0.42,
    veins: 0.45,
  },
  {
    // 02 · Brume sauge & pierre chaude (Réassurance UX)
    style: "streak",
    colors: ["#eff1ed", "#e4e4d0", "#bcbd8b", "#766153", "#373d20", "#b29e92", "#f6f7f5"],
    scale: 0.72,
    warp: 1.5,
    angle: -0.55,
    gloss: 0.22,
    veins: 0,
  },
  {
    // 03 · Terre d'ombre & olive doré (Prototypage code & Research IA)
    style: "marble",
    colors: ["#171311", "#2f2621", "#766153", "#444829", "#bcbd8b", "#e8ad42", "#eff1ed"],
    scale: 0.72,
    warp: 3.3,
    angle: 0.9,
    gloss: 0.44,
    veins: 0.48,
  },
];

const TONES: Array<"dark" | "light"> = ["dark", "light", "dark"];

export default function CaseStudyFolders({
  lang,
  projects,
}: {
  lang: Locale;
  projects: CaseStudyItem[];
}) {
  const router = useRouter();

  return (
    <div className={styles.wrapper}>
      <div className={styles.grid}>
        {projects.map(({ slug, meta }, index) => {
          const href = `/${lang}/work/${slug}`;
          const recipe = PALETTE_RECIPES[index % PALETTE_RECIPES.length];
          const tone = TONES[index % TONES.length];

          const files: FolderFile[] =
            lang === "fr"
              ? [
                  { name: "01 · Contexte & enjeux", meta: meta.year, href },
                  { name: "02 · Démarche & système", meta: meta.tags[0] ?? "UX", href },
                  { name: "Lire l'étude de cas →", meta: meta.role, art: recipe, href },
                ]
              : [
                  { name: "01 · Context & problem", meta: meta.year, href },
                  { name: "02 · Process & system", meta: meta.tags[0] ?? "UX", href },
                  { name: "Read case study →", meta: meta.role, art: recipe, href },
                ];

          return (
            <div key={slug} className={styles.item}>
              <GlassFolder
                label={meta.title}
                meta={`0${index + 1} · ${meta.year}`}
                tone={tone}
                art={recipe}
                seed={(index + 1) * 7}
                files={files}
                action="more"
                width={286}
                appearDelay={index * 120}
                menu={[
                  {
                    label: lang === "fr" ? "Lire l'étude de cas →" : "Read case study →",
                    onSelect: () => router.push(href),
                  },
                ]}
              />
              <p className={styles.caption}>{meta.summary}</p>
            </div>
          );
        })}
      </div>

      <p className={styles.hint}>
        {lang === "fr"
          ? "Survolez pour entrouvrir · Cliquez sur un dossier pour feuilleter · Cliquez un feuillet pour lire"
          : "Hover to lean · Click a folder to fan out · Click any sheet to read"}
      </p>
    </div>
  );
}
