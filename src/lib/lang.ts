export type Lang = 'en' | 'ko';

const KEY = 'jhkim-lang';

export function readLang(): Lang {
    if (typeof document === 'undefined') return 'en';
    return document.documentElement.dataset.lang === 'ko' ? 'ko' : 'en';
}

export function applyLang(next: Lang) {
    document.documentElement.dataset.lang = next;
    try {
        window.localStorage.setItem(KEY, next);
    } catch {
        /* storage unavailable — the switch still works for this page */
    }
}

export function toggleLang() {
    applyLang(readLang() === 'ko' ? 'en' : 'ko');
}
