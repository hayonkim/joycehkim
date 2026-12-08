'use client';

import { motion, useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';
import { applyLang, Lang, readLang } from '@/lib/lang';

/** KR / EN switch with a pill that slides between the two (shared layout animation) */
export default function LangSwitch() {
    const [lang, setLang] = useState<Lang>('en');
    const reduceMotion = useReducedMotion();

    useEffect(() => {
        setLang(readLang());
    }, []);

    const pick = (next: Lang) => {
        setLang(next);
        applyLang(next);
    };

    return (
        <div className="lang" role="group" aria-label="Language / 언어">
            {(['ko', 'en'] as const).map((code) => (
                <button
                    key={code}
                    type="button"
                    className="lang-btn"
                    onClick={() => pick(code)}
                    aria-pressed={lang === code}
                    lang={code === 'ko' ? 'ko' : undefined}
                >
                    {lang === code ? (
                        <motion.span
                            layoutId="lang-pill"
                            className="lang-pill"
                            transition={
                                reduceMotion
                                    ? { duration: 0 }
                                    : { type: 'spring', stiffness: 520, damping: 38, mass: 0.7 }
                            }
                        />
                    ) : null}
                    <span className="lang-text">{code === 'ko' ? 'KR' : 'EN'}</span>
                </button>
            ))}
        </div>
    );
}
