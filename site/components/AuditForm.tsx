"use client";
import { useState } from "react";
import { categories, normalise, validate, type Errors } from "@/lib/audit";

export default function AuditForm({ initialName = "", initialCity = "" }: { initialName?: string; initialCity?: string }) {
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [state, setState] = useState<"idle" | "sending" | "done" | "fail">("idle");
  const [msg, setMsg] = useState("");

  const read = (f: HTMLFormElement) => {
    const fd = new FormData(f);
    return normalise({ ...Object.fromEntries(fd), consent: fd.get("consent") === "on" });
  };
  // Validate a field when the visitor leaves it, but not when they leave it by pressing submit:
  // re-rendering errors at that moment moves the button and swallows the click.
  const onBlur = (e: React.FocusEvent<HTMLFormElement>) => {
    const n = (e.target as unknown as HTMLInputElement).name;
    if (!n) return;
    if ((e.relatedTarget as HTMLButtonElement | null)?.type === "submit") return;
    setTouched((t) => ({ ...t, [n]: true }));
    setErrors(validate(read(e.currentTarget)));
  };
  // Clear a field's error as soon as it becomes valid while typing.
  const onChange = (e: React.ChangeEvent<HTMLFormElement>) => {
    const n = (e.target as unknown as HTMLInputElement).name as keyof Errors;
    if (!n || !errors[n]) return;
    const next = validate(read(e.currentTarget));
    if (!next[n]) setErrors((old) => { const c = { ...old }; delete c[n]; return c; });
  };
  const show = (k: keyof Errors) => (touched[k] || state === "fail") && errors[k];

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = e.currentTarget;
    const data = read(f);
    const errs = validate(data);
    setErrors(errs);
    if (Object.keys(errs).length) {
      setState("fail"); setMsg("");
      const first = f.querySelector<HTMLElement>(`[name="${Object.keys(errs)[0]}"]`);
      first?.focus();
      return;
    }
    setState("sending");
    try {
      const res = await fetch("/api/audit-request", {
        method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...data, company_fax: (f.elements.namedItem("company_fax") as HTMLInputElement)?.value }),
      });
      const j = await res.json().catch(() => ({}));
      if (res.ok && j.ok) { setState("done"); window.scrollTo({ top: 0, behavior: "smooth" }); return; }
      if (j.errors) setErrors(j.errors);
      setState("fail"); setMsg(j.message || "Something went wrong. Please check the form and try again.");
    } catch {
      setState("fail"); setMsg("We couldn't reach our server. Check your internet and try again.");
    }
  }

  if (state === "done") {
    return (
      <div role="status" aria-live="polite">
        <p className="kicker">Request received</p>
        <h2 style={{ fontSize: "2rem" }}>Thank you. Your check is in the <span className="acc">queue</span>.</h2>
        <ol className="steps" style={{ marginTop: 16 }}>
          <li className="here"><div><h3>We write your questions</h3><p className="muted">15 questions your customers in your city would ask, in English and Hinglish. None of them names you.</p></div></li>
          <li><div><h3>We ask the AI engines</h3><p className="muted">ChatGPT, Gemini, Perplexity and Google's AI. Each question more than once, because answers change.</p></div></li>
          <li><div><h3>You get the report on WhatsApp</h3><p className="muted">Within 2 working days: where you're named, who's named instead, and the first 3 things to fix.</p></div></li>
        </ol>
      </div>
    );
  }

  return (
    <form className="form" noValidate onSubmit={submit} onBlur={onBlur} onChange={onChange} aria-describedby="form-note">
      {state === "fail" && (msg || Object.keys(errors).length > 0) && (
        <div className="notice bad" role="alert">{msg || "A few details need fixing. They're marked below."}</div>
      )}
      <div className="field" data-invalid={!!show("business")}>
        <label htmlFor="f-business">Business name</label>
        <input id="f-business" name="business" defaultValue={initialName} autoComplete="organization" aria-invalid={!!show("business")} aria-describedby="e-business" />
        {show("business") && <span className="err" id="e-business">{errors.business}</span>}
      </div>
      <div className="two">
        <div className="field" data-invalid={!!show("category")}>
          <label htmlFor="f-category">What kind of business?</label>
          <select id="f-category" name="category" defaultValue="Interior designer" aria-invalid={!!show("category")}>
            {categories.map((c) => <option key={c}>{c}</option>)}
          </select>
          {show("category") && <span className="err">{errors.category}</span>}
        </div>
        <div className="field" data-invalid={!!show("city")}>
          <label htmlFor="f-city">City</label>
          <input id="f-city" name="city" defaultValue={initialCity} autoComplete="address-level2" aria-invalid={!!show("city")} aria-describedby="e-city" />
          {show("city") && <span className="err" id="e-city">{errors.city}</span>}
        </div>
      </div>
      <div className="two">
        <div className="field">
          <label htmlFor="f-area">Area or locality <span className="muted">(optional)</span></label>
          <input id="f-area" name="area" placeholder="e.g. Baner" />
          <span className="hint">Helps us ask the way nearby customers ask.</span>
        </div>
        <div className="field" data-invalid={!!show("website")}>
          <label htmlFor="f-website">Website or Instagram <span className="muted">(optional)</span></label>
          <input id="f-website" name="website" inputMode="url" placeholder="yourstudio.in" aria-invalid={!!show("website")} />
          {show("website") && <span className="err">{errors.website}</span>}
        </div>
      </div>
      <div className="two">
        <div className="field" data-invalid={!!show("name")}>
          <label htmlFor="f-name">Your name</label>
          <input id="f-name" name="name" autoComplete="name" aria-invalid={!!show("name")} />
          {show("name") && <span className="err">{errors.name}</span>}
        </div>
        <div className="field" data-invalid={!!show("whatsapp")}>
          <label htmlFor="f-wa">WhatsApp number</label>
          <input id="f-wa" name="whatsapp" type="tel" inputMode="tel" autoComplete="tel-national" placeholder="98765 43210" aria-invalid={!!show("whatsapp")} />
          {show("whatsapp") ? <span className="err">{errors.whatsapp}</span> : <span className="hint">Your report comes here. No spam, no calls unless you ask.</span>}
        </div>
      </div>
      <div className="field" data-invalid={!!show("email")}>
        <label htmlFor="f-email">Email <span className="muted">(optional)</span></label>
        <input id="f-email" name="email" type="email" autoComplete="email" aria-invalid={!!show("email")} />
        {show("email") && <span className="err">{errors.email}</span>}
      </div>
      <div className="hp" aria-hidden="true"><label>Leave empty<input name="company_fax" tabIndex={-1} autoComplete="off" /></label></div>
      <div>
        <label className="check"><input type="checkbox" name="consent" /> <span>Send my free report and follow-ups about it on WhatsApp. I can say stop anytime.</span></label>
        {show("consent") && <span className="err">{errors.consent}</span>}
      </div>
      <div className="row">
        <button className="btn btn-primary" type="submit" disabled={state === "sending"}>
          {state === "sending" ? "Sending…" : "Get my free AI check"}
        </button>
        <span className="small muted" id="form-note">Free. No card. Report on WhatsApp within 2 working days.</span>
      </div>
    </form>
  );
}
