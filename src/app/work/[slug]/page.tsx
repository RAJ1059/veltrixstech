import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Play } from "lucide-react";
import { PageShell } from "@/components/pages/PageShell";
import { ProjectPreview } from "@/components/work/ProjectPreview";
import { LiveDemo } from "@/components/work/LiveDemo";
import { ProjectInquiry } from "@/components/work/ProjectConversion";
import { LAB_PROJECTS, findProject, projectFaqs } from "@/data/work";
import { absoluteUrl } from "@/lib/seo";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return LAB_PROJECTS.map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = findProject((await params).slug);
  if (!p) return { title: "Project not found" };
  return {
    title: `${p.name} — ${p.industry} Interactive Demo`,
    description: `${p.description} Explore the interactive demonstration, design approach, features, and architecture by VeltrixsTech.`,
    alternates: { canonical: `/work/${p.slug}` },
    openGraph: {
      title: `${p.name} | VeltrixsTech Product Lab`,
      description: p.description,
      url: absoluteUrl(`/work/${p.slug}`),
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${p.name} | VeltrixsTech`,
      description: p.description,
    },
  };
}
export default async function ProjectPage({ params }: Props) {
  const p = findProject((await params).slug);
  if (!p) notFound();
  const faqs = projectFaqs(p);
  const related = LAB_PROJECTS.filter((v) => v.slug !== p.slug)
    .sort(
      (a, b) =>
        Number(b.categories.some((c) => p.categories.includes(c))) -
        Number(a.categories.some((c) => p.categories.includes(c))),
    )
    .slice(0, 3);
  const structured = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        name: `${p.name} — Demonstration project`,
        description: p.description,
        url: absoluteUrl(`/work/${p.slug}`),
        creator: { "@id": absoluteUrl("/#organization") },
        keywords: p.categories.join(", "),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { name: "Home", item: absoluteUrl("/") },
          { name: "Work", item: absoluteUrl("/work") },
          { name: p.name, item: absoluteUrl(`/work/${p.slug}`) },
        ].map((v, i) => ({ "@type": "ListItem", position: i + 1, ...v })),
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
  return (
    <PageShell>
      <div
        className="work-lab"
        style={{ "--project-color": p.color } as React.CSSProperties}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structured).replace(/</g, "\\u003c"),
          }}
        />
        <section className="case-hero">
          <nav className="lab-breadcrumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <Link href="/work">Work</Link>
            <span>/</span>
            <span aria-current="page">{p.name}</span>
          </nav>
          <div className="case-hero-grid">
            <div>
              <p className="lab-eyebrow">PRODUCT LAB / DEMONSTRATION PROJECT</p>
              <h1>{p.name}</h1>
              <p className="case-tagline">{p.tagline}</p>
            </div>
            <div>
              <p>{p.description}</p>
              <div className="case-actions">
                <a className="lab-button" href="#demo">
                  Explore live demo <Play size={14} />
                </a>
                <a className="lab-text-link" href="#inquiry">
                  Build a similar project <ArrowUpRight size={16} />
                </a>
              </div>
            </div>
          </div>
          <div className="case-facts">
            <div>
              <small>INDUSTRY</small>
              <p>{p.industry}</p>
            </div>
            <div>
              <small>DISCIPLINES</small>
              <p>{p.categories.join(" · ")}</p>
            </div>
            <div>
              <small>PROJECT TYPE</small>
              <p>Interactive concept · Fictional sample data</p>
            </div>
          </div>
        </section>
        <section
          id="demo"
          className="lab-section case-demo"
          aria-label={`${p.name} interactive demo`}
        >
          <div className="case-demo-heading">
            <span className="lab-eyebrow">
              <span className="status-dot" /> YOUR HANDS. OUR WORK.
            </span>
            <p>Try the controls below. All changes reset on reload.</p>
          </div>
          <LiveDemo project={p} />
        </section>
        <section className="lab-section case-overview">
          <div>
            <p className="lab-eyebrow">01 / THE IDEA</p>
            <h2>
              Built around
              <br />
              <em>a real need.</em>
            </h2>
          </div>
          <div>
            <p>
              {p.description} This concept explores how a focused interface can
              serve {p.industry.toLowerCase()} teams with less friction.
            </p>
            <div className="case-challenges">
              <div>
                <h3>The challenge</h3>
                <p>{p.challenge}</p>
              </div>
              <div>
                <h3>Our proposed solution</h3>
                <p>{p.solution}</p>
              </div>
            </div>
          </div>
        </section>
        <section className="lab-section">
          <p className="lab-eyebrow">02 / PRODUCT CAPABILITIES</p>
          <h2>
            Purpose in every <em>interaction.</em>
          </h2>
          <div className="case-feature-grid">
            {p.features.map((f, i) => (
              <div key={f}>
                <span>0{i + 1} / EXPLORE</span>
                <h3>{f}</h3>
                <p>
                  Try {f.toLowerCase()} in the live workspace above using the
                  supplied sample data.
                </p>
              </div>
            ))}
          </div>
        </section>
        <section className="lab-section case-architecture">
          <p className="lab-eyebrow">03 / UNDER THE SURFACE</p>
          <h2>
            Thoughtfully designed.
            <br />
            <em>Clearly engineered.</em>
          </h2>
          <div className="project-stack">
            {p.stack.map((s) => (
              <span key={s}>{s}</span>
            ))}
          </div>
          <div className="architecture-flow">
            <div>
              <small>01 / PRESENTATION</small>
              <h3>App Router + React</h3>
              <p>
                Server-rendered project content, semantic navigation, and
                responsive client components.
              </p>
            </div>
            <div>
              <small>02 / INTERACTION</small>
              <h3>Typed local state</h3>
              <p>
                {p.features.join(", ")} run in the browser. Demo state is
                intentionally reset on reload.
              </p>
            </div>
            <div>
              <small>03 / PRODUCTION EXTENSION</small>
              <h3>Your integrations</h3>
              <p>
                A real implementation would add authentication, validated APIs,
                persistent storage, and monitoring. These services are not
                connected in this demo.
              </p>
            </div>
          </div>
          <div className="case-process">
            {[
              [
                "Discover",
                `Define the primary ${p.industry.toLowerCase()} user journey and the problem worth solving.`,
              ],
              [
                "Design",
                `Prioritize ${p.features[0].toLowerCase()} and create a clear visual hierarchy.`,
              ],
              [
                "Build",
                "Implement responsive components, explicit interaction states, and accessible controls.",
              ],
              [
                "Validate",
                "Exercise the main flow, edge cases, and smaller screens before expanding the scope.",
              ],
            ].map(([title, body], i) => (
              <div key={title}>
                <span>0{i + 1}</span>
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
            ))}
          </div>
          <div className="case-benefit">
            <h3>The intended impact</h3>
            <p>{p.benefit}</p>
            <small>
              Expected design benefits, not measured outcomes. No client
              performance results are claimed.
            </small>
          </div>
        </section>
        <section className="lab-section case-faq">
          <p className="lab-eyebrow">04 / GOOD QUESTIONS</p>
          <h2>
            A little more <em>clarity.</em>
          </h2>
          {faqs.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </section>
        <section className="lab-section">
          <p className="lab-eyebrow">KEEP EXPLORING</p>
          <h2>More possibilities.</h2>
          <div className="case-related">
            {related.map((r) => (
              <Link key={r.slug} href={`/work/${r.slug}`}>
                <ProjectPreview project={r} />
                <h3>
                  {r.name}
                  <ArrowUpRight size={18} />
                </h3>
              </Link>
            ))}
          </div>
        </section>
        <ProjectInquiry project={p.name} />
      </div>
    </PageShell>
  );
}
