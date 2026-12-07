/** The website's colours and fonts (settings: colorScheme, fontTheme, headingFontTheme) as CSS variables. */
import type { Json } from './types';

const CSS_VALUE = /^[#(),.%\w\s'"-]{1,200}$/;
const value = (input: unknown, fallback: string) => {
  const text = String(input ?? '').trim();
  return text && CSS_VALUE.test(text) && !/[;{}<>]/.test(text) ? text : fallback;
};

/** The :root rule with the website's colours and fonts. */
export function themeCss(settings: Json): string {
  const c = settings.colorScheme ?? {};
  const font = settings.fontTheme ?? {};
  const heading = settings.headingFontTheme ?? font;
  return `:root {
  --primary: ${value(c.primary, '#0f172a')};
  --secondary: ${value(c.secondary, '#64748b')};
  --accent: ${value(c.accent, '#6366f1')};
  --warning: ${value(c.warning, '#d97706')};
  --success: ${value(c.success, '#10b981')};
  --error: ${value(c.error, '#dc2626')};
  --neutral: ${value(c.neutralGray, '#64748b')};
  --font-body: ${value(font.family, 'system-ui, sans-serif')};
  --font-heading: ${value(heading.family, value(font.family, 'system-ui, sans-serif'))};
  --size-scale: ${value(font.sizeScale, '1')};
}`;
}

/** The Google Fonts stylesheets of the website's fonts (only fonts.googleapis.com). */
export function fontUrls(settings: Json): string[] {
  const font = settings.fontTheme ?? {};
  const heading = settings.headingFontTheme ?? font;
  return [...new Set([font.fontWebUrl, heading.fontWebUrl])]
    .filter((url): url is string => typeof url === 'string' && url.startsWith('https://fonts.googleapis.com/'));
}
