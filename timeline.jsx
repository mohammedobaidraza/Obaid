import React from "react";
import events from "./data/events.json";

export default function Timeline() {
  return (
    <section>
      <h2 className="text-2xl font-extrabold tracking-tight">Timeline</h2>
      <p className="mt-2 text-[color:var(--subtle)]">Update images in <code>public/images/</code>. Paths live in <code>src/data/events.json</code>.</p>
      <div className="relative mt-8">
        <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-px bg-[color:var(--border)]" />
        <ol className="space-y-10">
          {events.map((e, idx) => (
            <li key={e.id} className="relative grid md:grid-cols-2 gap-6 items-start">
              <div className={`${idx%2? 'md:col-start-2':''}`}>
                <div className="badge"><span className="h-2 w-2 rounded-full bg-[color:var(--accent)]"></span>{e.year}</div>
                <h3 className="mt-2 text-lg font-bold">{e.title}</h3>
                <p className="mt-1 text-[color:var(--subtle)] whitespace-pre-line">{e.description}</p>
              </div>
              <div className={`${idx%2? 'md:col-start-1 md:row-start-1':''}`}>
                {e.image && <img className="w-full h-56 object-cover rounded-xl border border-[color:var(--border)]" src={e.image} alt={e.title} />}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
