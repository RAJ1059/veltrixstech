"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Sparkles, Check, Send } from "lucide-react";
import { LAB_PROJECTS, CATEGORIES } from "@/data/work";
import { FORM_ENDPOINT } from "@/lib/form";
import { CONTACT_EMAIL } from "@/lib/seo";
export function ProjectInquiry({
  project = "Your next project",
}: {
  project?: string;
}) {
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");
  return (
    <section id="inquiry" className="lab-inquiry lab-section">
      <div>
        <p className="lab-eyebrow">THE NEXT CHAPTER IS YOURS</p>
        <h2>
          From possibility
          <br />
          to <em>your product.</em>
        </h2>
        <p>
          Tell us what you’re imagining. We’ll help shape the right starting
          point.
        </p>
        <span className="lab-context">
          <Sparkles size={15} /> Inspired by {project}
        </span>
        <a
          className="lab-text-link"
          href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Free consultation: ${project}`)}`}
        >
          Book a free consultation <ArrowUpRight size={16} />
        </a>
      </div>
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          if (status === "sending") return;
          const form = e.currentTarget;
          setStatus("sending");
          try {
            const data = new FormData(form);
            data.set("project", project);
            data.set("source", "Work product lab");
            const response = await fetch(FORM_ENDPOINT, {
              method: "POST",
              body: data,
              headers: { Accept: "application/json" },
              signal: AbortSignal.timeout(20000),
            });
            if (!response.ok) throw new Error("Submission failed");
            setStatus("success");
            form.reset();
          } catch {
            setStatus("error");
          }
        }}
      >
        <div className="lab-form-pair">
          <label>
            Your name
            <input
              required
              name="name"
              autoComplete="name"
              placeholder="Alex Morgan"
              maxLength={100}
            />
          </label>
          <label>
            Work email
            <input
              required
              name="email"
              type="email"
              autoComplete="email"
              placeholder="alex@company.com"
              maxLength={254}
            />
          </label>
        </div>
        <label>
          Budget range
          <select name="budget" required defaultValue="">
            <option value="" disabled>
              Select a range (USD)
            </option>
            <option>Under $5,000</option>
            <option>$5,000–$15,000</option>
            <option>$15,000–$50,000</option>
            <option>$50,000+</option>
            <option>Help me scope it</option>
          </select>
        </label>
        <label>
          What would you like to build?
          <textarea
            name="message"
            required
            minLength={15}
            maxLength={4000}
            rows={3}
            placeholder="Your goal, audience, and the problem you want to solve…"
          />
        </label>
        <label className="lab-consent">
          <input type="checkbox" name="consent" required />{" "}
          <span>
            I agree to be contacted about this inquiry.{" "}
            <Link href="/privacy-policy">Privacy policy</Link>
          </span>
        </label>
        <button className="lab-button" disabled={status === "sending"}>
          {status === "sending" ? "Sending inquiry…" : "Get a custom quote"}
          <Send size={16} />
        </button>
        <div aria-live="polite">
          {status === "success" && (
            <p className="form-success">
              <Check size={16} /> Your inquiry was submitted. Thank you for
              sharing your idea.
            </p>
          )}
          {status === "error" && (
            <p role="alert">
              We couldn’t submit your inquiry. Please try again or{" "}
              <a href={`mailto:${CONTACT_EMAIL}`}>email us</a>.
            </p>
          )}
        </div>
        <small>
          Sent securely through our existing Formspree contact service.
        </small>
      </form>
    </section>
  );
}
export function ProjectFinder() {
  const [industry, setIndustry] = useState("Any industry");
  const [need, setNeed] = useState("AI & Automation");
  const [budget, setBudget] = useState("1");
  const [goal, setGoal] = useState("Save time");
  const [results, setResults] = useState<
    { slug: string; reason: string }[] | null
  >(null);
  function recommend() {
    const scored = LAB_PROJECTS.map((p) => {
      let score = 0;
      const reasons: string[] = [];
      if (p.industry === industry) {
        score += 5;
        reasons.push(`built around ${industry.toLowerCase()}`);
      }
      if (p.categories.includes(need)) {
        score += 4;
        reasons.push(`explores ${need.toLowerCase()}`);
      }
      if (p.budget <= Number(budget)) {
        score++;
        reasons.push("a useful reference for your scope");
      }
      const relevant =
        goal === "Save time"
          ? p.categories.some((c) => c.includes("Automation"))
          : goal === "Grow revenue"
            ? [
                "nova-commerce",
                "growth-ai",
                "smartcrm",
                "nexus-analytics",
              ].includes(p.slug)
            : ["learnx", "mediconnect", "estate-ai", "neural-ai"].includes(
                p.slug,
              );
      if (relevant) {
        score += 2;
        reasons.push(`supports your goal to ${goal.toLowerCase()}`);
      }
      return { slug: p.slug, score, reason: reasons.join("; ") };
    })
      .sort((a, b) => b.score - a.score)
      .slice(0, 3);
    setResults(scored);
  }
  return (
    <section id="project-finder" className="lab-finder lab-section">
      <div className="lab-section-heading">
        <div>
          <p className="lab-eyebrow">
            <Sparkles size={14} /> FIND YOUR STARTING POINT
          </p>
          <h2>
            Big ambition.
            <br />
            <em>Right-fit inspiration.</em>
          </h2>
        </div>
        <p>
          Four inputs. A curated shortlist.
          <br />
          Find the concepts closest to your next move.
        </p>
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          recommend();
        }}
        className="finder-form"
      >
        <label>
          Your industry
          <select
            value={industry}
            onChange={(e) => {
              setIndustry(e.target.value);
              setResults(null);
            }}
          >
            {[
              "Any industry",
              ...new Set(LAB_PROJECTS.map((p) => p.industry)),
            ].map((v) => (
              <option key={v}>{v}</option>
            ))}
          </select>
        </label>
        <label>
          What do you need?
          <select
            value={need}
            onChange={(e) => {
              setNeed(e.target.value);
              setResults(null);
            }}
          >
            {CATEGORIES.slice(1).map((v) => (
              <option key={v}>{v}</option>
            ))}
          </select>
        </label>
        <label>
          Budget / scope
          <select
            value={budget}
            onChange={(e) => {
              setBudget(e.target.value);
              setResults(null);
            }}
          >
            <option value="1">Lean MVP · under $15k</option>
            <option value="2">Full product · $15k+</option>
          </select>
        </label>
        <label>
          Primary goal
          <select
            value={goal}
            onChange={(e) => {
              setGoal(e.target.value);
              setResults(null);
            }}
          >
            {["Save time", "Grow revenue", "Improve experience"].map((v) => (
              <option key={v}>{v}</option>
            ))}
          </select>
        </label>
        <button className="lab-button">
          Find my match <ArrowUpRight size={17} />
        </button>
      </form>
      <small>
        Transparent rule-based matching. Budget guides scope, not a project
        quote.
      </small>
      {results && (
        <div className="finder-results" aria-live="polite">
          {results.map((r, i) => {
            const p = LAB_PROJECTS.find((p) => p.slug === r.slug)!;
            return (
              <Link href={`/work/${p.slug}`} key={p.slug}>
                <span>0{i + 1} / RECOMMENDED CONCEPT</span>
                <h3>
                  {p.name}
                  <ArrowUpRight size={20} />
                </h3>
                <p>{r.reason}.</p>
              </Link>
            );
          })}
        </div>
      )}
    </section>
  );
}
