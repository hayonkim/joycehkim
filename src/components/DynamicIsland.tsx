'use client';

import { useRouter } from 'next/router';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { nav, site } from '@/data/content';
import { toggleLang } from '@/lib/lang';
import { B } from '@/lib/i18n';
import LangSwitch from './LangSwitch';

/**
 * A Dynamic Island for the portfolio: one dark pill that morphs open into the
 * navigation. Following the Cult UI / Motion pattern — a shell that animates
 * its own width and height between a compact status bar and an expanded panel,
 * with each state's content cross-fading inside it.
 */

const COMPACT_W = 252;
const EXPANDED_MAX = 344;

const SPRING = { type: 'spring', stiffness: 430, damping: 36, mass: 0.9 } as const;
const FADE = { duration: 0.2, ease: [0.22, 0.61, 0.36, 1] } as const;

const sectionLabel = (pathname: string) => {
    if (pathname === '/about') return { en: 'About', ko: '소개' };
    if (pathname === '/experience') return { en: 'Experience', ko: '경력' };
    return { en: 'Work', ko: '작업' };
};

export default function DynamicIsland() {
    const router = useRouter();
    const pathname = router.pathname || '/';
    const [open, setOpen] = useState(false);
    const [expandedW, setExpandedW] = useState(EXPANDED_MAX);
    const reduceMotion = useReducedMotion();
    const shellRef = useRef<HTMLDivElement>(null);
    const triggerRef = useRef<HTMLButtonElement>(null);
    const closeRef = useRef<HTMLButtonElement>(null);

    const section = sectionLabel(pathname);
    const isCurrent = (href: string) => {
        if (href.startsWith('/#')) return false;
        return pathname === href || pathname.startsWith(href + '/');
    };

    useEffect(() => {
        const measure = () => setExpandedW(Math.min(EXPANDED_MAX, window.innerWidth - 24));
        measure();
        window.addEventListener('resize', measure);
        return () => window.removeEventListener('resize', measure);
    }, []);

    const close = useCallback(() => {
        setOpen(false);
        /* the compact bar is back on screen after the morph; return focus to it */
        window.setTimeout(() => triggerRef.current?.focus({ preventScroll: true }), 180);
    }, []);

    /* opening moves focus into the panel, closing hands it back */
    useEffect(() => {
        if (!open) return;
        const t = window.setTimeout(() => closeRef.current?.focus({ preventScroll: true }), 180);
        return () => window.clearTimeout(t);
    }, [open]);

    useEffect(() => {
        if (!open) return;
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') close();
        };
        const onPointer = (e: PointerEvent) => {
            if (shellRef.current && !shellRef.current.contains(e.target as Node)) setOpen(false);
        };
        document.addEventListener('keydown', onKey);
        document.addEventListener('pointerdown', onPointer);
        return () => {
            document.removeEventListener('keydown', onKey);
            document.removeEventListener('pointerdown', onPointer);
        };
    }, [open, close]);

    /* a new page closes the island */
    useEffect(() => {
        setOpen(false);
    }, [pathname]);

    return (
        <>
            <div className="island-veil" aria-hidden="true" />
            <AnimatePresence>
                {open ? (
                    <motion.div
                        className="island-scrim"
                        aria-hidden="true"
                        initial={reduceMotion ? false : { opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={reduceMotion ? undefined : { opacity: 0 }}
                        transition={{ duration: 0.25, ease: [0.22, 0.61, 0.36, 1] }}
                    />
                ) : null}
            </AnimatePresence>
            <div className="island-dock">
                <motion.div
                    ref={shellRef}
                    className="island"
                    data-open={open ? 'true' : 'false'}
                    initial={false}
                    animate={{
                        width: open ? expandedW : COMPACT_W,
                        height: open ? 'auto' : 46,
                        borderRadius: open ? 24 : 23
                    }}
                    transition={reduceMotion ? { duration: 0 } : SPRING}
                >
                    <AnimatePresence mode="popLayout" initial={false}>
                        {open ? (
                            <motion.div
                                key="panel"
                                id="island-panel"
                                className="island-panel"
                                style={{ width: expandedW }}
                                initial={reduceMotion ? false : { opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={reduceMotion ? undefined : { opacity: 0 }}
                                transition={FADE}
                            >
                                <div className="ip-head">
                                    <span className="ip-label">
                                        <B v={{ en: '( Menu )', ko: '( 메뉴 )' }} />
                                    </span>
                                    <button
                                        ref={closeRef}
                                        className="ip-close"
                                        type="button"
                                        onClick={close}
                                        aria-label="Close menu"
                                    >
                                        <span aria-hidden="true">×</span>
                                    </button>
                                </div>

                                <nav className="ip-nav" aria-label="Main">
                                    {nav.map((item, i) => (
                                        <motion.a
                                            key={item.href}
                                            href={item.href}
                                            className="ip-link"
                                            data-active={isCurrent(item.href) ? 'true' : undefined}
                                            onClick={() => setOpen(false)}
                                            initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{
                                                duration: 0.32,
                                                delay: 0.06 + i * 0.045,
                                                ease: [0.22, 0.61, 0.36, 1]
                                            }}
                                        >
                                            <span className="ip-num mono">{String(i + 1).padStart(2, '0')}</span>
                                            <span className="ip-name">
                                                <B v={item.label} />
                                            </span>
                                            <span className="ip-arrow" aria-hidden="true">
                                                ↗
                                            </span>
                                        </motion.a>
                                    ))}
                                </nav>

                                <div className="ip-foot">
                                    <div className="ip-links">
                                        <a href={site.linkedin} target="_blank" rel="noopener noreferrer">
                                            LinkedIn <span aria-hidden="true">↗</span>
                                        </a>
                                        <a href={`mailto:${site.email}`}>{site.email}</a>
                                    </div>
                                    <LangSwitch />
                                </div>
                            </motion.div>
                        ) : (
                            <motion.div
                                key="compact"
                                className="island-compact"
                                style={{ width: COMPACT_W }}
                                initial={reduceMotion ? false : { opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={reduceMotion ? undefined : { opacity: 0 }}
                                transition={FADE}
                            >
                                <button
                                    ref={triggerRef}
                                    type="button"
                                    className="ic-main"
                                    onClick={() => setOpen(true)}
                                    aria-expanded={open}
                                    aria-controls="island-panel"
                                >
                                    <span className="ic-dot" aria-hidden="true" />
                                    <span className="ic-name">{site.name}</span>
                                    <span className="ic-sep" aria-hidden="true">
                                        ·
                                    </span>
                                    <span className="ic-section">
                                        <B v={section} />
                                    </span>
                                </button>
                                <span className="ic-rule" aria-hidden="true" />
                                <button
                                    type="button"
                                    className="ic-lang"
                                    aria-label="Switch language / 언어 전환"
                                    onClick={toggleLang}
                                >
                                    {/* CSS shows whichever language is active */}
                                    <span className="t-en">EN</span>
                                    <span className="t-ko" lang="ko">
                                        KR
                                    </span>
                                </button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </motion.div>
            </div>
        </>
    );
}

export function IslandSpacer() {
    return <div className="island-spacer" aria-hidden="true" />;
}
