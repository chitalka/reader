import { afterEach, describe, expect, it, vi } from 'vitest';
import { digest256, uuid } from './crypto';

describe('browser crypto capabilities', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('uses native implementations when available', async () => {
    const randomUUID = vi.fn(() => 'native');
    const digest = vi.fn(async () => new ArrayBuffer(32));
    vi.stubGlobal('crypto', { randomUUID, subtle: { digest } });
    expect(uuid()).toBe('native');
    const data = new ArrayBuffer(5);
    await digest256(data);
    expect(digest).toHaveBeenCalledWith('SHA-256', data);
  });

  it('sets the UUID version and variant while retaining the remaining random bits', () => {
    vi.stubGlobal('crypto', { getRandomValues: (bytes: Uint8Array) => bytes.fill(255) });
    expect(uuid()).toBe('ffffffff-ffff-4fff-bfff-ffffffffffff');
  });

  it('hashes both a book buffer and a view with a nonzero byte offset without subtle', async () => {
    vi.stubGlobal('crypto', {});
    const data = new TextEncoder().encode('-abc-').subarray(1, 4);
    for (const source of [data, data.slice().buffer]) {
      const result = new Uint8Array(await digest256(source));
      expect(Array.from(result, byte => byte.toString(16).padStart(2, '0')).join(''))
        .toBe('ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad');
    }
  });
});
