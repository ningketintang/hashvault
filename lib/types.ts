export interface PasswordOptions { length: number; uppercase: boolean; lowercase: boolean; numbers: boolean; symbols: boolean; excludeSimilar: boolean; }
export interface GeneratedPassword { password: string; entropy: number; strength: "weak"|"fair"|"strong"|"very-strong"; }
