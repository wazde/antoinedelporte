import { dictionaries, type Locale } from "@/lib/i18n";
import { getProjects } from "@/lib/projects";
import CyclingTitle from "@/components/CyclingTitle";
import CaseStudyFolders from "@/components/CaseStudyFolders";
import styles from "./page.module.css";

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const lang = (await params).lang as Locale;
  const t = dictionaries[lang];
  const projects = (await getProjects(lang)).map(({ slug, meta }) => ({ slug, meta }));

  return (
    <div className="container">
      {/* HÉRO ARCHITECTURAL CENTRÉ (style Bayshore) */}
      <section className={styles.hero}>
        <CyclingTitle prefix={t.home.heroPrefix} facets={t.home.heroFacets} />
        <p className={styles.intro}>{t.home.intro}</p>
        <a href="#work" className={styles.primaryCta}>
          {t.home.ctaWork}
        </a>
      </section>

      {/* 3 PILIERS EN GRILLE ÉDITORIALE OUVERTE (FILETS FINS) */}
      <section className={styles.pillarsSection} aria-label={t.home.pillarsTitle}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>{t.home.pillarsTitle}</h2>
          <span className={styles.sectionCount}>03</span>
        </div>

        <ol className={styles.pillars}>
          {t.home.pillars.map((p) => (
            <li key={p.num} className={styles.pillar}>
              <span className={styles.pillarNum}>{p.num}</span>
              <h3 className={styles.pillarHeading}>{p.label}</h3>
              <p className={styles.pillarText}>{p.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* 3 DOSSIERS VERRE DÉPOLI INTERACTIFS (ÉTUDES DE CAS) */}
      <section id="work" className={styles.workSection}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>{t.home.selected}</h2>
          <span className={styles.sectionCount}>0{projects.length}</span>
        </div>

        <CaseStudyFolders lang={lang} projects={projects} />
      </section>
    </div>
  );
}
