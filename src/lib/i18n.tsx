import type { Bi } from '@/data/content';

/**
 * Prints a bilingual string. The active language is set on <html data-lang="…">,
 * so switching languages is instant and needs no client state or re-render.
 * Add the `alt` class to a wrapper to show the *other* language instead (a subtitle).
 */
export function B({ v }: { v: Bi }) {
    return (
        <>
            <span className="t-en">{v.en}</span>
            <span className="t-ko" lang="ko">
                {v.ko}
            </span>
        </>
    );
}

export const other = (v: Bi, lang: 'en' | 'ko') => (lang === 'en' ? v.ko : v.en);
