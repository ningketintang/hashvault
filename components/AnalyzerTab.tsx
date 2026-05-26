"use client";
import { useState, useEffect } from "react";
import EntropyBar from "./EntropyBar";
import { getStrengthLabel } from "@/lib/crypto";

export default function AnalyzerTab() {
  const [text, setText] = useState("");
  const [analysis, setAnalysis] = useState<any>(null);

  useEffect(() => {
    if (!text) { setAnalysis(null); return; }
    const upper = (text.match(/[A-Z]/g)||[]).length, lower = (text.match(/[a-z]/g)||[]).length;
    const digits = (text.match(/[0-9]/g)||[]).length, syms = (text.match(/[^A-Za-z0-9]/g)||[]).length;
    const unique = new Set(text).size;
    let charset = 0;
    if (upper>0) charset += 26; if (lower>0) charset += 26;
    if (digits>0) charset += 10; if (syms>0) charset += 32;
    const entropy = charset>0 ? text.length * Math.log2(charset) : 0;
    setAnalysis({ upper, lower, digits, syms, unique, entropy:Math.round(entropy), strength:getStrengthLabel(Math.round(entropy)) });
  }, [text]);

  const timeToCrack = (entropy: number) => {
    const combos = Math.pow(2, entropy);
    return {
      online: combos / 1000,
      fast: combos / 1e11,
      slow: combos / 10000,
    };
  };

  const fmt = (s: number): string => {
    if (s < 60) return `${Math.round(s)} sec`;
    if (s < 3600) return `${Math.round(s/60)} min`;
    if (s < 86400) return `${Math.round(s/3600)} hours`;
    if (s < 31536000) return `${Math.round(s/86400)} days`;
    if (s < 3153600000) return `${Math.round(s/31536000)} years`;
    return "centuries";
  };

  return (
    <div className="max-w-2xl mx-auto space-y-4">
      <textarea value={text} onChange={e=>setText(e.target.value)} placeholder="Paste a password to analyze..." className="w-full h-32 bg-gray-950 border border-gray-800 rounded-lg px-4 py-3 text-green-400 placeholder-gray-700 text-sm font-mono focus:border-green-400/50 focus:outline-none resize-none" />
      {analysis && (
        <div className="bg-gray-950 border border-gray-800 rounded-xl p-6 space-y-4">
          <div className="grid grid-cols-4 gap-3">
            {[{l:"Length",v:text.length},{l:"Upper",v:analysis.upper},{l:"Lower",v:analysis.lower},{l:"Digits",v:analysis.digits},{l:"Symbols",v:analysis.syms},{l:"Unique",v:analysis.unique},{l:"Entropy",v:`${analysis.entropy} bits`},{l:"Strength",v:analysis.strength.toUpperCase()}].map(({l,v})=>(
              <div key={l} className="bg-black rounded-lg p-3 border border-gray-800"><div className="text-xs text-gray-600">{l}</div><div className="text-sm text-gray-300">{String(v)}</div></div>
            ))}
          </div>
          <EntropyBar strength={analysis.strength} />
          <div className="space-y-1 text-xs text-gray-500">
            <p>Online attack (1k/s): ~{fmt(timeToCrack(analysis.entropy).online)}</p>
            <p>Offline fast hash (100B/s): ~{fmt(timeToCrack(analysis.entropy).fast)}</p>
            <p>Offline slow hash (10k/s): ~{fmt(timeToCrack(analysis.entropy).slow)}</p>
          </div>
        </div>
      )}
    </div>
  );
}
