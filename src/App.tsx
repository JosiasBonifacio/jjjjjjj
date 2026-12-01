import { useEffect, useRef, useState } from "react";
import { Trans, useTranslation } from "react-i18next";
import placeholderImage from "./assets/falta-colocar.svg";
import heroPlaceholderImage from "./assets/falta-colocar-hero.svg";
import LanguageSelector from "./components/LanguageSelector";

type CategoryKey = "web" | "motion" | "threeD" | "digitalArt" | "characters" | "experimental";
type FilterCategory = "all" | CategoryKey;

type Project = {
  id: string;
  category: CategoryKey;
  number: string;
  format: "wide" | "tall" | "square";
};

const categories: FilterCategory[] = [
  "all",
  "web",
  "motion",
  "threeD",
  "digitalArt",
  "characters",
  "experimental",
];
const projects: Project[] = [
  { id: "softSystems", category: "threeD", number: "001", format: "tall" },
  { id: "nocturne", category: "web", number: "002", format: "wide" },
  { id: "afterimage", category: "motion", number: "003", format: "square" },
  { id: "liminal", category: "characters", number: "004", format: "tall" },
  { id: "field", category: "experimental", number: "005", format: "wide" },
  { id: "relic", category: "digitalArt", number: "006", format: "square" },
];

const capabilities = ["web", "motion", "threeD", "digitalArt"] as const;

function Mark() {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true">
      <path d="M5 7 20 34 35 7M11 7l9 17 9-17" fill="none" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d={diagonal ? "M5 19 19 5M8 5h11v11" : "M4 12h16m-5-5 5 5-5 5"}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
      />
    </svg>
  );
}

