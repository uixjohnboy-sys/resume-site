import type { Metadata } from "next";
import PlanPage, { type Plan } from "@/components/samplePlan/PlanPage";

// Sample plan for an agency buyer (2026-12-22): a white-label sub-account build from the agency's snapshot.
// The agency is made up and the page says so. The five working days come from JB ("oo kaya ang 5 working days", in the content-pricing talk).

const title = "Sample plan: a new client sub-account for an agency | John Boy Roxas";
const description =
  "How John Boy builds a new client sub-account from an agency's GoHighLevel snapshot, white-label, day by day: what he asks first, how he tests and what he never does without a yes. A made-up agency.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/sample-plan/agency" },
  openGraph: { title, description, url: "/sample-plan/agency", siteName: "John Boy Roxas", type: "website" },
};

const never = {
  h: "What I never do without your yes",
  items: [
    "Turn a workflow on, publish a page or point a website domain at it.",
    "Send anything to a real contact.",
    "Delete contacts, workflows or anything else.",
    "Change a setting that affects the whole sub-account, or anything in billing and the wallet.",
  ],
};

const plan: Plan = {
  self: "/sample-plan/agency",
  kicker: "Sample plan · for agencies",
  h1: "A new client sub-account, built from your snapshot.",
  briefLabel: "The brief, from a made-up agency in Melbourne",
  brief:
    "We're a four-person agency. We sell a GoHighLevel setup to physio clinics. Every new clinic takes us about two weeks, and something always gets missed: a calendar still sending to our test inbox, a reminder that never fires. We want someone who sets up each new sub-account from our snapshot, inside our account, and hands it back ready.",
  sections: [
    {
      kind: "two",
      left: {
        h: "What I'd ask first",
        items: [
          "Which snapshot, and which version of it, is the one to load?",
          "What changes for each clinic: names, hours, staff, services, links? Is there an intake form I fill it from?",
          "Whose sending domain and phone number does each clinic use, and who registers the clinic's sender name for text messages?",
          "Your naming rules for workflows, tags and folders, so my work looks like your team's.",
          "Who on your side signs off before a clinic goes live?",
        ],
      },
      right: {
        h: "What I need from you",
        items: [
          "You create the clinic's sub-account from your snapshot, then add me as a user in it. No agency admin, no billing.",
          "DNS access for the sending domain, or someone who can add the records I send.",
          "The clinic's filled intake, or a short call with the person who has the answers.",
          "A test inbox you can see, so you read the same emails I test with.",
          "One person who answers my questions within a working day.",
        ],
      },
    },
    {
      kind: "stages",
      h: "The plan, day by day",
      note: "Five of my working days per clinic. How many clinics run at the same time, we agree before we start.",
      items: [
        {
          when: "Day 1",
          t: "Load and read",
          d: "I read what came across from your snapshot. You get a gap list: everything a snapshot never carries, like the sending domain, the phone number, connected calendars, integrations and custom values left blank.",
        },
        {
          when: "Day 2",
          t: "Fill and reconnect",
          d: "Custom values from the clinic's intake, staff calendars and opening hours, forms and the booking widget. The sending domain, once you or the clinic add the DNS records I send. Every workflow stays in draft.",
        },
        {
          when: "Day 3",
          t: "Check every workflow",
          d: "One by one: the trigger, the filters, the waits, re-entry and the stop rules. Anything that would send to the wrong person or at the wrong time is fixed and written down.",
        },
        {
          when: "Day 4",
          t: "Test round",
          d: "Test contacts on addresses we control, through every form, every booking, every reminder and every stop rule. I read each result in the execution log and the real inbox, not the preview.",
        },
        {
          when: "Day 5",
          t: "Handover",
          d: "You get the change list, the test log and a short screen recording. You switch the workflows on, or I do it on your word. Texts stay off until the clinic's registration is approved.",
        },
      ],
    },
    {
      kind: "example",
      h: "What the test log looks like",
      note: "Three rows from a sample log. Made-up clinic, made-up test contacts.",
      records: [
        { title: "Row 1 · Pass", rows: [["Test", "Online booking, new patient"], ["Contact", "Test contact A, our shared test inbox"], ["Read in", "The inbox: one confirmation, from the clinic's own address"], ["Result", "Pass"]] },
        { title: "Row 2 · Pass", rows: [["Test", "The same booking, cancelled"], ["Contact", "Test contact A"], ["Read in", "Execution log: the reminder workflow ended at the cancel"], ["Result", "Pass"]] },
        { title: "Row 3 · Fail, then fixed", rows: [["Test", "Contact form, existing patient"], ["Contact", "Test contact B"], ["Read in", "Inbox: the new-patient welcome email sent again"], ["Result", "Fail. Filter added so only new contacts get it; retested: Pass"]] },
      ],
    },
    {
      kind: "two",
      left: never,
      right: {
        h: "What you get at the end",
        items: [
          "The sub-account, ready to switch on.",
          "A written list of every change I made.",
          "A dated test log: what was tested, where the result was read, pass or fail.",
          "A setup checklist for your snapshot, so the next clinic goes faster, whoever builds it.",
        ],
      },
    },
    {
      kind: "two",
      left: {
        h: "How we stay in touch",
        items: [
          "One written update at the end of each of my working days.",
          "Part-time, on Australian hours or US mornings.",
          "Questions batched into one message, not a stream of pings.",
        ],
      },
      right: {
        h: "White-label",
        items: [
          "I work inside your account and your tools, under your agency's name.",
          "Your clients hear from you, not me.",
          "I sign an NDA first if you want one.",
        ],
      },
    },
  ],
};

export default function AgencySamplePlan() {
  return <PlanPage plan={plan} />;
}
