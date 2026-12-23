export interface NormalizedItalianVat {
  cleanNumber: string;
  normalizedId: string;
}

/**
 * Strips spaces, dots, dashes and optional leading "IT" prefix.
 */
export function normalizeItalianVat(input: string): NormalizedItalianVat {
  const raw = String(input || '')
    .replace(/[\s.\-]/g, '')
    .toUpperCase();
  const cleanNumber = raw.startsWith('IT') ? raw.slice(2) : raw;
  return {
    cleanNumber,
    normalizedId: `IT${cleanNumber}`,
  };
}

/**
 * Validates the formal Agenzia delle Entrate Modulo-10 checksum
 * of an Italian Partita IVA (11 digits, with or without "IT" prefix).
 */
export function validateItalianVatChecksum(input: string): boolean {
  const { cleanNumber } = normalizeItalianVat(input);
  if (!/^\d{11}$/.test(cleanNumber)) return false;
  if (cleanNumber === '00000000000') return false;

  let s1 = 0;
  for (let i = 0; i < 9; i += 2) {
    s1 += Number(cleanNumber[i]);
  }

  let s2 = 0;
  for (let i = 1; i < 10; i += 2) {
    const doubled = Number(cleanNumber[i]) * 2;
    s2 += doubled > 9 ? doubled - 9 : doubled;
  }

  const control = (10 - ((s1 + s2) % 10)) % 10;
  return control === Number(cleanNumber[10]);
}
