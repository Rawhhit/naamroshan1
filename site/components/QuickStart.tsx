"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";

// Hero form: business name + city, then the full audit form. Typing the name lights it up in the particles.
export default function QuickStart() {
  const r = useRouter();
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  return (
    <form
      className="quick"
      onSubmit={(e) => {
        e.preventDefault();
        const q = new URLSearchParams();
        if (name.trim()) q.set("name", name.trim());
        if (city.trim()) q.set("city", city.trim());
        r.push(`/free-audit${q.size ? `?${q}` : ""}`);
      }}
    >
      <label className="sr" htmlFor="q-name">Business name</label>
      <input id="q-name" placeholder="Your business name" value={name} maxLength={60} autoComplete="organization"
        onChange={(e) => { setName(e.target.value); window.dispatchEvent(new CustomEvent("nr:name", { detail: e.target.value })); }} />
      <label className="sr" htmlFor="q-city">City</label>
      <input id="q-city" placeholder="City, e.g. Pune" value={city} maxLength={40} autoComplete="address-level2" onChange={(e) => setCity(e.target.value)} />
      <button className="btn btn-glow" type="submit">Check free</button>
    </form>
  );
}
