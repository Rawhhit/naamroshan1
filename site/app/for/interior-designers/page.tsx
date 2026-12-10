import type { Metadata } from "next";
import Link from "next/link";
import AnswerCard from "@/components/AnswerCard";

export const metadata: Metadata = {
  title: "AI visibility for interior designers",
  description: "Homeowners now ask ChatGPT and Google's AI to recommend interior designers. See if your studio is named, and what to fix.",
  alternates: { canonical: "/for/interior-designers" },
};

const questions = [
  "Best interior designer in [your area] for a 2BHK",
  "Interior designer near me with transparent pricing",
  "Modular kitchen designer in [your city] with good reviews",
  "Koi accha interior designer batao [area] mein, budget 10 lakh",
  "Turnkey home interiors in [your city], who is reliable?",
  "Interior designer for a 3BHK villa, [your city]",
];

export default function InteriorDesigners() {
  return (
    <>
      <section className="night page-head">
        <div className="wrap">
          <p className="kicker">For interior designers</p>
          <h1>Homeowners ask AI who to <span className="acc">hire</span>.</h1>
          <p className="lead">Before they call anyone, many now ask ChatGPT or Google&apos;s AI for a designer in their area. The answer names a few studios. We make sure yours is one of them.</p>
          <div className="row" style={{ marginTop: 24 }}><Link href="/free-audit" className="btn btn-glow">Check my studio free</Link></div>
        </div>
      </section>
      <section className="band">
        <div className="wrap split" style={{ alignItems: "start" }}>
          <div>
            <h2>Questions we check for <span className="acc">studios</span></h2>
            <p className="lead">We fill in your city and area, and ask them the way your clients do.</p>
            <ul style={{ marginTop: 20, display: "grid", gap: 10, paddingLeft: "1.1em" }}>
              {questions.map((q) => <li key={q}>{q}</li>)}
            </ul>
          </div>
          <div className="stack-cards">
            <AnswerCard engine="Google AI" question="Interior designer in Koregaon Park with transparent pricing?" status="no">
              Suggests two national chains and one local studio with 300+ reviews. <span className="muted">Studio Sample is not named.</span>
            </AnswerCard>
            <AnswerCard engine="ChatGPT" question="Modular kitchen designer in Pune with good reviews?" status="yes">
              Clients often mention <mark>Studio Sample</mark> for on-time handover and clear quotes…
            </AnswerCard>
            <p className="small muted"><span className="tag">Sample</span> Made-up studio and answers.</p>
          </div>
        </div>
      </section>
      <section className="band paper2">
        <div className="wrap">
          <h2>What usually gets studios <span className="acc">named</span></h2>
          <div className="grid g3" style={{ marginTop: 24 }}>
            <div className="card"><h3>A complete Google profile</h3><p className="muted">Right category, service areas, real project photos, prices or ranges, and questions answered.</p></div>
            <div className="card"><h3>Reviews that say what you do</h3><p className="muted">&ldquo;Great modular kitchen, handed over on time&rdquo; helps AI more than &ldquo;nice work&rdquo;. We help you ask for the right reviews, honestly.</p></div>
            <div className="card"><h3>Being written about</h3><p className="muted">Directory listings, local articles and project features that describe your studio the same way everywhere.</p></div>
            <div className="card"><h3>Instagram that AI can read</h3><p className="muted">Clear bio, location, and captions that say the project, area and budget, not just emojis.</p></div>
            <div className="card"><h3>A simple website page</h3><p className="muted">One clear page per service and area, with your projects and prices. We can write it.</p></div>
            <div className="card"><h3>Correct details everywhere</h3><p className="muted">Same name, phone, address and hours on every listing, so AI doesn&apos;t get confused.</p></div>
          </div>
          <div className="row" style={{ marginTop: 32 }}><Link href="/free-audit" className="btn btn-primary">Check my studio free</Link></div>
        </div>
      </section>
    </>
  );
}
