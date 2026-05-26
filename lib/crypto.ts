import { PasswordOptions, GeneratedPassword } from "./types";

export function generatePassword(opts: PasswordOptions): GeneratedPassword {
  let chars = "";
  if (opts.lowercase) chars += "abcdefghijklmnopqrstuvwxyz";
  if (opts.uppercase) chars += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  if (opts.numbers) chars += "0123456789";
  if (opts.symbols) chars += "!@#$%^&*()_+-=[]{}|;:,.<>?";
  if (opts.excludeSimilar) chars = chars.replace(/[il1Lo0O]/g, "");
  if (!chars) chars = "abcdefghijklmnopqrstuvwxyz";

  const arr = new Uint32Array(opts.length);
  crypto.getRandomValues(arr);
  let pw = "";
  for (let i = 0; i < opts.length; i++) pw += chars[arr[i] % chars.length];

  const entropy = calculateEntropy(pw, chars.length);
  return { password: pw, entropy, strength: getStrengthLabel(entropy) };
}

export function calculateEntropy(password: string, charsetSize: number): number {
  return Math.round(password.length * Math.log2(charsetSize));
}

export function getStrengthLabel(entropy: number): "weak"|"fair"|"strong"|"very-strong" {
  if (entropy < 40) return "weak";
  if (entropy < 60) return "fair";
  if (entropy < 80) return "strong";
  return "very-strong";
}

export async function hashText(algorithm: string, text: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(text);
  const hashBuffer = await crypto.subtle.digest(algorithm, data);
  return Array.from(new Uint8Array(hashBuffer)).map(b => b.toString(16).padStart(2, "0")).join("");
}

export async function generateHMAC(algo: string, key: string, text: string): Promise<string> {
  const encoder = new TextEncoder();
  const keyData = encoder.encode(key);
  const cryptoKey = await crypto.subtle.importKey("raw", keyData, { name: "HMAC", hash: algo }, false, ["sign"]);
  const sig = await crypto.subtle.sign("HMAC", cryptoKey, encoder.encode(text));
  return Array.from(new Uint8Array(sig)).map(b => b.toString(16).padStart(2, "0")).join("");
}
