"use client";
import { useState } from "react";
import GeneratorTab from "@/components/GeneratorTab";
import AnalyzerTab from "@/components/AnalyzerTab";
import HasherTab from "@/components/HasherTab";
import HmacTab from "@/components/HmacTab";

const TABS = ["Generator", "Analyzer", "Hasher", "HMAC"];

export default function Home() {
  const [tab, setTab] = useState("Generator");
  return (
    <div className="min-h-screen bg-black">
      <header className="bg-gray-950 border-b border-gray-800 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
          <h1 className="text-lg font-bold text-green-400">&gt; HashVault</h1>
          <nav className="flex gap-1">
            {TABS.map(t => <button key={t} onClick={() => setTab(t)} className={`px-3 py-1.5 rounded text-xs transition-colors ${tab===t?"bg-green-400/10 text-green-400 border border-green-400/30":"text-gray-500 hover:text-gray-300"}`}>{t}</button>)}
          </nav>
        </div>
      </header>
      <main className="max-w-5xl mx-auto p-4">
        {tab === "Generator" && <GeneratorTab />}
        {tab === "Analyzer" && <AnalyzerTab />}
        {tab === "Hasher" && <HasherTab />}
        {tab === "HMAC" && <HmacTab />}
      </main>
    </div>
  );
}
