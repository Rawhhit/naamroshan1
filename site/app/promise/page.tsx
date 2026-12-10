import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Our 90-day promise",
  description: "What NaamRoshan promises, what we never promise, and exactly how we measure movement in AI answers.",
  alternates: { canonical: "/promise" },
};

export default function Promise() {
  return (
    <>
      <section className="night page-head">
        <div className="wrap">
          <p className="kicker">Our promise</p>
          <h1>We promise the work, and we <span className="acc">show</span> it.</h1>
          <p className="lead">Nobody controls what AI says. Anyone who guarantees &ldquo;#1 on ChatGPT&rdquo; is guessing or selling links. Here is what we can honestly promise.</p>
        </div>
      </section>
      <section className="band">
        <div className="narrow prose">
          <div className="promise">
            <div className="card yes"><h3>We promise</h3><ul className="muted"><li>Every fix we agree on, done and shown to you</li><li>The same questions measured every month</li><li>Plain reports with the real AI answers</li><li>No change goes live without your OK</li></ul></div>
            <div className="card no"><h3>We never promise</h3><ul className="muted"><li>A fixed rank or position</li><li>A number of new customers</li><li>Results from fake reviews or paid links</li></ul></div>
          </div>
          <h2>The 90-day promise</h2>
          <p>On the Done for you plan: if you&apos;re not named in more of your agreed questions after 90 days than in your first check, your fourth month is free, and we keep working.</p>
          <h2>How we measure</h2>
          <ol>
            <li><b>We agree 15 questions with you</b> at the start: the ones your customers really ask, in English and Hinglish. We don&apos;t swap them later to look good.</li>
            <li><b>We ask each question several times</b> on ChatGPT, Gemini, Perplexity and Google&apos;s AI, because the same question can get different answers on different days.</li>
            <li><b>We count plainly:</b> &ldquo;named in 4 of 15 questions on ChatGPT&rdquo;. No invented score out of 100.</li>
            <li><b>Movement</b> means named in more questions than at the start, on the same engines, measured the same way.</li>
          </ol>
          <h2>What could make results slower</h2>
          <ul>
            <li>A new business with very few reviews or photos</li>
            <li>Changes waiting for your approval for long</li>
            <li>An AI engine changing how it answers (we tell you when we see it)</li>
          </ul>
          <p className="small muted" style={{ marginTop: 32 }}><span className="tag">Draft</span> Final terms will be part of your agreement.</p>
          <p style={{ marginTop: 24 }}><Link href="/free-audit" className="btn btn-primary">Start with a free check</Link></p>
        </div>
      </section>
    </>
  );
}
