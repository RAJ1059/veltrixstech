"use client";
import { Sparkles, Command, Layers, Activity } from "lucide-react";
import type { LabProject } from "@/data/work";
import { Chart } from "./Chart";
export function ProjectPreview({ project: p }: { project: LabProject }) {
  return (
    <div
      className={`lab-preview preview-${p.slug}`}
      style={{ "--project-color": p.color } as React.CSSProperties}
      aria-hidden="true"
    >
      <div className="preview-top">
        <span>
          <i />
          <i />
          <i />
        </span>
        <span>{p.name.toLowerCase().replaceAll(" ", "")}.app</span>
        <span>↗</span>
      </div>
      {p.slug === "neural-ai" ? (
        <div className="preview-chat">
          <div className="preview-side">
            <Command />
            <span>Workspace</span>
            <span>Conversations</span>
            <span>Knowledge</span>
            <span className="preview-side-bottom">Your second brain.</span>
          </div>
          <div>
            <div className="demo-orb">
              <Sparkles />
            </div>
            <h3>
              Good thinking
              <br />
              starts here.
            </h3>
            <p>Your ideas. Amplified.</p>
            <div className="preview-prompt">
              How can I help you today? <span>↑</span>
            </div>
          </div>
        </div>
      ) : p.slug === "nova-commerce" ? (
        <div className="preview-commerce">
          <div>
            <small>NOVA / OBJECTS FOR LIVING</small>
            <h3>
              Sound.
              <br />
              Without
              <br />
              <em>limits.</em>
            </h3>
            <span>Discover the collection ↗</span>
          </div>
          <div className="product-object headphones">
            <i />
          </div>
        </div>
      ) : p.slug === "automatex" ? (
        <div className="preview-flow">
          <small>WORKFLOW / LEAD INTAKE</small>
          {["New lead received", "AI qualification", "Sync to CRM"].map(
            (v, i) => (
              <div key={v}>
                <span>0{i + 1}</span>
                {v}
                <i />
              </div>
            ),
          )}
        </div>
      ) : p.slug === "estate-ai" ? (
        <div className="preview-estate">
          <small>ESTATE / CURATED SPACES</small>
          <h3>
            A place to
            <br />
            call your own.
          </h3>
          <div className="house-art">
            <i />
            <i />
            <i />
          </div>
        </div>
      ) : p.slug === "learnx" ? (
        <div className="preview-course">
          <small>YOUR NEXT CHAPTER</small>
          <h3>
            Stay curious.
            <br />
            Keep growing.
          </h3>
          <div className="course-tiles">
            <span>
              01
              <br />
              Design thinking
            </span>
            <span>
              02
              <br />
              Build with AI
            </span>
          </div>
          <p>Learning that moves with you. →</p>
        </div>
      ) : p.slug === "mediconnect" ? (
        <div className="preview-care">
          <span className="care-cross">+</span>
          <small>CARE, WITHOUT THE COMPLEXITY</small>
          <h3>
            A healthier
            <br />
            connection.
          </h3>
          <div>
            <span>MC</span> Dr. Maya Chen <b>09:00 AM</b>
          </div>
        </div>
      ) : p.slug === "smartcrm" ? (
        <div className="preview-crm">
          <small>WORKSPACE / YOUR PIPELINE</small>
          <h3>
            Good relationships.
            <br />
            Great possibilities.
          </h3>
          <div className="pipeline">
            {["Discovery", "Proposal", "Won"].map((s, i) => (
              <div key={s}>
                <small>{s}</small>
                <div className="deal">
                  {["Orbit Studio", "Northstar", "Forma"][i]}
                  <p>${[8400, 12500, 6200][i].toLocaleString()}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="preview-dashboard">
          <div className="preview-side">
            <Layers />
            <span>Overview</span>
            <span>Analytics</span>
            <span>Reports</span>
          </div>
          <div>
            <small>
              {p.slug === "finova"
                ? "TOTAL BALANCE"
                : p.slug === "growth-ai"
                  ? "ORGANIC PERFORMANCE"
                  : "REVENUE OVERVIEW"}
            </small>
            <div className="preview-metric">
              {p.slug === "finova"
                ? "$12,291"
                : p.slug === "growth-ai"
                  ? "32,840"
                  : "$48,250"}
              <span>↗ Sample data</span>
            </div>
            <Chart />
            <div className="preview-mini">
              <span>
                Overview
                <br />
                <b>Everything in focus.</b>
              </span>
              <Activity />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
