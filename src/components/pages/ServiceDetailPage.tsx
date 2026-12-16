import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Plus,
} from "lucide-react";
import { SERVICE_PAGES, type ServicePageData } from "@/data/service-pages";
import { imageFor } from "@/data/service-images";

const stories: Record<
  string,
  { title: string; accent: string; brief: string; example: string }
> = {
  "web-development": {
    title: "Websites that",
    accent: "win customers.",
    brief: "Turn visits into bookings",
    example:
      "For a consultancy, pair focused service pages with a short booking flow. Track which pages lead to completed appointments.",
  },
  "app-development": {
    title: "Mobile apps",
    accent: "worth keeping.",
    brief: "Make repeat orders easy",
    example:
      "For a local retailer, let customers save favourites, reorder in a few taps and follow delivery updates from one screen.",
  },
  "digital-marketing": {
    title: "Campaigns that",
    accent: "drive sales.",
    brief: "Connect ads to sales",
    example:
      "For a B2B launch, connect each ad to a dedicated landing page and trace qualified enquiries through the sales pipeline.",
  },
  "seo-services": {
    title: "Get found",
    accent: "in search.",
    brief: "Reach nearby customers",
    example:
      "For a business with several locations, build useful local pages, fix indexing issues and track enquiries by location.",
  },
  "ui-ux-design": {
    title: "Interfaces that",
    accent: "feel simple.",
    brief: "Simplify onboarding",
    example:
      "For a subscription product, test a shorter sign-up flow with new users before handing the approved prototype to engineering.",
  },
  ecommerce: {
    title: "Online stores",
    accent: "built to sell.",
    brief: "Reduce checkout friction",
    example:
      "For a fashion store, bring sizing, delivery costs and payment options into view before shoppers reach checkout.",
  },
  "saas-development": {
    title: "SaaS products",
    accent: "built to scale.",
    brief: "Launch a team workspace",
    example:
      "For a growing software company, start with team invitations, role permissions and subscription billing in a single release.",
  },
  "video-creation": {
    title: "Brand stories",
    accent: "in motion.",
    brief: "Show the product in action",
    example:
      "For a product launch, turn one shoot into a homepage film, a narrated walkthrough and short vertical clips for social channels.",
  },
};
const number = (i: number) => String(i + 1).padStart(2, "0");
const wrap = "mx-auto max-w-7xl px-5 sm:px-8";
const heading =
  "font-display text-4xl font-bold tracking-[-.045em] sm:text-5xl";
const label =
  "mb-5 flex items-center gap-3 font-mono text-xs uppercase tracking-[.16em] text-[#B6FF33]";

