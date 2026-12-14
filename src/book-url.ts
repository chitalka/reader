import { t } from './i18n';

export function requestedBook(search: string): URL | undefined {
  const query = search.slice(1);
  try {
    // In the raw form the entire query belongs to the book, including '+' and '&'.
    const address = /^https?:\/\//i.test(query) ? query
      : /^https?%3a/i.test(query) ? decodeURIComponent(query)
      : new URLSearchParams(query).get('url');
    if (!address) return undefined;
    const url = new URL(address);
    if (['https:', 'http:'].includes(url.protocol) && !url.username && !url.password) return url;
  } catch {
    // Report malformed escapes and invalid addresses in the reader's language.
  }
  throw new Error(t('error.bookUrl'));
}
