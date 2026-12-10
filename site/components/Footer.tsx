import Link from "next/link";
import { site, waLink } from "@/lib/site";

export default function Footer() {
  const wa = waLink("Hi NaamRoshan, I have a question.");
  return (
    <footer className="ftr">
      <div className="wrap">
        <div className="cols">
          <div>
            <img src="/logo-horizontal-dark.svg" alt="NaamRoshan" width={160} height={37} style={{ marginBottom: 16, height: 37, width: "auto" }} />
            <p>We help Indian businesses get named when customers ask AI for a recommendation. Plain reports, rupee prices, updates on WhatsApp.</p>
          </div>
          <div>
            <h4>Start</h4>
            <ul>
              <li><Link href="/free-audit">Free AI check</Link></li>
              <li><Link href="/how-it-works">How it works</Link></li>
              <li><Link href="/pricing">Pricing</Link></li>
            </ul>
          </div>
          <div>
            <h4>For</h4>
            <ul>
              <li><Link href="/for/interior-designers">Interior designers</Link></li>
              <li><Link href="/promise">Our 90-day promise</Link></li>
              <li><Link href="/about">About</Link></li>
            </ul>
          </div>
          <div>
            <h4>Talk to us</h4>
            <ul>
              {wa && <li><a href={wa} rel="noopener">WhatsApp</a></li>}
              {site.email && <li><a href={`mailto:${site.email}`}>{site.email}</a></li>}
              <li><Link href="/privacy">Privacy</Link></li>
            </ul>
          </div>
        </div>
        <div className="base">
          <span>© {new Date().getFullYear()} NaamRoshan</span>
          <span>Naam roshan karna: to make a name shine.</span>
        </div>
      </div>
    </footer>
  );
}