export function ServiceDetailPage({ page }: { page: ServicePageData }) {
  const index = SERVICE_PAGES.findIndex((s) => s.slug === page.slug);
  const story = stories[page.slug];
  const next = SERVICE_PAGES[(index + 1) % SERVICE_PAGES.length];
  return (
    <>
      <section className={wrap + " pb-12 pt-7 lg:pb-20"}>
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-3 text-xs text-slate-400"
        >
          <Link href="/" className="hover:underline">
            Home
          </Link>{" "}
          /{" "}
          <Link href="/services" className="hover:underline">
            Services
          </Link>{" "}
          /{" "}
          <span aria-current="page" className="text-slate-200">
            {page.name}
          </span>
        </nav>
        <div className="mt-8 grid items-center gap-9 lg:grid-cols-[1.08fr_1fr] lg:gap-12">
          <div>
            <p className={label}>
              <span className="h-px w-9 bg-current" />
              {page.name}
            </p>
            <h1 className="font-display text-[clamp(2.6rem,6vw,5.25rem)] font-bold leading-[1.06] tracking-[-.065em]">
              <span className="sr-only">{page.name} — </span>
              {story.title}
              <br />
              <span className="text-[#B6FF33]">{story.accent}</span>
            </h1>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-slate-300 sm:text-lg">
              {page.sub}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-6 text-sm font-bold">
              <Link
                href="/contact"
                className="inline-flex items-center gap-4 rounded-full bg-[#B6FF33] px-6 py-4 text-[#07090E] hover:bg-[#c8ff61]"
              >
                Start your project <ArrowUpRight size={18} />
              </Link>
              <a
                href="#scope"
                className="inline-flex min-h-11 items-center gap-2 hover:underline"
              >
                What’s included <ArrowDown size={16} />
              </a>
            </div>
          </div>
          <div className="relative isolate flex min-h-[22rem] flex-col justify-between overflow-hidden rounded-[2rem] bg-black p-5 text-[#fafafa] sm:p-7 lg:min-h-[31rem]">
            <Image
              src={imageFor(page.slug)}
              fill
              preload
              sizes="(min-width:1024px) 46vw, 100vw"
              alt=""
              className="-z-20 object-cover"
            />
            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/95 via-black/15 to-transparent" />
            <span className="self-start rounded-full border border-white/25 bg-black/65 px-4 py-2 font-mono text-xs backdrop-blur">
              SERVICE {number(index)} / 08
            </span>
            <div className="mt-24">
              <p
                className="font-mono text-[11px] uppercase tracking-[.2em]"
                style={{ color: "#b6ff33" }}
              >
                Example brief
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight">
                {story.brief}
              </h2>
              <p className="mt-2 max-w-md text-sm leading-relaxed">
                {story.example}
              </p>
            </div>
          </div>
        </div>
      </section>
      <section
        id="scope"
        className="scroll-mt-28 border-y border-white/10 bg-[#0E121B]"
      >
        <div
          className={
            wrap +
            " grid gap-9 py-12 lg:grid-cols-[1fr_1.25fr] lg:gap-16 lg:py-16"
          }
        >
          <div>
            <h2 className="font-display text-3xl font-bold tracking-tight">
              What’s included
            </h2>
            <p className="mt-4 leading-relaxed text-slate-300">{page.intro}</p>
          </div>
          <ul className="grid content-center gap-x-5 gap-y-5 sm:grid-cols-2">
            {page.included.map((item) => (
              <li
                key={item}
                className="flex items-center gap-3 text-sm font-semibold"
              >
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-[#B6FF33]/10 text-[#B6FF33]">
                  <Check size={16} />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section
        className={
          wrap +
          " grid gap-10 py-16 lg:grid-cols-[.8fr_1.2fr] lg:gap-20 lg:py-24"
        }
      >
        <div>
          <p className={label}>Capabilities</p>
          <h2 className={heading}>
            {page.name}
            <br />
            in detail
          </h2>
          <Link
            href="/work"
            className="mt-7 inline-flex items-center gap-3 border-b border-current pb-1 text-sm font-semibold"
          >
            Explore our work <ArrowUpRight size={16} />
          </Link>
        </div>
        <ol>
          {page.offerings.map((o, i) => (
            <li
              key={o.title}
              className="flex gap-5 border-t border-white/15 py-6 first:pt-5 sm:gap-8"
            >
              <span className="pt-1 font-mono text-sm text-[#B6FF33]">
                {number(i)}
              </span>
              <div>
                <h3 className="font-display text-xl font-semibold">
                  {o.title}
                </h3>
                <p className="mt-2 leading-relaxed text-slate-300">{o.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
      <section className="bg-[#0B0F17]">
        <div className={wrap + " py-16 lg:py-20"}>
          <p className={label}>Project process</p>
          <h2 className={heading}>How we work</h2>
          <ol className="mt-10 grid gap-x-7 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
            {page.process.map((step, i) => (
              <li
                key={step.title}
                className="relative border-t border-white/15 pt-6"
              >
                <span className="absolute -top-1 left-0 size-2 rounded-full bg-[#B6FF33]" />
                <h3 className="flex items-center gap-4 font-display text-xl font-semibold">
                  <span className="font-mono text-xs text-slate-400">
                    {number(i)}
                  </span>
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {step.desc}
                </p>
              </li>
            ))}
          </ol>
          <div className="mt-14 border-t border-white/10 pt-8">
            <h3 className="font-display text-xl font-semibold">
              Technologies &amp; tools
            </h3>
            <ul className="mt-5 flex flex-wrap gap-2">
              {page.tools.map((t) => (
                <li
                  key={t}
                  className="rounded-full border border-white/15 px-4 py-2 text-sm text-slate-300"
                >
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <section
        className={
          wrap +
          " grid gap-9 py-16 lg:grid-cols-[.8fr_1.2fr] lg:gap-20 lg:py-24"
        }
      >
        <h2 className={heading}>Frequently asked questions</h2>
        <div>
          {page.faqs.map((f) => (
            <details
              className="group border-b border-white/15 first:border-t"
              key={f.q}
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-6 font-display text-lg font-semibold">
                {f.q}
                <Plus
                  className="shrink-0 text-[#B6FF33] group-open:rotate-45 motion-safe:transition-transform"
                  size={20}
                />
              </summary>
              <p className="pb-6 leading-relaxed text-slate-300">{f.a}</p>
            </details>
          ))}
        </div>
      </section>
      <div className={wrap + " pb-20"}>
        <section className="flex flex-wrap items-center justify-between gap-7 rounded-3xl bg-[#B6FF33] p-7 text-[#07090E] sm:p-12">
          <div>
            <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Let’s plan your project.
            </h2>
            <p className="mt-3">
              Talk through your goals, timeline and budget with our team.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-4 rounded-full bg-black px-6 py-4 text-sm font-bold text-[#fafafa]"
          >
            Get a free quote <ArrowUpRight size={17} />
          </Link>
        </section>
        <nav
          aria-label="Explore services"
          className="mt-10 flex flex-wrap items-center justify-between gap-6"
        >
          <Link
            href="/services"
            className="inline-flex items-center gap-3 text-sm"
          >
            <ArrowLeft size={16} />
            All services
          </Link>
          <Link
            href={`/services/${next.slug}`}
            className="inline-flex items-center gap-4 font-display text-xl font-semibold"
          >
            <span className="font-mono text-xs uppercase text-slate-400">
              Next
            </span>
            {next.name}
            <ArrowRight size={19} />
          </Link>
        </nav>
        <div className="mt-7 flex flex-wrap gap-x-6 gap-y-4 border-t border-white/10 pt-6">
          {SERVICE_PAGES.filter(
            (s) => s.slug !== page.slug && s.slug !== next.slug,
          ).map((s) => (
            <Link
              className="text-sm text-slate-400 hover:underline"
              href={`/services/${s.slug}`}
              key={s.slug}
            >
              {s.name}
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
