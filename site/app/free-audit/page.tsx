import type { Metadata } from "next";
import AuditForm from "@/components/AuditForm";
import AnswerCard from "@/components/AnswerCard";

export const metadata: Metadata = {
  title: "Free AI check",
  description: "Find out what ChatGPT, Gemini, Perplexity and Google's AI say when customers in your city ask for a business like yours. Free report on WhatsApp in 2 working days.",
  alternates: { canonical: "/free-audit" },
};

export default async function FreeAudit({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v || "").slice(0, 80);
  return (
    <>
      <section className="night page-head">
        <div className="wrap">
          <p className="kicker">Free AI check</p>
          <h1>See what AI says about <span className="acc">you</span>.</h1>
          <p className="lead">Tell us about your business. We ask 15 real customer questions on ChatGPT, Gemini, Perplexity and Google&apos;s AI, and send you the answers on WhatsApp.</p>
        </div>
      </section>
      <section className="band" style={{ paddingTop: 48 }}>
        <div className="wrap split" style={{ alignItems: "start" }}>
          <div className="card" style={{ padding: "clamp(20px, 4vw, 36px)" }}>
            <AuditForm initialName={one(sp.name)} initialCity={one(sp.city)} />
          </div>
          <aside style={{ display: "grid", gap: 20 }}>
            <h2 style={{ fontSize: "1.6rem" }}>What you&apos;ll get</h2>
            <ul style={{ display: "grid", gap: 10, paddingLeft: "1.1em" }}>
              <li>The 15 questions we asked, in English and Hinglish</li>
              <li>Named or not, on each of the 4 AI engines</li>
              <li>Which businesses AI named instead of you</li>
              <li>The websites AI trusted when it answered</li>
              <li>The first 3 things we&apos;d fix, in plain words</li>
            </ul>
            <AnswerCard engine="Perplexity" question="Top interior designers in Kharadi with good reviews?" status="part">
              Mentions <mark>Studio Sample</mark>&apos;s Instagram but lists two other studios first.
            </AnswerCard>
            <p className="small muted"><span className="tag">Sample</span> An example of one line from a report.</p>
            <p className="small muted">We use your details only to run your check and talk to you about it. <a href="/privacy">Privacy</a>.</p>
          </aside>
        </div>
      </section>
    </>
  );
}
