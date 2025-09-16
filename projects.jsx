import React, { useMemo, useState } from "react";
import projects from "./data/projects.json";

export default function Projects() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const categories = useMemo(() => {
    const set = new Set(projects.map(p => p.category));
    return ["All", ...Array.from(set).sort()];
  }, []);
  const filtered = projects.filter(p => {
    const hay = (p.title + " " + p.summary + " " + p.tech.join(" ") + " " + p.tags.join(" ")).toLowerCase();
    const matchQ = hay.includes(q.toLowerCase());
    const matchCat = cat === "All" || p.category === cat;
    return matchQ && matchCat;
  });
  return (
    <section>
      <h2 className="text-2xl font-extrabold tracking-tight">Projects</h2>
      <p className="mt-2 text-[color:var(--subtle)]">Search & filter. Add more in <code>src/data/projects.json</code>.</p>
      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        <input className="input" placeholder="Search projects, skills, tags…" value={q} onChange={e=>setQ(e.target.value)} />
        <select className="select" value={cat} onChange={e=>setCat(e.target.value)}>
          {categories.map(c => <option key={c}>{c}</option>)}
        </select>
        <a className="btn" href="#" onClick={(e)=>{e.preventDefault(); alert('Add GitHub/demo links inside projects.json');}}>Links</a>
      </div>
      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map(p => (
          <article key={p.id} className="card p-5">
            <div className="badge">{p.year} • {p.category}</div>
            <h3 className="mt-1 text-lg font-bold">{p.title}</h3>
            <p className="mt-1 text-sm text-[color:var(--subtle)]">{p.summary}</p>
            {p.impact && <p className="mt-1 text-sm"><span className="font-semibold">Impact:</span> {p.impact}</p>}
            <div className="mt-3 flex flex-wrap gap-2">
              {p.tech.map(t => <span key={t} className="px-2 py-0.5 rounded-lg border border-[color:var(--border)] text-xs">{t}</span>)}
            </div>
            <div className="mt-3 flex gap-3">
              {p.links.github && <a className="text-sm underline decoration-[color:var(--accent)] underline-offset-4" href={p.links.github} target="_blank">GitHub</a>}
              {p.links.demo && <a className="text-sm underline decoration-[color:var(--accent)] underline-offset-4" href={p.links.demo} target="_blank">Demo</a>}
            </div>
            {p.tags.length>0 && <div className="mt-3 text-xs text-[color:var(--subtle)]">Tags: {p.tags.join(", ")}</div>}
          </article>
        ))}
      </div>
    </section>
  );
}
