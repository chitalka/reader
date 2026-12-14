import { sha256 } from '@noble/hashes/sha2.js';

export function uuid(): string {
  if (typeof crypto.randomUUID === 'function') return crypto.randomUUID();
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  bytes[6] = (bytes[6] & 15) | 64;
  bytes[8] = (bytes[8] & 63) | 128;
  return Array.from(bytes, (b, i) =>
    ([4, 6, 8, 10].includes(i) ? '-' : '') + b.toString(16).padStart(2, '0'),
  ).join('');
}

export async function digest256(source: ArrayBuffer | Uint8Array<ArrayBuffer>): Promise<ArrayBuffer> {
  if (crypto.subtle) return crypto.subtle.digest('SHA-256', source);
  return new Uint8Array(sha256(ArrayBuffer.isView(source) ? source : new Uint8Array(source))).buffer;
}