export default function App() {
  const { t, i18n } = useTranslation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<FilterCategory>("all");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [progress, setProgress] = useState(0);
  const heroRef = useRef<HTMLElement>(null);
  const language = i18n.resolvedLanguage ?? i18n.language;

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = t("page.title");

    const description = t("page.description");
    document
      .querySelector<HTMLMetaElement>('meta[name="description"]')
      ?.setAttribute("content", description);
    document
      .querySelector<HTMLMetaElement>('meta[property="og:description"]')
      ?.setAttribute("content", description);
  }, [language, t]);

  useEffect(() => {
    const update = () => {
      const range = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(range > 0 ? window.scrollY / range : 0);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("is-locked", menuOpen || Boolean(selectedProject));
    return () => document.body.classList.remove("is-locked");
  }, [menuOpen, selectedProject]);

  const onPointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (!heroRef.current) return;
    const x = (event.clientX / window.innerWidth - 0.5) * 2;
    const y = (event.clientY / window.innerHeight - 0.5) * 2;
    heroRef.current.style.setProperty("--mx", x.toFixed(3));
    heroRef.current.style.setProperty("--my", y.toFixed(3));
  };

  const visibleProjects =
    activeCategory === "all"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  const navigationItems = [
    ["01", t("navigation.home"), "#top"],
    ["02", t("navigation.work"), "#work"],
    ["03", t("navigation.studio"), "#studio"],
    ["04", t("navigation.capabilities"), "#capabilities"],
    ["05", t("navigation.contact"), "#contact"],
  ];

  return (
    <main>
      <div className="grain" aria-hidden="true" />
      <div className="progress" style={{ transform: `scaleX(${progress})` }} />

      <header className="site-header">
        <a className="brand" href="#top" aria-label={t("brand.homeLabel")}>
          <span className="brand-mark"><Mark /></span>
          <span>VELURA<sup>®</sup></span>
        </a>
        <span className="header-note">
          {t("header.note")}<br />{t("header.location")}
        </span>
        <div className="header-actions">
          <LanguageSelector />
          <button className="menu-trigger magnetic" onClick={() => setMenuOpen(true)}>
            <span>{t("header.explore")}</span><i />
          </button>
        </div>
      </header>

      <div className={`menu-overlay ${menuOpen ? "is-open" : ""}`} aria-hidden={!menuOpen}>
        <div className="menu-top">
          <span>{t("navigation.index")}</span>
          <button onClick={() => setMenuOpen(false)}>
            {t("navigation.close")} <span>×</span>
          </button>
        </div>
        <nav aria-label={t("navigation.ariaLabel")}>
          {navigationItems.map(([number, label, href]) => (
            <a href={href} key={number} onClick={() => setMenuOpen(false)}>
              <sup>{number}</sup><span>{label}</span><Arrow diagonal />
            </a>
          ))}
        </nav>
        <div className="menu-foot">
          <span>{t("navigation.location")}</span>
          <span>Instagram&nbsp;&nbsp; Are.na&nbsp;&nbsp; Behance</span>
        </div>
      </div>

      <section id="top" className="hero" ref={heroRef} onPointerMove={onPointerMove}>
        <div className="hero-orbit orbit-one" />
        <div className="hero-orbit orbit-two" />
        <div className="hero-image-wrap">
          <div className="hero-glow" />
          <img className="image-placeholder" src={heroPlaceholderImage} alt={t("hero.artworkAlt")} />
          <span className="specimen-tag">{t("hero.specimen")}</span>
        </div>
        <div className="hero-copy">
          <p>
            <span>{t("hero.creativeDirection")}</span>
            <span>{t("hero.digitalMatter")}</span>
            <span>{t("hero.motionCode")}</span>
          </p>
          <h1
            style={{
              fontFamily: "Manrope",
              borderWidth: "0px",
              borderColor: "rgba(0, 0, 0, 0)",
              borderStyle: "none",
            }}
            aria-label="VELURA"
          >
            {"VELURA".split("").map((letter, index) => (
              <span key={index} style={{ "--i": index } as React.CSSProperties}>{letter}</span>
            ))}
          </h1>
          <div className="hero-bottom">
            <p>{t("hero.statementLeftFirst")}<br />{t("hero.statementLeftSecond")}</p>
            <p>{t("hero.statementRightFirst")}<br />{t("hero.statementRightSecond")}</p>
          </div>
        </div>
        <a className="scroll-cue" href="#manifesto">
          <span>{t("hero.enterField")}</span>
          <i><Arrow /></i>
        </a>
      </section>

      <section id="manifesto" className="manifesto">
        <div className="section-label">
          <span>01</span><span>{t("sectionLabels.position")}</span><span>{t("sectionLabels.studioMark")}</span>
        </div>
        <p className="manifesto-kicker">
          {t("manifesto.kickerFirst")}<br />{t("manifesto.kickerSecond")}
        </p>
        <h2>
          <Trans i18nKey="manifesto.statement" components={{ em: <em /> }} />
        </h2>
        <div className="manifesto-aside">
          <span className="round-mark"><Mark /></span>
          <p>{t("manifesto.aside")}</p>
        </div>
      </section>

      <section className="portal" aria-label={t("portal.ariaLabel")}>
        <div className="portal-sticky">
          <div className="portal-frame">
            <img className="image-placeholder" src={placeholderImage} alt={t("hero.artworkAlt")} />
          </div>
          <p>{t("portal.statementFirst")}<br />{t("portal.statementSecond")}</p>
          <span>{t("portal.scrollCue")}</span>
        </div>
      </section>

      <section id="work" className="work">
        <div className="section-label light">
          <span>02</span><span>{t("sectionLabels.selectedWork")}</span><span>{t("sectionLabels.workPeriod")}</span>
        </div>
        <div className="work-heading">
          <h2>{t("work.headingFirst")}<br /><em>{t("work.headingSecond")}</em></h2>
          <p>{t("work.description")}</p>
        </div>
        <div className="filters" role="group" aria-label={t("work.filtersLabel")}>
          {categories.map((category) => {
            const count =
              category === "all"
                ? projects.length
                : projects.filter((project) => project.category === category).length;

            return (
              <button
                key={category}
                className={activeCategory === category ? "active" : ""}
                aria-pressed={activeCategory === category}
                onClick={() => setActiveCategory(category)}
              >
                {t(`categories.${category}`)}<sup>{count}</sup>
              </button>
            );
          })}
        </div>
        <div className="project-grid">
          {visibleProjects.map((project) => (
            <button
              className={`project-card ${project.format}`}
              key={project.id}
              onClick={() => setSelectedProject(project)}
              aria-label={t("work.openProject", { title: t(`projects.${project.id}.title`) })}
            >
              <div className="project-visual">
                <img className="image-placeholder" src={placeholderImage} alt="" />
                <div className="visual-noise" />
                <span className="view-project">
                  {t("work.viewProject")} <Arrow diagonal />
                </span>
              </div>
              <div className="project-meta">
                <span>{project.number}</span>
                <h3>{t(`projects.${project.id}.title`)}</h3>
                <span>{t(`categories.${project.category}`)}</span>
              </div>
            </button>
          ))}
        </div>
      </section>

      <section className="feature">
        <div className="feature-media">
          <img className="image-placeholder" src={placeholderImage} alt={t("feature.artworkAlt")} />
          <div className="feature-scan" />
          <button aria-label={t("feature.playAriaLabel")}>
            <span>▶</span> {t("feature.play")}
          </button>
        </div>
        <div className="feature-copy">
          <span>{t("feature.label")}</span>
          <h2>{t("feature.titleFirst")}<br />{t("feature.titleSecond")}</h2>
          <div>
            <p>{t("feature.description")}</p>
            <p>{t("feature.credits")}<br />{t("feature.year")}</p>
          </div>
        </div>
      </section>

      <section id="studio" className="studio">
        <div className="section-label">
          <span>03</span><span>{t("sectionLabels.studio")}</span><span>{t("sectionLabels.studioMeta")}</span>
        </div>
        <div className="studio-title">
          <span>{t("studio.introFirst")}</span>
          <h2>{t("studio.title")}</h2>
          <span>{t("studio.introLast")}</span>
        </div>
        <div className="studio-composition">
          <div className="studio-image">
            <img className="image-placeholder" src={placeholderImage} alt={t("hero.artworkAlt")} />
          </div>
          <p>{t("studio.description")}</p>
          <blockquote>{t("studio.quote")}</blockquote>
        </div>
      </section>

      <section id="capabilities" className="capabilities">
        <div className="section-label light">
          <span>04</span><span>{t("sectionLabels.capabilities")}</span><span>{t("sectionLabels.capabilitiesMeta")}</span>
        </div>
        <p className="cap-intro">{t("capabilities.intro")}</p>
        <div className="cap-list">
          {capabilities.map((capability, index) => (
            <div className="cap-row" key={capability}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{t(`capabilities.${capability}.title`)}</h3>
              <p>{t(`capabilities.${capability}.description`)}</p>
              <i><Arrow diagonal /></i>
            </div>
          ))}
        </div>
      </section>

      <section className="process">
        <div className="section-label">
          <span>05</span><span>{t("sectionLabels.process")}</span><span>{t("sectionLabels.processMeta")}</span>
        </div>
        <h2>
          {t("process.think")}<br />
          <span>{t("process.disturb")}</span><br />
          {t("process.refine")}
        </h2>
        <div className="process-notes">
          <p><sup>01</sup>{t("process.stepOne")}</p>
          <p><sup>02</sup>{t("process.stepTwo")}</p>
          <p><sup>03</sup>{t("process.stepThree")}</p>
        </div>
      </section>

      <section id="contact" className="contact">
        <div className="contact-orbit" />
        <span className="eyebrow">{t("contact.eyebrow")}</span>
        <h2>{t("contact.titleFirst")}<br /><em>{t("contact.titleSecond")}</em></h2>
        <a href="mailto:studio@velura.design" aria-label={t("contact.emailLabel")}>
          studio@velura.design <Arrow diagonal />
        </a>
        <div className="contact-foot">
          <span>{t("contact.availability")}</span><span>{t("contact.socials")}</span>
        </div>
      </section>

      <footer>
        <a className="brand" href="#top" aria-label={t("brand.homeLabel")}>
          <span className="brand-mark"><Mark /></span>
          <span>VELURA<sup>®</sup></span>
        </a>
        <p>{t("footer.descriptionFirst")}<br />{t("footer.descriptionSecond")}</p>
        <p>{t("footer.copyright")}<br />{t("footer.imageNote")}</p>
        <a href="#top">{t("footer.backToTop")} ↑</a>
      </footer>

      {selectedProject && (
        <div
          className="project-modal"
          role="dialog"
          aria-modal="true"
          aria-label={t(`projects.${selectedProject.id}.title`)}
        >
          <button className="modal-close" onClick={() => setSelectedProject(null)}>
            {t("modal.close")} <span>×</span>
          </button>
          <div className="modal-visual">
            <img className="image-placeholder" src={placeholderImage} alt="" />
            <div className="visual-noise" />
          </div>
          <div className="modal-copy">
            <span>
              {selectedProject.number} / {t(`categories.${selectedProject.category}`)}
            </span>
            <h2>{t(`projects.${selectedProject.id}.title`)}</h2>
            <p>{t(`projects.${selectedProject.id}.description`)}</p>
            <p className="modal-note">
              {t("modal.projectStudy")}<br />{t("modal.readyForImagery")}
            </p>
          </div>
        </div>
      )}
    </main>
  );
}
