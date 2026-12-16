"use client";
import { useState } from "react";
import { Chart } from "./Chart";
import {
  ArrowUpRight,
  Sparkles,
  Plus,
  Check,
  Play,
  ShoppingBag,
  Send,
  Download,
} from "lucide-react";
import type { LabProject } from "@/data/work";

function Chat() {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hi, I’m Neural. Let’s make room for your best work. What can I help you explore?",
    },
  ]);
  const [input, setInput] = useState("");
  function ask(value: string) {
    if (!value.trim()) return;
    const v = value.toLowerCase();
    const response =
      v.includes("sales") || v.includes("revenue")
        ? "Sample sales summary: $48,250 revenue across 128 orders. The strongest sample channel is organic search. Next step: compare conversion by channel in Nexus Analytics."
        : v.includes("workflow") || v.includes("autom")
          ? "Suggested workflow: capture a new lead → check their requirements → create a CRM opportunity → notify the owner. Explore AutomateX to simulate this sequence."
          : "Here’s a starting point: define one measurable goal, identify your current bottleneck, and test a focused improvement. This is a scripted demonstration, so I can help with sample sales summaries and workflow ideas rather than retrieve live business data.";
    setMessages((m) => [
      ...m,
      { role: "user", text: value },
      { role: "assistant", text: response },
    ]);
    setInput("");
  }
  return (
    <div className="demo-chat">
      <div className="demo-orb">
        <Sparkles size={30} />
      </div>
      <h3>
        A little intelligence.
        <br />A lot of possibility.
      </h3>
      <div className="chat-log" role="log" aria-live="polite">
        {messages.map((m, i) => (
          <p className={m.role} key={i}>
            {m.text}
          </p>
        ))}
      </div>
      <div className="demo-actions">
        {["Summarize sales", "Suggest a workflow"].map((t) => (
          <button key={t} onClick={() => ask(t)}>
            {t}
            <ArrowUpRight size={13} />
          </button>
        ))}
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          ask(input);
        }}
        className="chat-input"
      >
        <input
          aria-label="Message Neural AI"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask something brilliant…"
          maxLength={500}
          required
        />
        <button aria-label="Send message">
          <Send size={17} />
        </button>
      </form>
      <small>Scripted assistant · no AI service connected</small>
    </div>
  );
}
function Analytics() {
  const [period, setPeriod] = useState("This month");
  const alt = period === "Last month";
  function download() {
    const a = document.createElement("a");
    const url = URL.createObjectURL(
      new Blob(
        [
          `period,revenue,visitors,conversion\n${period},${alt ? 42100 : 48250},${alt ? 19800 : 24180},${alt ? 3.1 : 3.8}\n`,
        ],
        { type: "text/csv" },
      ),
    );
    a.href = url;
    a.download = "nexus-sample-report.csv";
    a.click();
    URL.revokeObjectURL(url);
  }
  return (
    <>
      <div className="demo-heading">
        <div>
          <small>YOUR BUSINESS, IN FOCUS</small>
          <h3>Overview</h3>
        </div>
        <select
          aria-label="Reporting period"
          value={period}
          onChange={(e) => setPeriod(e.target.value)}
        >
          <option>This month</option>
          <option>Last month</option>
        </select>
      </div>
      <div className="demo-stats">
        {[
          ["Total revenue", alt ? "$42,100" : "$48,250"],
          ["Visitors", alt ? "19,800" : "24,180"],
          ["Conversion", alt ? "3.1%" : "3.8%"],
        ].map(([k, v]) => (
          <div key={k}>
            <small>{k}</small>
            <strong>{v}</strong>
            <span>Sample {period.toLowerCase()}</span>
          </div>
        ))}
      </div>
      <div className="demo-panel">
        <div className="demo-heading">
          <b>Revenue overview</b>
          <button onClick={download}>
            <Download size={14} /> Export CSV
          </button>
        </div>
        <Chart alternate={alt} />
        <div className="chart-axis">
          <span>Week 01</span>
          <span>Week 02</span>
          <span>Week 03</span>
          <span>Week 04</span>
        </div>
      </div>
    </>
  );
}
const products = [
  { name: "Arc headphones", price: 189, shape: "headphones" },
  { name: "Forma speaker", price: 129, shape: "speaker" },
  { name: "Orbit watch", price: 249, shape: "watch" },
];
function Commerce() {
  const [cart, setCart] = useState([0, 0, 0]);
  const [done, setDone] = useState(false);
  const total = cart.reduce((s, n, i) => s + n * products[i].price, 0);
  return (
    <>
      <div className="demo-heading">
        <div>
          <small>NOVA / ESSENTIAL COLLECTION</small>
          <h3>Less, but better.</h3>
        </div>
        <ShoppingBag />
      </div>
      <div className="product-grid">
        {products.map((p, i) => (
          <div className="shop-product" key={p.name}>
            <div className={`product-object ${p.shape}`} aria-hidden="true">
              <i />
            </div>
            <b>{p.name}</b>
            <span>${p.price}</span>
            <button
              onClick={() => {
                setCart((c) => c.map((n, j) => (j === i ? n + 1 : n)));
                setDone(false);
              }}
            >
              <Plus size={14} /> Add to bag
            </button>
            {cart[i] > 0 && (
              <button
                aria-label={`Remove one ${p.name}`}
                onClick={() =>
                  setCart((c) => c.map((n, j) => (j === i ? n - 1 : n)))
                }
              >
                − Remove ({cart[i]})
              </button>
            )}
          </div>
        ))}
      </div>
      <div className="demo-heading">
        <span>
          {cart.reduce((a, b) => a + b, 0)} items ·{" "}
          <b>${total.toLocaleString()}</b>
        </span>
        <button
          disabled={!total}
          onClick={() => {
            setDone(true);
            setCart([0, 0, 0]);
          }}
        >
          Simulate checkout <ArrowUpRight size={14} />
        </button>
      </div>
      {done && (
        <p role="status">Demo order complete. No payment was collected.</p>
      )}
    </>
  );
}
function Growth() {
  const [term, setTerm] = useState("AI workflow automation");
  const [result, setResult] = useState("");
  const [saved, setSaved] = useState<string[]>([]);
  return (
    <>
      <small>SEARCH INTELLIGENCE</small>
      <h3>Your next opportunity.</h3>
      <form
        className="chat-input"
        onSubmit={(e) => {
          e.preventDefault();
          setResult(term.trim());
        }}
      >
        <input
          required
          aria-label="Keyword"
          value={term}
          maxLength={80}
          onChange={(e) => setTerm(e.target.value)}
        />
        <button>
          Analyze <Sparkles size={14} />
        </button>
      </form>
      {result && (
        <div className="demo-panel">
          <small>ILLUSTRATIVE ANALYSIS · NOT LIVE SEARCH DATA</small>
          <h4>{result}</h4>
          <div className="demo-stats">
            <div>
              <small>Sample volume</small>
              <strong>{result.length * 120}</strong>
            </div>
            <div>
              <small>Difficulty</small>
              <strong>{20 + (result.length % 45)}/100</strong>
            </div>
            <div>
              <small>Opportunity score</small>
              <strong>{80 - (result.length % 45)}/100</strong>
            </div>
          </div>
          <button
            disabled={saved.includes(result)}
            onClick={() => setSaved((s) => [...s, result])}
          >
            {saved.includes(result) ? "Added to plan" : "Add to campaign plan"}
          </button>
        </div>
      )}
      <h4>Campaign plan ({saved.length})</h4>
      {saved.length ? (
        saved.map((s) => (
          <p className="demo-row" key={s}>
            {s}
            <button onClick={() => setSaved((a) => a.filter((v) => v !== s))}>
              Remove
            </button>
          </p>
        ))
      ) : (
        <p>Analyze a keyword to start your sample campaign.</p>
      )}
    </>
  );
}
function CRM() {
  const [deals, setDeals] = useState([
    { name: "Orbit Studio", value: 8400, stage: 0 },
    { name: "Northstar Labs", value: 12500, stage: 1 },
    { name: "Forma Design", value: 6200, stage: 2 },
  ]);
  const [name, setName] = useState("");
  return (
    <>
      <div className="demo-heading">
        <div>
          <small>RELATIONSHIPS INTO MOMENTUM</small>
          <h3>Sales pipeline</h3>
        </div>
        <b>${deals.reduce((s, d) => s + d.value, 0).toLocaleString()}</b>
      </div>
      <form
        className="chat-input"
        onSubmit={(e) => {
          e.preventDefault();
          if (name.trim()) {
            setDeals((d) => [
              ...d,
              { name: name.trim(), value: 3000, stage: 0 },
            ]);
            setName("");
          }
        }}
      >
        <input
          aria-label="New deal name"
          required
          maxLength={60}
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Company name · sample deal $3,000"
        />
        <button>
          <Plus size={15} /> Add deal
        </button>
      </form>
      <div className="pipeline">
        {["Discovery", "Proposal", "Won"].map((s, i) => (
          <div key={s}>
            <small>
              {s} · {deals.filter((d) => d.stage === i).length}
            </small>
            {deals.map(
              (d, j) =>
                d.stage === i && (
                  <div className="deal" key={j}>
                    <b>{d.name}</b>
                    <p>${d.value.toLocaleString()}</p>
                    <select
                      aria-label={`Stage for ${d.name}`}
                      value={d.stage}
                      onChange={(e) =>
                        setDeals((a) =>
                          a.map((v, k) =>
                            k === j
                              ? { ...v, stage: Number(e.target.value) }
                              : v,
                          ),
                        )
                      }
                    >
                      {["Discovery", "Proposal", "Won"].map((v, k) => (
                        <option value={k} key={v}>
                          {v}
                        </option>
                      ))}
                    </select>
                  </div>
                ),
            )}
          </div>
        ))}
      </div>
    </>
  );
}
function Finance() {
  const [rows, setRows] = useState([
    { name: "Design software", amount: 89 },
    { name: "Cloud hosting", amount: 120 },
  ]);
  return (
    <>
      <small>YOUR MONEY, WITH CLARITY</small>
      <h3>Available balance</h3>
      <div className="finance-balance">
        $
        {(12500 - rows.reduce((s, r) => s + r.amount, 0)).toLocaleString(
          undefined,
          { minimumFractionDigits: 2 },
        )}
      </div>
      <form
        className="demo-form"
        onSubmit={(e) => {
          e.preventDefault();
          const f = new FormData(e.currentTarget);
          setRows((r) => [
            ...r,
            { name: String(f.get("name")), amount: Number(f.get("amount")) },
          ]);
          e.currentTarget.reset();
        }}
      >
        <input
          name="name"
          aria-label="Expense description"
          placeholder="Expense description"
          maxLength={80}
          required
        />
        <input
          name="amount"
          aria-label="Expense in dollars"
          placeholder="Amount ($)"
          type="number"
          min="0.01"
          max="100000"
          step="0.01"
          required
        />
        <button>
          Add expense <Plus size={14} />
        </button>
      </form>
      <div className="ledger">
        {rows.map((r, i) => (
          <div className="demo-row" key={i}>
            <span>{r.name}</span>
            <b>−${r.amount.toFixed(2)}</b>
            <button
              aria-label={`Delete ${r.name}`}
              onClick={() => setRows((a) => a.filter((_, j) => i !== j))}
            >
              Remove
            </button>
          </div>
        ))}
      </div>
    </>
  );
}
const lessons = [
  {
    title: "Start with the problem",
    body: "A useful product starts with a specific problem. Interview people about the last time they experienced it, what they tried, and where their workaround failed.",
  },
  {
    title: "Make the next step clear",
    body: "Give each screen one primary action. Use descriptive labels, visible feedback, and a recovery path when something goes wrong.",
  },
  {
    title: "Measure what matters",
    body: "Choose a metric connected to the user's goal, such as successful task completion. Test with representative users and improve the points where they get stuck.",
  },
];
function Learning() {
  const [active, setActive] = useState(0);
  const [complete, setComplete] = useState<number[]>([]);
  const [answer, setAnswer] = useState("");
  return (
    <>
      <small>LEARNX / PRODUCT THINKING</small>
      <h3>A little progress, every day.</h3>
      <progress
        value={complete.length}
        max={3}
        aria-label="Course completion"
      />
      <p>{complete.length} of 3 lessons completed</p>
      <div className="learning-layout">
        <div>
          {lessons.map((l, i) => (
            <button
              className={active === i ? "selected" : ""}
              onClick={() => {
                setActive(i);
                setAnswer("");
              }}
              key={l.title}
            >
              {complete.includes(i) ? <Check size={16} /> : <Play size={16} />}{" "}
              {l.title}
            </button>
          ))}
        </div>
        <div className="demo-panel">
          <small>LESSON 0{active + 1}</small>
          <h4>{lessons[active].title}</h4>
          <p>{lessons[active].body}</p>
          <button
            disabled={complete.includes(active)}
            onClick={() => setComplete((c) => [...c, active])}
          >
            {complete.includes(active) ? "Completed" : "Mark as complete"}
          </button>
        </div>
      </div>
      {complete.length === 3 && (
        <div className="demo-panel">
          <h4>Knowledge check</h4>
          <p>Which metric best reflects product usefulness?</p>
          {["Page decoration count", "Successful task completion"].map((a) => (
            <button key={a} onClick={() => setAnswer(a)}>
              {a}
            </button>
          ))}
          <p role="status">
            {answer &&
              (answer === "Successful task completion"
                ? "Correct! Focus on outcomes for your users."
                : "Try again: think about the user's goal.")}
          </p>
        </div>
      )}
    </>
  );
}
function Automation() {
  const [qualify, setQualify] = useState(true);
  const [running, setRunning] = useState(false);
  const [logs, setLogs] = useState<string[]>([]);
  return (
    <>
      <small>YOUR OPERATIONS, CONNECTED</small>
      <h3>New lead → next step.</h3>
      <label className="demo-row">
        <span>Qualify leads before routing</span>
        <input
          type="checkbox"
          checked={qualify}
          onChange={(e) => {
            setQualify(e.target.checked);
            setLogs([]);
          }}
        />
      </label>
      <div className="workflow">
        {[
          "Form received",
          ...(qualify ? ["Qualify lead"] : []),
          "Create CRM deal",
          "Notify team",
        ].map((s, i) => (
          <div key={s}>
            <span>0{i + 1}</span>
            <b>{s}</b>
            <Check size={16} />
          </div>
        ))}
      </div>
      <button
        disabled={running}
        onClick={() => {
          setRunning(true);
          setLogs([
            "Sample lead received: Orbit Studio",
            ...(qualify
              ? ["Qualification passed: business email and scope present"]
              : []),
            "Simulated CRM record created",
            "Simulated team notification queued",
            "Run completed. No external actions performed.",
          ]);
          setRunning(false);
        }}
      >
        <Play size={14} /> Run sample workflow
      </button>
      <div className="execution-log" role="log" aria-live="polite">
        {logs.length
          ? logs.map((l, i) => (
              <p key={l}>
                <span>0{i + 1}</span> {l}
              </p>
            ))
          : "Ready to run. Configure the workflow above."}
      </div>
    </>
  );
}
function Medical() {
  const [doctor, setDoctor] = useState("Dr. Maya Chen · General practice");
  const [slot, setSlot] = useState("");
  const [booked, setBooked] = useState<string[]>([]);
  return (
    <>
      <small>CARE STARTS WITH A CONVERSATION</small>
      <h3>Find your next appointment.</h3>
      <p>Fictional clinicians · illustrative next-day availability</p>
      <select
        aria-label="Choose specialist"
        value={doctor}
        onChange={(e) => {
          setDoctor(e.target.value);
          setSlot("");
        }}
      >
        {[
          "Dr. Maya Chen · General practice",
          "Dr. Arjun Rao · Dermatology",
          "Dr. Elena Park · Physiotherapy",
        ].map((d) => (
          <option key={d}>{d}</option>
        ))}
      </select>
      <div className="slot-grid">
        {["09:00", "10:30", "11:45", "14:00", "15:30", "16:15"].map((t) => (
          <button
            aria-pressed={slot === t}
            disabled={booked.includes(`${doctor} at ${t}`)}
            className={slot === t ? "selected" : ""}
            key={t}
            onClick={() => setSlot(t)}
          >
            {t}
          </button>
        ))}
      </div>
      <button
        disabled={!slot}
        onClick={() => {
          setBooked((b) => [...b, `${doctor} at ${slot}`]);
          setSlot("");
        }}
      >
        Reserve sample appointment <ArrowUpRight size={14} />
      </button>
      <div aria-live="polite">
        {booked.map((b) => (
          <p className="demo-row" key={b}>
            <span>Demo reservation: {b}</span>
            <button onClick={() => setBooked((a) => a.filter((v) => v !== b))}>
              Cancel
            </button>
          </p>
        ))}
      </div>
    </>
  );
}
function Estate() {
  const [max, setMax] = useState(900000);
  const [saved, setSaved] = useState<string[]>([]);
  const homes = [
    { name: "The Cedar House", place: "Austin · 3 beds", price: 425000 },
    { name: "Skyline Residence", place: "Seattle · 2 beds", price: 680000 },
    { name: "Garden Studio", place: "Portland · 1 bed", price: 295000 },
  ];
  return (
    <>
      <small>SPACES FOR YOUR NEXT CHAPTER</small>
      <h3>Somewhere that feels like home.</h3>
      <label>
        Maximum price: ${max.toLocaleString()}
        <input
          aria-label="Maximum property price"
          type="range"
          min="250000"
          max="900000"
          step="25000"
          value={max}
          onChange={(e) => setMax(Number(e.target.value))}
        />
      </label>
      <div className="property-grid">
        {homes
          .filter((h) => h.price <= max)
          .map((h, i) => (
            <div className="demo-panel" key={h.name}>
              <div className={`house-art house-${i}`} aria-hidden="true">
                <i />
                <i />
                <i />
              </div>
              <h4>{h.name}</h4>
              <p>{h.place}</p>
              <b>${h.price.toLocaleString()}</b>
              <button
                aria-pressed={saved.includes(h.name)}
                onClick={() =>
                  setSaved((a) =>
                    a.includes(h.name)
                      ? a.filter((n) => n !== h.name)
                      : [...a, h.name],
                  )
                }
              >
                {saved.includes(h.name) ? "Saved ✓" : "Save property"}
              </button>
            </div>
          ))}
      </div>
      {!homes.some((h) => h.price <= max) && (
        <p>
          No sample properties within this budget. Increase the maximum price.
        </p>
      )}
      <div aria-live="polite">
        <h4>Your comparison ({saved.length})</h4>
        {homes
          .filter((h) => saved.includes(h.name))
          .map((h) => (
            <p className="demo-row" key={h.name}>
              {h.name}
              <span>
                {h.place} · ${h.price.toLocaleString()}
              </span>
            </p>
          ))}
      </div>
    </>
  );
}
const demos: Record<string, React.ComponentType> = {
  "neural-ai": Chat,
  "nexus-analytics": Analytics,
  "nova-commerce": Commerce,
  "growth-ai": Growth,
  smartcrm: CRM,
  finova: Finance,
  learnx: Learning,
  automatex: Automation,
  mediconnect: Medical,
  "estate-ai": Estate,
};
export default function ProductDemo({ project }: { project: LabProject }) {
  const Demo = demos[project.slug];
  return (
    <div
      className={`product-demo demo-${project.slug}`}
      style={{ "--project-color": project.color } as React.CSSProperties}
    >
      <div className="demo-window">
        <span>
          <i />
          <i />
          <i />
        </span>
        <b>{project.name.toLowerCase().replaceAll(" ", "")} / workspace</b>
        <span className="demo-badge">DEMO</span>
      </div>
      <div className="demo-body">
        <Demo />
      </div>
      <div className="demo-foot">
        Interactive concept · Fictional data · Resets on reload
      </div>
    </div>
  );
}

