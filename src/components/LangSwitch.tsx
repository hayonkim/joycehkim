import { useEffect, useState } from 'react';

type Lang = 'en' | 'ko';

const KEY = 'jhkim-lang';

export default function LangSwitch() {
    const [lang, setLang] = useState<Lang>('en');

    useEffect(() => {
        const current = document.documentElement.dataset.lang;
        if (current === 'ko' || current === 'en') setLang(current);
    }, []);

    const pick = (next: Lang) => {
        setLang(next);
        document.documentElement.dataset.lang = next;
        try {
            window.localStorage.setItem(KEY, next);
        } catch {
            /* storage unavailable — the switch still works for this page */
        }
    };

    return (
        <div className="lang" role="group" aria-label="Language / 언어">
            <button type="button" onClick={() => pick('ko')} aria-pressed={lang === 'ko'} lang="ko">
                KR
            </button>
            <span aria-hidden="true">/</span>
            <button type="button" onClick={() => pick('en')} aria-pressed={lang === 'en'}>
                EN
            </button>
        </div>
    );
}
