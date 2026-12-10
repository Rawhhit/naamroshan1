import type { Metadata } from "next";

export const metadata: Metadata = { title: "Privacy", description: "What NaamRoshan collects and how we use it.", alternates: { canonical: "/privacy" } };

export default function Privacy() {
  return (
    <section className="band">
      <div className="narrow prose">
        <h1 style={{ fontSize: "clamp(2.2rem,5vw,3.2rem)" }}>Privacy</h1>
        <p><span className="tag">Draft</span> <span className="small muted">To be reviewed before launch.</span></p>
        <h2>What we collect</h2>
        <p>When you ask for a free check: your business name, type, city, area, website or Instagram, your name, WhatsApp number and, if you give it, your email.</p>
        <h2>How we use it</h2>
        <ul>
          <li>To run your AI check and send you the report on WhatsApp.</li>
          <li>To follow up about that report. Reply &ldquo;stop&rdquo; anytime and we won&apos;t message again.</li>
        </ul>
        <p>We don&apos;t sell your details or share them for anyone else&apos;s marketing. The questions we send to AI engines are about your category and city; they don&apos;t include your phone number or email.</p>
        <h2>Deleting your data</h2>
        <p>Ask us on WhatsApp or email and we&apos;ll delete your details within 30 days.</p>
      </div>
    </section>
  );
}
