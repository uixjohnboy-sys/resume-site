// What John Boy says in the intro video, word for word, for visitors on mute or using a screen reader.
// Source: the burned-in captions (PortfolioProjects\intro-video\edit\studio\src\words.ts, with the edit's cuts applied),
// added 2026-12-22 after the hire-check (open since 2026-11-24). If the video is re-cut, rebuild this text from that file.
const PARAGRAPHS = [
  "So the worst way to find out a workflow is broken? Your client tells you. Then you're the one who's saying sorry.",
  "Hi, I'm John Boy Roxas. Five years in CRM and automation. In GoHighLevel since 2023. I'm a HighLevel Certified Admin, plus four more HighLevel certifications.",
  "I build what your CRM can't. And every new lead gets a reply, and a booking link. No booking? The follow-up keeps going. An AI agent that answers from your prices and rules, and passes the rest to you. How about the funnels and landing pages, wired to your follow-up from the first click?",
  "Integrations. If an update fails, it waits in the log instead of going missing. Audits. I find what's broken, fix it, and give you a written list of every change. Snapshots. A sub-account set up once, so each new client starts ready to run. And when GoHighLevel can't do the job, I build the app you need and connect it back, like my Coach OS.",
  "I work for clients in the US and Australia. Part-time, on Australian hours or US mornings. White-label, inside your tools. I sign an NDA first.",
  "Scroll up, open a card, and try the demo yourself. Then book a 15-minute call.",
];

export default function IntroTranscript() {
  return (
    <details className="ip-transcript">
      <summary>Read the transcript</summary>
      <div className="ip-transcript-body">
        {PARAGRAPHS.map((p) => (
          <p key={p.slice(0, 24)}>{p}</p>
        ))}
      </div>
    </details>
  );
}
