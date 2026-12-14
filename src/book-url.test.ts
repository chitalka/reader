import { describe, expect, it } from 'vitest';
import { requestedBook } from './book-url';

describe('book URLs', () => {
  it.each(['', '?lang=ru', '?url='])('keeps default startup for %s', search => {
    expect(requestedBook(search)).toBeUndefined();
  });

  it('preserves a raw query including parameters named url and literal plus signs', () => {
    const address = 'http://books.example/book/42?token=a+b%2Fc%26d&url=other&download=1';
    expect(requestedBook('?' + address)?.href).toBe(address);
  });

  it('accepts named and fully encoded addresses and decodes only the outer layer', () => {
    const address = new URL('https://books.example/Книга 1.fb2.zip?key=a%2Bb&download=1');
    const encoded = encodeURIComponent(address.href);
    expect(requestedBook('?url=' + encoded)?.href).toBe(address.href);
    expect(requestedBook('?' + encoded)?.href).toBe(address.href);
    expect(requestedBook('?url=https://books.example/1.epub')?.pathname).toBe('/1.epub');
  });

  it.each(['?url=file:///a', '?url=javascript:alert(1)', '?url=bad', '?https%3A%2F%', '?url=http://a:b@books.example/'])(
    'rejects malformed or unsupported input %s', search => {
      expect(() => requestedBook(search)).toThrow();
    },
  );
});
