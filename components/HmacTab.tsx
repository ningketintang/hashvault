"use client";
import { useState } from "react";
import { generateHMAC } from "@/lib/crypto";

const ALGOS = ["SHA-256","SHA-384","SHA-512"];

export default function HmacTab() {
  const [key, setKey] = useState("");
  const [text, setText] = useState("");
  const [algo, setAlgo] = useState("SHA-256");
  const [result, setResult] = useState("");
  const [copied, setCopied] = useState(false);

  const doHmac = async () => { const h = await generateHMAC(algo, key, text); setResult(h); setCopied(false); };
  const copy = () => { navigator.clipboard.writeText(result); setCopied(true); setTimeout(()=>setCopied(false),2000); };

  return (
    <div className="max-w-2xl mx-auto space-y-4">
      <div className="flex gap-2">{ALGOS.map(a=><button key={a} onClick={()=>setAlgo(a)} className={`px-3 py-1.5 rounded text-xs ${algo===a?"bg-green-400/10 text-green-400 border border-green-400/30":"border border-gray-800 text-gray-500 hover:text-gray-300"}`}>{a}</button>)}</div>
      <div>
        <label className="text-xs text-gray-600 block mb-1">Secret Key</label>
        <input value={key} onChange={e=>setKey(e.target.value)} placeholder="Enter HMAC secret key..." className="w-full bg-gray-950 border border-gray-800 rounded-lg px-4 py-3 text-green-400 placeholder-gray-700 text-sm font-mono focus:border-green-400/50 focus:outline-none" />
      </div>
      <div>
        <label className="text-xs text-gray-600 block mb-1">Message</label>
        <textarea value={text} onChange={e=>setText(e.target.value)} placeholder="Enter message..." className="w-full h-24 bg-gray-950 border border-gray-800 rounded-lg px-4 py-3 text-green-400 placeholder-gray-700 text-sm font-mono focus:border-green-400/50 focus:outline-none resize-none" />
      </div>
      <button onClick={doHmac} className="px-6 py-2 bg-green-400/20 border border-green-400/30 text-green-400 rounded-lg text-sm hover:bg-green-400/30 transition-colors">Generate HMAC</button>
      {result && (
        <div className="bg-gray-950 border border-gray-800 rounded-xl p-4 space-y-2">
          <div className="bg-black border border-gray-800 rounded-lg px-4 py-3 text-green-400 text-xs break-all font-mono">{result}</div>
          <button onClick={copy} className="text-xs text-gray-500 hover:text-green-400 transition-colors">{copied?"Copied!":"Copy HMAC"}</button>
        </div>
      )}
    </div>
  );
}
