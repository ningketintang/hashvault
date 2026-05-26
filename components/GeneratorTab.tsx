"use client";
import { useState } from "react";
import { generatePassword } from "@/lib/crypto";
import { GeneratedPassword } from "@/lib/types";
import { loadHistory, saveHistory } from "@/lib/storage";
import EntropyBar from "./EntropyBar";

export default function GeneratorTab() {
  const [len, setLen] = useState(32);
  const [opts, setOpts] = useState({ uppercase:true, lowercase:true, numbers:true, symbols:true, excludeSimilar:false });
  const [pw, setPw] = useState<GeneratedPassword | null>(null);
  const [history, setHistory] = useState<GeneratedPassword[]>([]);
  const [copied, setCopied] = useState(false);

  const toggle = (k: keyof typeof opts) => setOpts({...opts, [k]:!opts[k]});
  const generate = () => {
    const g = generatePassword({...opts, length:len});
    setPw(g);
    const h = [g, ...loadHistory()].slice(0,5);
    saveHistory(h);
    setHistory(h);
    setCopied(false);
  };
  const copyPw = () => { if(pw) { navigator.clipboard.writeText(pw.password); setCopied(true); setTimeout(()=>setCopied(false),2000); } };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="bg-gray-950 border border-gray-800 rounded-xl p-6 space-y-4">
        <div>
          <label className="text-xs text-gray-500 block mb-2">Length: {len}</label>
          <input type="range" min={4} max={128} value={len} onChange={e=>setLen(+e.target.value)} className="w-full accent-green-400" />
        </div>
        <div className="grid grid-cols-3 gap-2">
          {(["uppercase","lowercase","numbers","symbols","excludeSimilar"] as const).map(k => (
            <label key={k} className="flex items-center gap-2 text-xs text-gray-400 cursor-pointer">
              <input type="checkbox" checked={opts[k]} onChange={()=>toggle(k)} className="accent-green-400" />
              {k === "excludeSimilar" ? "No similar chars" : k.charAt(0).toUpperCase()+k.slice(1)}
            </label>
          ))}
        </div>
        <button onClick={generate} className="w-full py-3 bg-green-400/20 border border-green-400/30 text-green-400 rounded-lg font-medium hover:bg-green-400/30 transition-colors text-sm">Generate Password</button>
      </div>

      {pw && (
        <div className="bg-gray-950 border border-gray-800 rounded-xl p-6 space-y-3">
          <div className="flex items-center gap-3">
            <div className="flex-1 bg-black border border-gray-800 rounded-lg px-4 py-3 text-green-400 break-all text-sm">{pw.password}</div>
            <button onClick={copyPw} className="px-4 py-3 border border-gray-700 rounded-lg text-xs text-gray-400 hover:text-green-400 transition-colors">{copied?"Copied!":"Copy"}</button>
          </div>
          <EntropyBar strength={pw.strength} />
          <div className="flex justify-between text-xs text-gray-500">
            <span>{pw.strength.toUpperCase()}</span><span>Entropy: {pw.entropy} bits</span>
          </div>
        </div>
      )}

      {history.length > 0 && (
        <div className="bg-gray-950 border border-gray-800 rounded-xl p-4">
          <h3 className="text-xs text-gray-600 mb-3 uppercase tracking-wider">Recent</h3>
          {history.map((h,i) => <div key={i} className="flex items-center justify-between py-1 text-xs font-mono"><span className="text-gray-500 truncate max-w-[300px]">{h.password}</span><span className="text-gray-600">{h.entropy}b</span></div>)}
        </div>
      )}
    </div>
  );
}
