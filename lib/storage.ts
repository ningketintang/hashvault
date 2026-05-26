import { GeneratedPassword } from "./types";
export function generateId(): string { return typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).substring(2,15); }
export function loadHistory(): GeneratedPassword[] { try { const d = localStorage.getItem("hv_history"); return d ? JSON.parse(d) : []; } catch { return []; } }
export function saveHistory(h: GeneratedPassword[]) { localStorage.setItem("hv_history", JSON.stringify(h.slice(0,5))); }
