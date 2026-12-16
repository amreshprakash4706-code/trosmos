/**
 * Session PIN — a convenience lock, not a cryptographic boundary.
 *
 * Trosmos runs in your browser; the session cookie is the real credential. The
 * PIN stops a shoulder-surfer on an unlocked laptop, so it is stored as a salted
 * SHA-256 hex digest and never kept in plaintext. That is deliberately cheap:
 * a 6-digit PIN has ~20 bits of entropy and could be brute-forced offline, which
 * is fine for its purpose and stated here so nobody mistakes it for encryption.
 */

const SALT = "trosmos-session-pin-v1";

export async function hashPin(pin: string): Promise<string> {
  const data = new TextEncoder().encode(`${SALT}:${pin}`);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export async function verifyPin(pin: string, expected: string | null | undefined): Promise<boolean> {
  if (!expected) return true;
  const got = await hashPin(pin);
  // Constant-time-ish compare; both are hex of fixed length.
  if (got.length !== expected.length) return false;
  let diff = 0;
  for (let i = 0; i < got.length; i += 1) diff |= got.charCodeAt(i) ^ expected.charCodeAt(i);
  return diff === 0;
}

export function isValidPin(pin: string): boolean {
  return /^\d{4,8}$/.test(pin);
}
