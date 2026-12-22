import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Next 16 only allows qualities listed here and defaults to [75]. The v3
    // portrait is an upscaled source, so the extra re-compression at 75 was
    // visibly softening his face; it asks for 90.
    qualities: [75, 90],
  },
  async headers() {
    // The Tapline demo (and any future /demo product): no framing, no sniffing,
    // a tight referrer policy, and a CSP that blocks plugins, framing and
    // foreign form posts. Scripts stay governed by Next's own bundling.
    const demo = [
      { key: "X-Frame-Options", value: "DENY" },
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "Permissions-Policy", value: "camera=(self), microphone=(), geolocation=()" },
      {
        key: "Content-Security-Policy",
        value: "frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'; img-src 'self' data: blob:; connect-src 'self'",
      },
    ];
    return [
      { source: "/demo/:path*", headers: demo },
      { source: "/api/tapline/:path*", headers: demo },
      // The report JSON stays out of search results (G3 v1 QA minor).
      { source: "/api/lead-source/:path*", headers: [...demo, { key: "X-Robots-Tag", value: "noindex, nofollow" }] },
    ];
  },
  async rewrites() {
    return [
      // The Front Door Check, the page linked from cold outreach to martial
      // arts schools. It is a standalone static page in public/ rather than an
      // app route on purpose: its audience is a school owner, not an agency,
      // so it carries its own typography and palette instead of the neon
      // system in home.css, and serving it outside the root layout keeps the
      // two from fighting over fonts and globals. The rewrite gives it a clean
      // /schools address for the links that go out in email.
      { source: "/schools", destination: "/schools.html" },
      // Datum Residential, a made-up Brisbane real estate site (funnel-studio\datum, G2 v2, 2026-12-22): a
      // standalone static page with its own type and palette, served the same way as /schools.
      { source: "/demo/datum", destination: "/demo/datum/index.html" },
    ];
  },
  async redirects() {
    return [
      // The v4 hiring page became the homepage on 2026-11-04.
      { source: "/v4", destination: "/", permanent: false },
      // The old AI twin home is retired: it repeated a client count JB can't stand behind.
      { source: "/v3", destination: "/", permanent: false },
      // /notify is retired (JB 2026-11-20): its copy said he was "fully loaded with client projects", the opposite of
      // what he tells clients now, and nothing linked to it. Old links land on the booking page.
      { source: "/notify", destination: "/book", permanent: true },
      // /work has no index page (only /work/<slug>), so a trimmed URL was a 404 (2026-12-22). It lands on the
      // homepage's work grid, the same place every work page's "All work" link goes.
      { source: "/work", destination: "/#work", permanent: false },
      // The Coach OS walkthrough booking page moved to the coachos
      // subdomain so the whole prospect journey (fit assessment ->
      // booking) lives under one brand. Old links in already-sent
      // emails and DMs keep working through this redirect; the query
      // string (?assessed=1) is carried over automatically.
      {
        source: "/coach-os-walkthrough",
        destination: "https://coachos.johnboydesign.com/book",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
