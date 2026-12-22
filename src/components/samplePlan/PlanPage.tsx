import MailLink from "@/components/MailLink";
import Link from "next/link";
import { anton, host, plex } from "@/app/fonts";
import "@/app/v4/v4.css";
import "@/app/sample-plan/sample-plan.css";

// Shared shell for the extra sample plans (2026-12-22): how John Boy would run a job, step by step, for a made-up
// business. Same look as /sample-plan. No prices, no results, no client names; every page says the business is made up.

export type PlanList = { h: string; items: string[] };
export type PlanSection =
  | { kind: "two"; left: PlanList; right: PlanList }
  | { kind: "stages"; h: string; note?: string; items: { when: string; t: string; d: string }[] }
  | { kind: "example"; h: string; note: string; records: { title: string; rows: [string, string][] }[] };

export type Plan = {
  kicker: string;
  h1: string;
  briefLabel: string;
  brief: string;
  sections: PlanSection[];
  aside?: { text: string; href: string; cta: string };
  self: string;
};

const EMAIL = "uix.johnboy@gmail.com";
const nl = "\n\n";
export const BRIEF_MAIL =
  `mailto:${EMAIL}?subject=` +
  encodeURIComponent("My brief") +
  "&body=" +
  encodeURIComponent(`Hi John Boy,${nl}My business:${nl}The job I want off my plate:${nl}How we handle it today:${nl}`);

export const PLANS = [
  { href: "/sample-plan", t: "A full system for a trades business", d: "Workflows, two AI agents and what connects, for a made-up electrician." },
  { href: "/sample-plan/agency", t: "A new client sub-account for an agency", d: "Built from your snapshot, inside your account, in five working days." },
  { href: "/sample-plan/fix", t: "A workflow that sends twice, or not at all", d: "Read-only first, proof for each problem, then the fixes on your yes." },
  { href: "/sample-plan/ai", t: "An AI chat agent that answers and books", d: "GoHighLevel Conversation AI with approved facts, a hand-over and a test sheet." },
];

export function MorePlans({ self }: { self: string }) {
  return (
    <section aria-label="More sample plans">
      <h2>More sample plans</h2>
      <div className="sp-agents">
        {PLANS.filter((p) => p.href !== self).map((p) => (
          <article key={p.href}>
            <h3>
              <Link href={p.href}>{p.t}</Link>
            </h3>
            <p>{p.d}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function List({ list }: { list: PlanList }) {
  return (
    <div>
      <h2>{list.h}</h2>
      <ul>
        {list.items.map((w) => (
          <li key={w}>{w}</li>
        ))}
      </ul>
    </div>
  );
}

export default function PlanPage({ plan }: { plan: Plan }) {
  return (
    <div id="v4-root" className={`v4 ${anton.variable} ${host.variable} ${plex.variable}`}>
      <p className="v4-bar">Sample only. The business below is made up. This is not client work.</p>
      <header className="v4-nav">
        <div className="v4-nav-in">
          <Link className="v4-mark" href="/">
            <b>John Boy Roxas</b>
            <span>Systems and automation</span>
          </Link>
          <MailLink className="v4-btn v4-btn-dark v4-nav-cta" href={BRIEF_MAIL} title="Send me your brief">
            Send me your brief
          </MailLink>
        </div>
      </header>

      <main className="sp">
        <div className="sp-in">
          <p className="v4-kicker">{plan.kicker}</p>
          <h1>{plan.h1}</h1>

          <section className="sp-brief" aria-label="The brief">
            <p className="v4-kicker">{plan.briefLabel}</p>
            <blockquote>{plan.brief}</blockquote>
          </section>

          {plan.sections.map((s, i) =>
            s.kind === "example" ? (
              <section key={i} aria-label={s.h}>
                <h2>{s.h}</h2>
                <p className="sp-note">{s.note}</p>
                <div className="sp-records">
                  {s.records.map((r) => (
                    <article key={r.title}>
                      <h3>{r.title}</h3>
                      <dl>
                        {r.rows.map(([k, v]) => (
                          <div key={k}>
                            <dt>{k}</dt>
                            <dd>{v}</dd>
                          </div>
                        ))}
                      </dl>
                    </article>
                  ))}
                </div>
              </section>
            ) : s.kind === "two" ? (
              <section key={i} className="sp-two">
                <List list={s.left} />
                <List list={s.right} />
              </section>
            ) : (
              <section key={i}>
                <h2>{s.h}</h2>
                {s.note && <p className="sp-note">{s.note}</p>}
                <ol className="sp-stages">
                  {s.items.map((st, n) => (
                    <li key={st.t}>
                      <span>{String(n + 1).padStart(2, "0")}</span>
                      <h3>
                        <small className="sp-when">{st.when}</small>
                        {st.t}
                      </h3>
                      <p>{st.d}</p>
                    </li>
                  ))}
                </ol>
              </section>
            ),
          )}

          {plan.aside && (
            <section className="sp-brief" aria-label="A worked example">
              <p className="v4-kicker">A worked example</p>
              <p className="sp-aside">
                {plan.aside.text} <Link href={plan.aside.href}>{plan.aside.cta}</Link>
              </p>
            </section>
          )}

          <MorePlans self={plan.self} />

          <section className="sp-end">
            <h2>Then you decide.</h2>
            <p className="v4-lede">A real plan ends with a fixed quote. The plan is free. You pay only if you want it built.</p>
            <div className="v4-ctas">
              <MailLink className="v4-btn v4-btn-dark" href={BRIEF_MAIL} title="Send me your brief">
                Send me your brief
              </MailLink>
              <Link className="v4-btn v4-btn-line" href="/book">
                Book a 15-min call
              </Link>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
