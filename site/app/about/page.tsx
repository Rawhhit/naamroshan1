import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description: "NaamRoshan is a new Indian company helping local businesses get named in AI answers. Why we started and how we work.",
  alternates: { canonical: "/about" },
};

export default function About() {
  return (
    <>
      <section className="night page-head">
        <div className="wrap">
          <p className="kicker">About</p>
          <h1>Naam roshan <span className="acc">karna</span>.</h1>
          <p className="lead">It&apos;s what a parent says about a child who did them proud: they made the family name shine. We do that for businesses, in the place customers now ask first.</p>
        </div>
      </section>
      <section className="band">
        <div className="narrow prose">
          <h2>Why we started</h2>
          <p>Good local businesses grew on word of mouth. Now a lot of that &ldquo;word of mouth&rdquo; happens inside an AI chat: &ldquo;who&apos;s a good interior designer near me?&rdquo; The tools that track this were built for big brands, priced in dollars, and stop at a dashboard. A busy studio owner doesn&apos;t need another dashboard. They need someone to do the work and tell them plainly what changed.</p>
          <h2>How we work</h2>
          <ul>
            <li><b>Show, don&apos;t tell.</b> Every report shows the real AI answers.</li>
            <li><b>Honest numbers.</b> Plain counts, never a made-up score or a guaranteed rank.</li>
            <li><b>You approve everything.</b> Nothing is posted or changed without your OK.</li>
            <li><b>Built for India.</b> Rupee prices, GST invoices, WhatsApp updates, English and Hinglish.</li>
          </ul>
          <h2>We&apos;re new</h2>
          <p>NaamRoshan started in 2026. We&apos;re working with our first businesses now, starting with interior designers. As results come in, we&apos;ll publish them here, including what didn&apos;t work.</p>
          <p style={{ marginTop: 24 }}><Link href="/free-audit" className="btn btn-primary">Check my business free</Link></p>
        </div>
      </section>
    </>
  );
}
