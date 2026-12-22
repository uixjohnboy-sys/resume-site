import type { Metadata } from "next";
import PlanPage, { type Plan } from "@/components/samplePlan/PlanPage";

// Sample plan for a fix job (2026-12-22): workflows that double-send or skip. The business is made up and the page
// says so. "What I check first" lists real GoHighLevel traps from JB's tested build notes (ghl-specialist skill).

const title = "Sample plan: fix a GoHighLevel workflow that sends twice | John Boy Roxas";
const description =
  "How John Boy fixes GoHighLevel workflows that double-send or skip people: read-only first, proof for each problem, fixes in draft, a tested switch-over and a written list of every change. A made-up business.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/sample-plan/fix" },
  openGraph: { title, description, url: "/sample-plan/fix", siteName: "John Boy Roxas", type: "website" },
};

const plan: Plan = {
  self: "/sample-plan/fix",
  kicker: "Sample plan · fixes and audits",
  h1: "A workflow that sends twice, or not at all.",
  briefLabel: "The brief, from a made-up cleaning company in Denver",
  brief:
    "Since our last VA left, some customers get the same reminder three times and some get none. Nobody here knows which workflow does what, and we're scared to touch anything.",
  sections: [
    {
      kind: "two",
      left: {
        h: "What I'd ask first",
        items: [
          "Three customers who got the wrong messages, and what they should have got.",
          "When it started, and what changed around then: a new form, a new calendar, a snapshot, a new person.",
          "Which messages must never stop while I work, like booking confirmations.",
        ],
      },
      right: {
        h: "What I need from you",
        items: [
          "A user login in the sub-account. No billing access.",
          "A yes or no on each fix, in writing.",
          "A quiet hour you pick for the switch-over.",
        ],
      },
    },
    {
      kind: "two",
      left: {
        h: "What I check first",
        items: [
          "Two automations reacting to the same booking or form, so the customer hears everything twice.",
          "A reminder told to wait for the wrong kind of event, so all the reminders go at once.",
          "A customer who comes back while still part-way through is skipped, even with re-entry switched on.",
          "A blank filter on what starts an automation, which quietly lets no one through.",
          "Two people merged into one record because they share an email or a phone number.",
        ],
      },
      right: {
        h: "What I never do without your yes",
        items: [
          "Turn a workflow on or off.",
          "Send anything to a real customer.",
          "Delete contacts, workflows or anything else.",
          "Change a setting that affects the whole sub-account, or anything in billing and the wallet.",
        ],
      },
    },
    {
      kind: "stages",
      h: "The plan",
      items: [
        {
          when: "Day 1",
          t: "Read-only first",
          d: "I change nothing. I list every workflow with what starts it, its filters, its waits and its re-entry setting, and read the execution log for the three customers you named. If something is sending wrong right now, I tell you which workflow to pause first, and pause it on your yes.",
        },
        {
          when: "Day 1 to 2",
          t: "Findings note",
          d: "Each problem, where it is, the log line that proves it, the fix I'd make and what could go wrong. You answer yes or no for each fix.",
        },
        {
          when: "Day 2 to 3",
          t: "Fix and test",
          d: "Fixes go into a copy, in draft. I test with contacts on addresses we control and read each result in the execution log and the received message.",
        },
        {
          when: "Day 3",
          t: "Switch over",
          d: "At the quiet hour you picked, the old workflow stops taking new customers and the fixed one starts. Customers part-way through finish in the old one, or start the new one where that's safe, as we agreed.",
        },
        {
          when: "A week later",
          t: "Check again",
          d: "I read the logs for the next week's bookings and send you a short note: clean, or what I found.",
        },
      ],
    },
    {
      kind: "example",
      h: "What a finding looks like",
      note: "One entry from a sample findings note. Made-up business, made-up customer.",
      records: [
        {
          title: "Finding 1 · Reminder sent twice",
          rows: [
            ["Problem", "Customers get the day-before reminder twice."],
            ["Where", "Two workflows start on a new booking: \"Booking reminders\" and \"Booking reminders (copy)\"."],
            ["Proof", "Execution log for the made-up customer Jamie R.: both workflows sent \"See you tomorrow\" the same morning."],
            ["Fix", "Keep one reminder workflow; the copy stops taking new bookings."],
            ["Risk", "A booking type that only starts the copy would lose its reminder. I check both start rules match before the switch."],
          ],
        },
      ],
    },
    {
      kind: "two",
      left: {
        h: "What you get",
        items: [
          "The findings note, with proof for each problem.",
          "A written list of every change, before and after.",
          "A one-page map: which workflow does what, and what starts it.",
          "The test log.",
        ],
      },
      right: {
        h: "How we stay in touch",
        items: [
          "One written update at the end of each of my working days.",
          "Part-time, on Australian hours or US mornings.",
          "Questions batched into one message, not a stream of pings.",
        ],
      },
    },
  ],
  aside: {
    text: "The follow-up teardown is this kind of job, written up: a workflow I set up broken on purpose in a made-up clinic, then audited, fixed and tested.",
    href: "/demo/followup-teardown",
    cta: "Read the teardown",
  },
};

export default function FixSamplePlan() {
  return <PlanPage plan={plan} />;
}
