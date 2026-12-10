import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Free AI check, done-for-you AI visibility service and a tracking-only plan, priced in rupees.",
  alternates: { canonical: "/pricing" },
};

export default function Pricing() {
  return (
    <>
      <section className="night page-head">
        <div className="wrap">
          <p className="kicker">Pricing</p>
          <h1>Start free. Pay when we do the <span className="acc">work</span>.</h1>
          <p className="lead">Prices in rupees, plus 18% GST. Monthly, cancel anytime after the first 3 months.</p>
          <p style={{ marginTop: 12 }}><span className="tag">Draft prices</span> <span className="small muted">Final prices will be confirmed before launch.</span></p>
        </div>
      </section>
      <section className="band">
        <div className="wrap">
          <div className="plans">
            <div className="card plan">
              <h3>Free AI check</h3>
              <p className="price">₹0</p>
              <p className="muted">See where you stand today.</p>
              <ul>
                <li>15 customer questions, English and Hinglish</li>
                <li>4 AI engines</li>
                <li>Who AI names instead of you</li>
                <li>Your first 3 fixes</li>
                <li>Report on WhatsApp</li>
              </ul>
              <Link href="/free-audit" className="btn btn-line">Get my free check</Link>
            </div>
            <div className="card plan main">
              <span className="badge">Most owners choose this</span>
              <h3>Done for you</h3>
              <p className="price">₹15,000 <small>/ month + GST</small></p>
              <p className="muted">We do the work. You approve it.</p>
              <ul>
                <li>Everything in the free check, every month</li>
                <li>Google Business Profile set up and kept complete</li>
                <li>Your details fixed across listings and directories</li>
                <li>Review requests and reply drafts</li>
                <li>Pages and posts written for AI answers</li>
                <li>Weekly WhatsApp update, monthly proof report</li>
                <li>90-day promise: no movement, next month free</li>
              </ul>
              <Link href="/free-audit" className="btn btn-primary">Start with a free check</Link>
            </div>
            <div className="card plan">
              <h3>Track only</h3>
              <p className="price">₹1,999 <small>/ month + GST</small></p>
              <p className="muted">For owners who&apos;ll do the fixes themselves.</p>
              <ul>
                <li>Your 15 questions checked every month</li>
                <li>Named or not, on 4 AI engines</li>
                <li>Competitors named instead</li>
                <li>Monthly report on WhatsApp</li>
              </ul>
              <Link href="/free-audit" className="btn btn-line">Start with a free check</Link>
            </div>
          </div>
          <div className="narrow faq" style={{ marginTop: 64 }}>
            <h2 style={{ fontSize: "1.8rem" }}>Pricing questions</h2>
            <details><summary>Why is the first commitment 3 months?</summary><p>Changes to profiles, reviews and listings take weeks to show up in AI answers. Three months is the shortest honest window to see movement.</p></details>
            <details><summary>What does &ldquo;movement&rdquo; mean in the promise?</summary><p>That you&apos;re named in more of your 15 questions, across the 4 engines, than in your first check. We agree the questions with you at the start and don&apos;t change them to look good. <Link href="/promise">Full promise</Link>.</p></details>
            <details><summary>Do you send a GST invoice?</summary><p>Yes, every month, with your GSTIN if you have one.</p></details>
          </div>
        </div>
      </section>
    </>
  );
}
