"use client";
const LEVELS = ["weak","fair","strong","very-strong"] as const;
const COLORS: Record<string,string> = { weak:"bg-red-500", fair:"bg-yellow-500", strong:"bg-lime-500", "very-strong":"bg-green-400" };
export default function EntropyBar({ strength }: { strength: string }) {
  const idx = LEVELS.indexOf(strength as any);
  return <div className="flex gap-1">{LEVELS.map((l,i)=> <div key={l} className={`h-2 flex-1 rounded ${i<=idx?COLORS[l]:"bg-gray-800"}`} />)}</div>;
}
