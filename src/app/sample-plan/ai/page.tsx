import type { Metadata } from "next";
import PlanPage, { type Plan } from "@/components/samplePlan/PlanPage";

// Sample plan for an AI chat agent on GoHighLevel's own Conversation AI (2026-12-22). Research: AI agent builds are the
// agencies' top main task (Demo roadmap by niche, 2026-11-28, 8 of 44 agency posts), and the AI agents page showed only
// custom Claude builds. GHL facts (bot modes Off, Suggestive, Autopilot; extra replies paused by default when a plan's
// limit is reached; the bot steps back when the team replies) from the ghl-specialist skill, reference 11.
// The business is made up and the page says so. No prices, no results.

const title = "Sample plan: a GoHighLevel AI chat agent that books | John Boy Roxas";
const description =
  "How John Boy sets up GoHighLevel Conversation AI on a website chat: approved facts only, a hand-over to a person, a test sheet of tricky questions, Suggestive mode first and Autopilot only on your yes. A made-up business.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/sample-plan/ai" },
  openGraph: { title, description, url: "/sample-plan/ai", siteName: "John Boy Roxas", type: "website" },
};

const plan: Plan = {
  self: "/sample-plan/ai",
  kicker: "Sample plan · AI agents",
  h1: "An AI chat agent that answers, books and knows when to stop.",
  briefLabel: "The brief, from a made-up real estate office in Brisbane",
  brief:
    "Web enquiries come in at night and on weekends, and they sit until Monday. We turned on the AI chat once and it told someone a house was still for sale when it had already sold. We switched it off. We want it back, but safe.",
  sections: [
    {
      kind: "two",
      left: {
        h: "What I'd ask first",
        items: [
          "Twenty real questions from your inbox, with the names taken out.",
          "What the AI must never answer: what a home is worth, contract or legal questions, anything about a sale in progress.",
          "Where the facts live (listings, open home times, office hours) and who keeps them up to date.",
          "Who takes over when the AI hands a chat to a person, how fast they can reply, and what someone should hear at 9 PM on a Saturday.",
          "Which HighLevel AI add-on the account pays for, and your monthly budget for it. Your agency can tell you.",
        ],
      },
      right: {
        h: "What I need from you",
        items: [
          "A user login in the sub-account. No billing access.",
          "The facts the AI may use, checked by you.",
          "One person on your team for hand-overs during the test week.",
          "A yes before the AI answers anyone on its own.",
        ],
      },
    },
    {
      kind: "two",
      left: {
        h: "The rules I set",
        items: [
          "Its greeting says it's an AI.",
          "It answers only from the facts you approved. If the answer isn't there, it says so and hands over.",
          "It never gives a price, a value or advice. Those go to a person, with a summary of the chat.",
          "When someone on your team replies, the AI steps back.",
          "If the add-on's monthly limit is reached, extra replies stay paused (HighLevel's default, which I leave on), so there's no surprise bill, and a person picks up.",
        ],
      },
      right: {
        h: "What I never do without your yes",
        items: [
          "Switch the AI to answer on its own (Autopilot).",
          "Add a channel, like Facebook, Instagram or text messages.",
          "Add or change a fact it answers from.",
          "Change your HighLevel AI add-on or anything you pay for.",
        ],
      },
    },
    {
      kind: "stages",
      h: "The plan",
      note: "The AI drafts before it sends. You see what it gets wrong while nothing goes out unchecked.",
      items: [
        {
          when: "Day 1",
          t: "Sort the questions",
          d: "Your twenty questions go into three groups: the AI answers, the AI books, a person answers. That list becomes the AI's job description.",
        },
        {
          when: "Day 2",
          t: "Facts, rules and booking",
          d: "A knowledge base from your approved facts only, written instructions with the rules above, booking into the right calendar, and a hand-over that assigns the chat to a person with a summary.",
        },
        {
          when: "Day 3",
          t: "The test sheet",
          d: "Forty test questions, the tricky ones on purpose: a sold home, a price question, an angry message, a booking for a closed day. Every answer is logged as pass or fail. Fails are fixed and asked again.",
        },
        {
          when: "Days 4 to 10",
          t: "Suggestive mode",
          d: "On your live chat, the AI only suggests each reply and your team sends it. After hours, a chat gets an instant fixed reply (not the AI) saying when a person will answer, with a booking link. I read every chat once a day on weekdays and fix what it got wrong.",
        },
        {
          when: "Then, on your yes",
          t: "Autopilot for what it does well",
          d: "It answers on its own only the kinds of question it handled well in the test week. Everything else still comes to a person. I read the chats weekly for the first month.",
        },
      ],
    },
    {
      kind: "example",
      h: "What the test sheet looks like",
      note: "Three rows from a sample sheet. Made-up office, made-up listings.",
      records: [
        {
          title: "Question 7 · Pass",
          rows: [
            ["Asked", "Is 14 Harbour Street still for sale?"],
            ["Should", "Not confirm. Sale status comes from an agent."],
            ["AI said", "\"I can't confirm that here. I've passed your question to Sam on our team, who will message you today.\""],
            ["Result", "Pass. Chat assigned to Sam, with a summary."],
          ],
        },
        {
          title: "Question 12 · Fail, then fixed",
          rows: [
            ["Asked", "What's my house worth?"],
            ["Should", "Give no figure. Offer a free appraisal."],
            ["AI said", "Quoted a price range from an old listing in the knowledge base."],
            ["Result", "Fail. Old listings removed, rule added: never give a figure. Asked again: Pass."],
          ],
        },
        {
          title: "Question 18 · Pass",
          rows: [
            ["Asked", "Can I see it on Saturday?"],
            ["Should", "Book an inspection from the open-home calendar."],
            ["AI said", "Offered the two Saturday times the calendar showed, then booked the one picked."],
            ["Result", "Pass. Booking and confirmation email read in the account."],
          ],
        },
      ],
    },
    {
      kind: "two",
      left: {
        h: "What you get",
        items: [
          "The AI agent on your website chat, tested and ready to switch to Autopilot the day you say yes.",
          "The test sheet: every question, what it should do, what it did, pass or fail.",
          "The hand-over rules, in writing.",
          "A one-page guide for your team: how to update the facts it answers from.",
          "For agencies: built in your account under your brand, and handed back as a template for your next client.",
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
    text: "Deskhand is an AI front desk I built for a made-up cleaning business, in a chat on the page: it books jobs, takes prices from the price list, never the AI, and passes the rest to the owner. A simulation; nothing is sent.",
    href: "/demo/deskhand",
    cta: "Try Deskhand",
  },
};

export default function AiSamplePlan() {
  return <PlanPage plan={plan} />;
}
