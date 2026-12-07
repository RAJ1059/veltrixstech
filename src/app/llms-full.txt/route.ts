import { INSIGHTS, PROCESS_STEPS, PORTFOLIO_PROJECTS, SERVICES, WHY_CHOOSE_ITEMS } from "@/data/site-data";
import { CONTACT_EMAIL, CONTACT_PHONE, SITE_DESCRIPTION, SITE_NAME, SITE_URL, TAGLINE, absoluteUrl } from "@/lib/seo";

/** llms-full.txt: the full site content in one markdown document for AI assistants. */
export function GET() {
  const services = SERVICES.map(
    (s) => `### ${s.title}\n\n${s.description}\n\nDeliverables: ${s.deliverables.join(", ")}.`
  ).join("\n\n");
  const process = PROCESS_STEPS.map(
    (p) => `### Phase ${p.step}: ${p.title} (${p.cadence})\n\n${p.summary} ${p.details}\n\nOutputs: ${p.outputs.join(", ")}.`
  ).join("\n\n");
  const why = WHY_CHOOSE_ITEMS.map((w) => `- ${w.title}: ${w.subtitle}`).join("\n");
  const work = PORTFOLIO_PROJECTS.map(
    (p) => `### ${p.title}\n\nIndustry: ${p.industry}. Scope: ${p.scope.join(", ")}.\n\n${p.description} ${p.deliverableSummary}`
  ).join("\n\n");
  const articles = INSIGHTS.map(
    (a) => `### ${a.title}\n\nCategory: ${a.category} · ${a.readTime}\n\n${a.fullBody.join("\n\n")}`
  ).join("\n\n");

  const body = `# ${SITE_NAME}: full content

> ${TAGLINE} ${SITE_DESCRIPTION}

Canonical site: ${SITE_URL}
Short version of this file: ${absoluteUrl("/llms.txt")}

## Services

${services}

## How we work

${process}

## Why choose ${SITE_NAME}

${why}

## Selected work

${work}

## Articles

${articles}

## Contact

Email ${CONTACT_EMAIL} · Phone ${CONTACT_PHONE} · ${absoluteUrl("/contact")}
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600, s-maxage=86400" },
  });
}
