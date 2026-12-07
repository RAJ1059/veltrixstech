import { PORTFOLIO_PROJECTS, SERVICES, INSIGHTS } from "@/data/site-data";
import { CONTACT_EMAIL, CONTACT_PHONE, INSTAGRAM_URL, LINKEDIN_URL, SEO_PAGES, SITE_DESCRIPTION, SITE_NAME, SITE_URL, TAGLINE, absoluteUrl } from "@/lib/seo";

/** llms.txt: a concise, markdown map of the site for AI assistants (https://llmstxt.org). */
export function GET() {
  const pages = SEO_PAGES.filter((p) => p.path !== "/")
    .map((p) => `- [${p.title}](${absoluteUrl(p.path)}): ${p.description}`)
    .join("\n");
  const services = SERVICES.map((s) => `- ${s.title}: ${s.description}`).join("\n");
  const work = PORTFOLIO_PROJECTS.map((p) => `- ${p.title} (${p.industry}): ${p.description}`).join("\n");
  const insights = INSIGHTS.map((a) => `- ${a.title} (${a.category}): ${a.excerpt}`).join("\n");

  const body = `# ${SITE_NAME}

> ${TAGLINE} ${SITE_DESCRIPTION}

${SITE_NAME} is a digital marketing and technology studio. It combines brand strategy, creative design, modern web engineering, SEO, performance marketing and AI automation so brands turn attention into measurable growth.

## Key pages

- [Home](${SITE_URL}): Overview of services, process, results and insights.
${pages}

## Services

${services}

## Selected work

${work}

## Insights

${insights}

## Contact

- Email: ${CONTACT_EMAIL}
- Phone: ${CONTACT_PHONE}
- Contact form: ${absoluteUrl("/contact")}
- LinkedIn: ${LINKEDIN_URL}
- Instagram: ${INSTAGRAM_URL}

## Optional

- [Full text version for LLMs](${absoluteUrl("/llms-full.txt")}): Expanded service, process and article content.
- [Sitemap](${absoluteUrl("/sitemap.xml")})
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600, s-maxage=86400" },
  });
}
