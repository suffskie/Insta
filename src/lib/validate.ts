/**
 * Validasi username Instagram.
 * Aturan resmi IG: huruf, angka, titik (.), underscore (_), max 30 karakter,
 * tidak boleh ada spasi, tidak boleh diawali/diakhiri titik, tidak boleh titik berurutan.
 */
export function normalizeUsername(raw: string): string {
  return raw.trim().replace(/^@/, "");
}

export function isValidInstagramUsername(raw: string): boolean {
  const value = normalizeUsername(raw);

  if (!value) return false;
  if (/\s/.test(raw)) return false; // tidak boleh ada spasi sama sekali
  if (value.length > 30) return false;
  if (value.startsWith(".") || value.endsWith(".")) return false;
  if (value.includes("..")) return false;

  const pattern = /^[a-zA-Z0-9._]+$/;
  return pattern.test(value);
}
