import Link from "next/link";
export default function NotFound() {
  return (
    <section className="band night" style={{ minHeight: "60vh" }}>
      <div className="wrap">
        <h1>This page isn&apos;t <span className="acc">named</span> anywhere.</h1>
        <p className="lead" style={{ marginTop: 16 }}>The link may be old. Let&apos;s get you back.</p>
        <div className="row" style={{ marginTop: 24 }}><Link href="/" className="btn btn-glow">Go home</Link><Link href="/free-audit" className="btn btn-line">Free AI check</Link></div>
      </div>
    </section>
  );
}
