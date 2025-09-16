import React, { useState } from "react";
import Background from "./background.jsx";
import Timeline from "./timeline.jsx";
import Projects from "./projects.jsx";

export default function App() {
  const [tab, setTab] = useState("timeline");
  return (
    <div className="min-h-screen relative">
      <Background />
      <header className="border-b border-[color:var(--border)] sticky top-0 bg-white/90 backdrop-blur z-30">
        <div className="container py-3 flex items-center justify-between">
          <h1 className="text-sm sm:text-base font-semibold tracking-wide">Obaid — Editorial Portfolio</h1>
          <nav className="flex items-center gap-2">
            <button onClick={()=>setTab('timeline')} className={`btn ${tab==='timeline'?'bg-zinc-100':''}`}>Timeline</button>
            <button onClick={()=>setTab('projects')} className={`btn ${tab==='projects'?'bg-zinc-100':''}`}>Projects</button>
          </nav>
        </div>
      </header>
      <main className="container py-10 relative z-10">
        {tab === "timeline" ? <Timeline/> : <Projects/>}
      </main>
      <footer className="container py-10 text-sm text-[color:var(--subtle)] relative z-10">
        © {new Date().getFullYear()} Obaid Raza
      </footer>
    </div>
  );
}
