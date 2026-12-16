"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  Search,
  Sparkles,
  Command,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { LAB_PROJECTS, CATEGORIES } from "@/data/work";
import { PORTFOLIO_PROJECTS } from "@/data/site-data";
import { MagneticButton } from "@/components/MagneticButton";
import {
  ProjectFinder,
  ProjectInquiry,
} from "@/components/work/ProjectConversion";
import { ProjectPreview } from "@/components/work/ProjectPreview";
import Image from "next/image";

function LabEffects() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) return;
    let dispose = () => {};
    let cancelled = false;
    Promise.all([import("lenis"), import("gsap")]).then(
      ([{ default: Lenis }, { gsap }]) => {
        if (cancelled) return;
        const lenis = new Lenis({
          autoRaf: true,
          anchors: true,
          prevent: (node) => Boolean(node.closest(".product-demo")),
        });
        const animation = gsap.to(ref.current, {
          rotation: 360,
          duration: 90,
          repeat: -1,
          ease: "none",
        });
        dispose = () => {
          lenis.destroy();
          animation.kill();
        };
      },
    );
    const stop = () => {
      cancelled = true;
      dispose();
    };
    media.addEventListener("change", stop);
    return () => {
      stop();
      media.removeEventListener("change", stop);
    };
  }, []);
  return (
    <div ref={ref} className="lab-orbit" aria-hidden="true">
      <i />
      <i />
      <i />
    </div>
  );
}
export function WorkPage() {
  const [category, setCategory] = useState("All projects");
  const [query, setQuery] = useState("");
  const [hero, setHero] = useState(0);
  const reduced = useReducedMotion();
  const filtered = LAB_PROJECTS.filter(
    (p) =>
      (category === "All projects" || p.categories.includes(category)) &&
      `${p.name} ${p.description} ${p.industry} ${p.categories.join(" ")} ${p.stack.join(" ")}`
        .toLowerCase()
        .includes(query.toLowerCase().trim()),
  );
  const featured = LAB_PROJECTS[hero];
  return (
    <div className="work-lab">
      <section className="lab-hero">
        <LabEffects />
        <div className="lab-hero-top">
          <p className="lab-eyebrow">
            <span className="status-dot" /> VELTRIXSTECH / THE PRODUCT LAB
          </p>
          <span className="lab-edition">IDEAS MADE INTERACTIVE · VOL. 01</span>
        </div>
        <div className="lab-hero-grid">
          <div className="lab-hero-copy">
            <motion.h1 initial={false} animate={{ opacity: 1 }}>
              <span>Tomorrow’s</span>
              <br />
              possibilities.
              <br />
              <em>Built today.</em>
              <span className="hero-asterisk" aria-hidden="true">
                ✳
              </span>
            </motion.h1>
            <p>
              A collection of ambitious ideas, thoughtful design,
              <br className="desktop-break" /> and technology you can actually
              try.
            </p>
            <div className="lab-hero-actions">
              <MagneticButton href="#collection" className="lab-button">
                Explore the work <ArrowDown size={17} />
              </MagneticButton>
              <a href="#project-finder" className="lab-text-link">
                Find your fit <Sparkles size={15} />
              </a>
            </div>
            <div className="lab-hero-note">
              <span>10</span>
              <p>
                Interactive concepts.
                <br />
                Endless starting points.
              </p>
              <span className="note-divider" />
              <small>
                DESIGNED TO INSPIRE.
                <br />
                ENGINEERED TO WORK.
              </small>
            </div>
          </div>
          <div className="hero-showcase">
            <div className="showcase-label">
              <span>
                <i /> LIVE CONCEPT PREVIEW
              </span>
              <span>0{hero + 1} / 03</span>
            </div>
            <motion.div
              key={featured.slug}
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <Link
                href={`/work/${featured.slug}#demo`}
                aria-label={`Explore ${featured.name} live demo`}
              >
                <ProjectPreview project={featured} />
              </Link>
            </motion.div>
            <div className="showcase-footer">
              <div>
                <small>FEATURED EXPERIMENT</small>
                <Link href={`/work/${featured.slug}`}>
                  {featured.name} <ArrowUpRight size={19} />
                </Link>
              </div>
              <div
                className="showcase-dots"
                aria-label="Choose featured project"
              >
                {LAB_PROJECTS.slice(0, 3).map((p, i) => (
                  <button
                    key={p.slug}
                    aria-label={`Preview ${p.name}`}
                    aria-pressed={hero === i}
                    onClick={() => setHero(i)}
                    className={hero === i ? "active" : ""}
                  />
                ))}
              </div>
            </div>
            <div className="showcase-floating">
              <span>
                <Command size={18} />
              </span>
              <div>
                Beyond the mockup.
                <small>Real interactions. Real possibilities.</small>
              </div>
              <ArrowUpRight size={17} />
            </div>
          </div>
        </div>
        <div className="lab-discipline-strip">
          <span>STRATEGY → DESIGN → ENGINEERING</span>
          <span>
            AI SYSTEMS <i /> DIGITAL PRODUCTS <i /> CONNECTED EXPERIENCES
          </span>
          <a href="#collection">
            SCROLL TO EXPLORE <ArrowDown size={13} />
          </a>
        </div>
      </section>
      <section id="collection" className="lab-section lab-collection">
        <div className="lab-section-heading">
          <div>
            <p className="lab-eyebrow">01 / SELECTED CONCEPTS</p>
            <h2>
              Not just seen.
              <br />
              <em>Experienced.</em>
            </h2>
          </div>
          <div>
            <p>
              Open a product. Try an idea. Find your next advantage.
              <br />
              Every project below is an interactive demonstration.
            </p>
            <label className="lab-search">
              <Search size={17} />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search projects, industries, technology…"
                aria-label="Search projects"
              />
              {query && (
                <button onClick={() => setQuery("")} aria-label="Clear search">
                  ×
                </button>
              )}
            </label>
          </div>
        </div>
        <div className="lab-filters" aria-label="Project categories">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              aria-pressed={category === c}
              className={category === c ? "active" : ""}
              onClick={() => setCategory(c)}
            >
              {c}
              {c === "All projects" && <span>10</span>}
            </button>
          ))}
        </div>
        <div className="collection-count" aria-live="polite">
          <span>
            {String(filtered.length).padStart(2, "0")} PROJECTS TO EXPLORE
          </span>
          <span>ALL CONCEPTS · NO CLIENT RESULTS CLAIMED</span>
        </div>
        <div className="lab-project-grid">
          {filtered.map((p) => (
            <motion.article
              className="lab-project-card"
              key={p.slug}
              initial={false}
              whileInView={
                reduced ? undefined : { opacity: [0.8, 1], y: [16, 0] }
              }
              viewport={{ once: true }}
              whileHover={reduced ? undefined : { y: -5 }}
              transition={{ duration: 0.25 }}
            >
              <Link
                className="preview-link"
                href={`/work/${p.slug}`}
                aria-label={`View ${p.name} case study`}
              >
                <ProjectPreview project={p} />
                <span className="preview-open">
                  <ArrowUpRight size={22} />
                </span>
              </Link>
              <div className="project-card-info">
                <div className="project-card-meta">
                  <span>{p.categories[0]}</span>
                  <span>
                    DEMO PROJECT /{" "}
                    {String(LAB_PROJECTS.indexOf(p) + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3>
                  <Link href={`/work/${p.slug}`}>{p.name}</Link>
                  <span>↗</span>
                </h3>
                <p>{p.description}</p>
                <div className="project-stack">
                  {p.stack.slice(0, 3).map((s) => (
                    <span key={s}>{s}</span>
                  ))}
                </div>
                <div className="project-card-links">
                  <Link href={`/work/${p.slug}`}>
                    View case study <ArrowUpRight size={14} />
                  </Link>
                  <Link href={`/work/${p.slug}#demo`}>
                    Live demo <span className="status-dot" />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
        {!filtered.length && (
          <div className="lab-empty">
            <Search size={30} />
            <h3>No projects found.</h3>
            <p>Try a broader term or a different category.</p>
            <button
              className="lab-button"
              onClick={() => {
                setCategory("All projects");
                setQuery("");
              }}
            >
              Reset filters
            </button>
          </div>
        )}
      </section>
      <ProjectFinder />
      <section className="lab-section lab-client-work">
        <div className="lab-section-heading">
          <div>
            <p className="lab-eyebrow">02 / OUT IN THE WORLD</p>
            <h2>
              From the lab.
              <br />
              <em>Into real life.</em>
            </h2>
          </div>
          <p>Explore the existing live websites in our portfolio.</p>
        </div>
        <div className="client-work-grid">
          {PORTFOLIO_PROJECTS.filter((p) => p.url).map((p) => (
            <a
              key={p.id}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="client-work-image">
                <Image
                  src={p.image}
                  alt={p.imageAlt}
                  fill
                  sizes="(max-width: 700px) 100vw, 33vw"
                />
              </div>
              <small>{p.industry}</small>
              <h3>
                {p.title.split("—")[0]}
                <ArrowUpRight size={18} />
              </h3>
              <p>{p.description}</p>
              <span>Visit live website ↗</span>
            </a>
          ))}
        </div>
      </section>
      <ProjectInquiry />
    </div>
  );
}
