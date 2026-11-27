/**
 * Helpers for the website's content: texts (sample content left out, entities decoded), photos, links in the right
 * language, and the owner's HTML (made safe to show).
 */
import type { Json } from './types';

const PLACEHOLDERS = new Set(['title', 'subtitle', 'sub title', 'sub item title', 'section title', 'link title', 'section sub title']);
const ENTITIES: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', '#39': "'" };

/** HTML entities ("&amp;", "&#8217;") as characters. */
export function decode(value: string): string {
  return value.replace(/&(#x[0-9a-f]+|#\d+|[a-z0-9]+);/gi, (match, code: string) => {
    if (code[0] === '#') {
      const n = code[1]?.toLowerCase() === 'x' ? parseInt(code.slice(2), 16) : parseInt(code.slice(1), 10);
      return Number.isFinite(n) ? String.fromCodePoint(n) : match;
    }
    return ENTITIES[code.toLowerCase()] ?? match;
  });
}

/** A text, or "" when it is sample content the website never shows (placeholder titles, "Lorem ipsum"). */
export function text(value: unknown): string {
  if (value === null || value === undefined) return '';
  const result = decode(String(value)).trim();
  if (PLACEHOLDERS.has(result.toLowerCase()) || /lorem ipsum dolor sit amet/i.test(result)) return '';
  return result;
}

/** A text without its HTML tags (for short descriptions shown as plain text). */
export function plain(value: unknown, max?: number): string {
  const result = text(String(value ?? '').replace(/<[^>]*>/g, ' ')).replace(/\s+/g, ' ').trim();
  return max && result.length > max ? result.slice(0, max - 1).replace(/\s+\S*$/, '') + '…' : result;
}

/**
 * The photo of a section, item, page or entry: featureImage, else mediaUnsplash.regular / raw; "" for none or the old
 * placeholder picture (/placeholder.png), which the website never shows.
 */
export function image(item: Json | null | undefined): string {
  if (!item) return '';
  const url = decode(String(item.featureImage || item.mediaUnsplash?.regular || item.mediaUnsplash?.raw || ''));
  return /\/placeholder\.(png|jpe?g|webp)(\?|$)/i.test(url) ? '' : url;
}

/** A web address of this site with a trailing slash ("/about/"), as the static export writes its pages. */
export function pageHref(address: string): string {
  if (!address.startsWith('/') || address.startsWith('//')) return address;
  const [pathPart = '', rest = ''] = address.split(/(?=[?#])/);
  if (pathPart === '/' || pathPart.endsWith('/') || /\.[a-z0-9]{2,5}$/i.test(pathPart)) return address;
  return `${pathPart}/${rest}`;
}

/**
 * A link from the content in this language: "/contact" → "/nl/contact/" on the Dutch pages; other links (https:,
 * mailto:, tel:, #…) as they are.
 */
export function href(url: unknown, prefix: string): string {
  let value = String(url ?? '').trim();
  if (value.startsWith('/') && !value.startsWith('//') && prefix && value !== prefix && !value.startsWith(`${prefix}/`)) {
    value = value === '/' ? prefix : `${prefix}${value}`;
  }
  return pageHref(value);
}

export function isExternal(url: string): boolean {
  return /^https?:\/\//i.test(url);
}

/**
 * The owner's HTML (descriptions) made safe to show: no scripts, frames, forms or styles, no event attributes, no
 * javascript: links. The CMS already cleans what owners save; this is a second line, since the starter may show
 * content from any source.
 */
export function safeHtml(value: unknown): string {
  let html = text(value);
  if (!html) return '';
  if (!/<[a-z][^>]*>/i.test(html)) return `<p>${escapeHtml(html)}</p>`;
  html = html
    .replace(/<(script|style|iframe|object|embed|form|template|noscript)\b[\s\S]*?<\/\1\s*>/gi, '')
    .replace(/<\/?(script|style|iframe|object|embed|form|input|button|textarea|select|template|noscript|link|meta|base)\b[^>]*>/gi, '')
    .replace(/\son[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    .replace(/\s(href|src|xlink:href|formaction)\s*=\s*("|')\s*(javascript|vbscript|data):[^"']*\2/gi, '')
    .replace(/\s(href|src)\s*=\s*(javascript|vbscript|data):[^\s>]*/gi, '');
  return html;
}

export function escapeHtml(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

/** Items (subMenu) that are shown (active). */
export function shown<T extends Json>(items: unknown): T[] {
  return Array.isArray(items) ? (items as T[]).filter((item) => item && (!item.status || item.status === 'active')) : [];
}

/** A phone number for a tel: link. */
export function tel(value: string): string {
  return value.replace(/[^+0-9]/g, '');
}

/** The field words of the template contracts (components/sections/contracts.json, docs/TEMPLATE_GUIDE.md). */
export type Field = 'title' | 'subtitle' | 'description' | 'details' | 'image' | 'icon' | 'links' | 'facts' | 'items' | 'form';

/** Whether a section or item has content for a field word. Sample content (placeholders, Lorem ipsum) does not count. */
export function has(item: Json | null | undefined, field: string): boolean {
  if (!item) return false;
  switch (field) {
    case 'title': return !!text(item.title);
    case 'subtitle': return !!text(item.subTitle);
    case 'description': return !!plain(item.shortDesc);
    case 'details': return !!plain(item.fullDesc);
    case 'image': return !!image(item);
    case 'icon': return !!text(item.icon);
    case 'items': return shown(item.subMenu).length > 0;
    case 'form': return !!String(item.formGroup ?? '').trim();
    case 'links': return Object.values((item.linkGroups ?? {}) as Record<string, Json>).some((link) => text(link?.linkTitle) && link?.linkUrl);
    case 'facts': return Object.values((item.textGroups ?? {}) as Record<string, Json>).some((row) => text(row?.value));
    default: return false;
  }
}
