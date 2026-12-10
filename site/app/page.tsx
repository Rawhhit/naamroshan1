import Link from "next/link";
import Particles from "@/components/Particles";
import QuickStart from "@/components/QuickStart";
import AnswerCard from "@/components/AnswerCard";
import JsonLd from "@/components/JsonLd";
import { faqs } from "@/lib/faqs";

export default function Home() {
  return (
    <>
      {/* Night hero: the particle story */}
      <section className="hero night" aria-labelledby="hero-title">
        <Particles labelId="hero-status" />
        <div className="glowfloor" />
        <p className="status" aria-hidden="true"><i /><span id="hero-status">Gathering light</span></p>
        <div className="wrap">
          <div className="copy">
            <p className="kicker">For Indian businesses · starting with interior designers</p>
            <h1 id="hero-title">Get <span className="acc">named</span> by AI.</h1>
            <p className="lead">
              Your customers now ask ChatGPT and Google&apos;s AI &ldquo;who&apos;s the best interior designer near me?&rdquo;
              We check if you&apos;re in the answer, show you who is instead, and fix it. Reports on WhatsApp.
            </p>
            <QuickStart />
            <p className="small muted" style={{ marginTop: 12 }}>Free check. No card. Your report in 2 working days.</p>
          </div>
        </div>
      </section>

      {/* Show, don't tell */}
      <section className="band">
        <div className="wrap split">
          <div className="reveal">
            <p className="kicker">The new shop window</p>
            <h2>The answer names three businesses. Are you <span className="acc">one</span>?</h2>
            <p className="lead">
              When someone asks an AI for a recommendation, it doesn&apos;t show ten blue links. It names a few businesses and
              explains why. If you&apos;re not one of them, that customer never hears of you.
            </p>
            <p style={{ marginTop: 16 }}>
              We ask the questions your customers ask, in English and Hinglish, from your city, and show you the real answers.
              Not a score out of 100. The actual words.
            </p>
            <div className="row" style={{ marginTop: 24 }}>
              <Link href="/free-audit" className="btn btn-primary">Check my business free</Link>
              <Link href="/how-it-works" className="btn btn-line">How it works</Link>
            </div>
          </div>
          <div className="stack-cards reveal" aria-label="Two sample AI answers">
            <AnswerCard engine="ChatGPT" question="Best interior designer in Baner, Pune for a 2BHK?" status="yes">
              People often recommend <mark>Studio Sample</mark> for modular kitchens and clear quotes, along with two larger firms…
            </AnswerCard>
            <AnswerCard engine="Gemini" question="Koi accha interior designer batao Wakad mein, budget 8 lakh" status="no">
              Here are three well-reviewed studios near Wakad… <span className="muted">(Studio Sample is not in this answer.)</span>
            </AnswerCard>
            <p className="small muted"><span className="tag">Sample</span> Made-up studio and answers, to show what your report looks like.</p>
          </div>
        </div>
      </section>

      {/* How it works, short */}
      <section className="band paper2">
        <div className="wrap split" style={{ alignItems: "start" }}>
          <div className="reveal">
            <p className="kicker">How it works</p>
            <h2>You approve. We do the <span className="acc">work</span>.</h2>
            <p className="lead">No dashboards to learn. No jargon. One clear message on WhatsApp each week.</p>
          </div>
          <ol className="steps reveal">
            <li className="here"><div><h3>Free AI check</h3><p className="muted">15 real customer questions on 4 AI engines. You see where you&apos;re named, who&apos;s named instead, and why.</p></div></li>
            <li><div><h3>A plan in plain words</h3><p className="muted">The few changes that matter most for your business, ranked, with the reason for each.</p></div></li>
            <li><div><h3>We fix, you approve</h3><p className="muted">Google Business Profile, your website, listings and reviews. Nothing goes live without your OK.</p></div></li>
            <li><div><h3>Proof every month</h3><p className="muted">The same questions, asked again. You see what moved, and what didn&apos;t.</p></div></li>
          </ol>
        </div>
      </section>

      {/* Big numbers */}
      <section className="band night" aria-labelledby="nums">
        <div className="wrap">
          <p className="kicker">What every check includes</p>
          <h2 id="nums">Real questions. Real <span className="acc">answers</span>.</h2>
          <div className="spec">
            <div><b>15</b><p className="muted">questions, asked the way your customers ask them</p></div>
            <div><b>4</b><p className="muted">AI engines: ChatGPT, Gemini, Perplexity, Google AI</p></div>
            <div><b>90<em> days</em></b><p className="muted">to measurable movement, or your next month is free</p></div>
          </div>
        </div>
      </section>

      {/* Who */}
      <section className="band">
        <div className="wrap">
          <div className="reveal">
            <p className="kicker">Who it&apos;s for</p>
            <h2>Businesses people <span className="acc">ask</span> about.</h2>
            <p className="lead">We start where AI answers decide who gets the call: local services chosen on trust.</p>
          </div>
          <div className="who reveal" style={{ marginTop: 28 }}>
            <Link href="/for/interior-designers">Interior designers <span aria-hidden="true">→</span></Link>
            <div>Architects <span className="soon small">Soon</span></div>
            <div>Dentists and clinics <span className="soon small">Soon</span></div>
            <div>Salons and spas <span className="soon small">Soon</span></div>
            <div>Coaching centres <span className="soon small">Soon</span></div>
            <div>Restaurants and cafes <span className="soon small">Soon</span></div>
          </div>
          <p className="small muted" style={{ marginTop: 12 }}>Not on the list? <Link href="/free-audit">Ask for a check anyway</Link>. We&apos;ll tell you honestly if we can help.</p>
        </div>
      </section>

      {/* Honest promise */}
      <section className="band tight">
        <div className="wrap">
          <div className="reveal">
            <p className="kicker">Our promise</p>
            <h2>Honest about what AI <span className="acc">can</span> and can&apos;t do.</h2>
          </div>
          <div className="promise reveal" style={{ marginTop: 24 }}>
            <div className="card yes"><h3>We promise</h3><p className="muted">Every fix we agreed, done and shown to you. The same 15 questions asked again each month. If nothing moves in 90 days, your next month is free.</p></div>
            <div className="card no"><h3>We never promise</h3><p className="muted">&ldquo;Rank #1 on ChatGPT.&rdquo; Nobody controls AI answers, and anyone who guarantees a ranking is selling you something else.</p></div>
            <div className="card"><h3>Why ranges</h3><p className="muted">AI gives different answers to the same question on different days. So we ask each question several times and report what we actually saw.</p></div>
          </div>
          <p style={{ marginTop: 16 }}><Link href="/promise">Read the full promise →</Link></p>
        </div>
      </section>

      {/* FAQ */}
      <section className="band paper2">
        <div className="narrow faq">
          <p className="kicker">Questions</p>
          <h2>Things owners <span className="acc">ask</span> us.</h2>
          {faqs.map((f) => (
            <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>
          ))}
          <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
        </div>
      </section>

      {/* Final CTA */}
      <section className="band night">
        <div className="wrap" style={{ textAlign: "center", display: "grid", justifyItems: "center", gap: 18 }}>
          <img src="/mark.svg" alt="" width={72} height={72} />
          <h2>See what AI says about <span className="acc">you</span>.</h2>
          <p className="lead">Free, in 2 working days, on WhatsApp.</p>
          <Link href="/free-audit" className="btn btn-glow">Check my business free</Link>
        </div>
      </section>
    </>
  );
}
