import { useLanguage } from '../i18n/LanguageContext';

/**
 * Isolates embedded Latin brand names, numbers, prices, and symbols (+, &, -, /)
 * inside Arabic RTL text so the browser Unicode BiDi algorithm never reverses them.
 */
const LTR_TOKEN_REGEX =
  /(\/?[+\-]?\d+(?:[\s.,–\-/:]+\d+)*%?(?:\s*[A-Za-z]+)?|[A-Za-z][A-Za-z0-9]*(?:[\s.+&/:@#–\-]+[A-Za-z0-9%+]+)*[+]?)/g;

export function BidiText({ text }: { text: string }) {
  const { lang } = useLanguage();
  if (lang !== 'ar') return <>{text}</>;

  const parts: Array<{ value: string; isLtr: boolean }> = [];
  let lastIdx = 0;

  for (const match of text.matchAll(LTR_TOKEN_REGEX)) {
    const idx = match.index ?? 0;
    if (idx > lastIdx) {
      parts.push({ value: text.slice(lastIdx, idx), isLtr: false });
    }
    parts.push({ value: match[0], isLtr: true });
    lastIdx = idx + match[0].length;
  }

  if (lastIdx < text.length) {
    parts.push({ value: text.slice(lastIdx), isLtr: false });
  }

  return (
    <>
      {parts.map((part, i) =>
        part.isLtr ? (
          <span key={i} dir="ltr" className="bidi-ltr">
            {part.value}
          </span>
        ) : (
          <span key={i}>{part.value}</span>
        )
      )}
    </>
  );
}
