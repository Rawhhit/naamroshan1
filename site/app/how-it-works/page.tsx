import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "How it works",
  description: "From a free AI check to monthly proof: how NaamRoshan gets local businesses named in ChatGPT, Gemini, Perplexity and Google's AI answers.",
  alternates: { canonical: "/how-it-works" },
};

const steps = [
  { t: "Free AI check", d: "You tell us your business, city and WhatsApp number. We write 15 questions the way your customers ask them, in English and Hinglish. None of them names you, so if AI names you, AI chose you. We ask each one on ChatGPT, Gemini, Perplexity and Google's AI, more than once.", you: "Fill a 2-minute form.", when: "Report in 2 working days" },
  { t: "A plan in plain words", d: "We look at why others get named: their Google Business Profile, reviews, photos, listings, website and what other sites say about them. Then we rank the few changes that matter most for you, with the reason for each.", you: "Read it, ask anything on WhatsApp.", when: "Week 1" },
  { t: "We fix, you approve", d: "We do the work: complete and correct your Google Business Profile, fix your details everywhere they appear, set up review requests, write the pages and posts AI can quote. Every change comes to you first.", you: "Say yes or ask for changes.", when: "Weeks 1 to 12" },
  { t: "Proof every month", d: "The same 15 questions, asked again on the same engines. You see what moved and what didn't, side by side with last month. If nothing moves in 90 days, the next month is free.", you: "Read one WhatsApp message.", when: "Every month" },
];

export default function HowItWorks() {
  return (
    <>
      <section className="night page-head">
        <div className="wrap">
          <p className="kicker">How it works</p>
          <h1>Four steps. You always know <span className="acc">where</span> you are.</h1>
          <p className="lead">No dashboards to learn. We do the work and send you short, clear updates on WhatsApp.</p>
        </div>
      </section>
      <section className="band">
        <div className="narrow">
          <ol className="steps">
            {steps.map((s, i) => (
              <li key={s.t} className={i === 0 ? "here" : ""}>
                <div>
                  <h3>{s.t}</h3>
                  <p className="muted">{s.d}</p>
                  <p className="small" style={{ marginTop: 10 }}><b>Your part:</b> {s.you} <span className="tag" style={{ marginLeft: 6 }}>{s.when}</span></p>
                </div>
              </li>
            ))}
          </ol>
          <div className="card" style={{ marginTop: 32 }}>
            <h3>What AI answers look at</h3>
            <p className="muted">From what we&apos;ve seen, local recommendations lean on a business&apos;s Google Business Profile and Maps details, review count and words used in reviews, consistent name, address and phone across listings, and pages or articles that describe the business clearly. We work on those, not on tricks.</p>
          </div>
          <div className="row" style={{ marginTop: 32 }}>
            <Link href="/free-audit" className="btn btn-primary">Start with a free check</Link>
            <Link href="/pricing" className="btn btn-line">See pricing</Link>
          </div>
        </div>
      </section>
    </>
  );
}
