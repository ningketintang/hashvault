"use client";
import { useState } from "react";
import { hashText } from "@/lib/crypto";

const ALGOS = ["SHA-256","SHA-384","SHA-512","SHA-1"];

export default function HasherTab() {
  const [text, setText] = useState("");
  const [algo, setAlgo] = useState("SHA-256");
  const [hash, setHash] = useState("");
  const [copied, setCopied] = useState(false);

  const doHash = async () => { const h = await hashText(algo, text); setHash(h); setCopied(false); };
  const copy = () => { navigator.clipboard.writeText(hash); setCopied(true); setTimeout(()=>setCopied(false),2000); };

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0]; if(!f) return;
    const buf = await f.arrayBuffer();
    const hb = await crypto.subtle.digest(algo, buf);
    setHash(Array.from(new Uint8Array(hb)).map(b=>b.toString(16).padStart(2,"0")).join(""));
  };

  return (
    <div className="max-w-2xl mx-auto space-y-4">
      <div className="flex gap-2">{ALGOS.map(a=><button key={a} onClick={()=>setAlgo(a)} className={`px-3 py-1.5 rounded text-xs ${algo===a?"bg-green-400/10 text-green-400 border border-green-400/30":"border border-gray-800 text-gray-500 hover:text-gray-300"}`}>{a}</button>)}</div>
      <textarea value={text} onChange={e=>setText(e.target.value)} placeholder="Enter text to hash..." className="w-full h-24 bg-gray-950 border border-gray-800 rounded-lg px-4 py-3 text-green-400 placeholder-gray-700 text-sm font-mono focus:border-green-400/50 focus:outline-none resize-none" />
      <div className="flex gap-3">
        <button onClick={doHash} className="px-6 py-2 bg-green-400/20 border border-green-400/30 text-green-400 rounded-lg text-sm hover:bg-green-400/30 transition-colors">Hash</button>
        <label className="px-4 py-2 border border-gray-800 rounded-lg text-sm text-gray-500 hover:text-gray-300 cursor-pointer transition-colors">
          File <input type="file" onChange={handleFile} className="hidden" />
        </label>
      </div>
      {hash && (
        <div className="bg-gray-950 border border-gray-800 rounded-xl p-4 space-y-2">
          <div className="text-xs text-gray-600">{algo}:</div>
          <div className="bg-black border border-gray-800 rounded-lg px-4 py-3 text-green-400 text-xs break-all font-mono">{hash}</div>
          <button onClick={copy} className="text-xs text-gray-500 hover:text-green-400 transition-colors">{copied?"Copied!":"Copy hash"}</button>
        </div>
      )}
    </div>
  );
}
