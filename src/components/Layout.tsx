import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { ReactNode } from 'react';
import { nav, site } from '@/data/content';
import { B } from '@/lib/i18n';
import LangSwitch from './LangSwitch';

type Props = {
    children: ReactNode;
    title?: string;
    description?: string;
    path?: string;
    image?: string;
};

export default function Layout({ children, title, description, path, image = '/og.jpg' }: Props) {
    const router = useRouter();
    const canonical = path || router.asPath.split('?')[0];
    const pageTitle = title ? `${title} — ${site.name}` : `${site.name} — Content Creator`;
    const pageDescription =
        description ||
        'Joyce Hayon Kim (김하연) — content creator working in video, social media and archive research. Short-form and documentary work for the National Theater of Korea, NYU Tisch Drama and independent productions in Seoul and New York.';

    const isCurrent = (href: string) => {
        if (href.startsWith('/#')) return false;
        return router.pathname === href || router.pathname.startsWith(href + '/');
    };

    return (
        <>
            <Head>
                <title>{pageTitle}</title>
                <meta name="description" content={pageDescription} />
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
                <meta name="theme-color" content="#f2f1ec" />
                <meta property="og:type" content="website" />
                <meta property="og:site_name" content={site.name} />
                <meta property="og:title" content={pageTitle} />
                <meta property="og:description" content={pageDescription} />
                <meta property="og:url" content={`${site.url}${canonical}`} />
                <meta property="og:image" content={`${site.url}${image}`} />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content={pageTitle} />
                <meta name="twitter:description" content={pageDescription} />
                <meta name="twitter:image" content={`${site.url}${image}`} />
                <link rel="canonical" href={`${site.url}${canonical}`} />
            </Head>

            <header className="site-head">
                <div className="shell head-inner">
                    <Link href="/" className="brand" aria-label="Joyce Hayon Kim — home">
                        <span>Joyce Hayon Kim</span>
                        <span className="sep">·</span>
                        <span lang="ko">김하연</span>
                    </Link>

                    <nav className="nav" aria-label="Main">
                        {nav.map((item) => (
                            <a
                                key={item.href}
                                href={item.href}
                                data-active={isCurrent(item.href) ? 'true' : undefined}
                            >
                                <B v={item.label} />
                            </a>
                        ))}
                    </nav>

                    <div className="head-actions">
                        <LangSwitch />
                        <a
                            className="head-li"
                            href={site.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            LinkedIn
                        </a>
                        <a className="head-contact" href="#contact">
                            <B v={{ en: 'Contact', ko: '연락' }} />
                        </a>
                    </div>
                </div>
            </header>

            <main>{children}</main>

            <footer className="site-foot" id="contact">
                <div className="shell">
                    <p className="foot-cta">
                        <B v={{ en: 'Let’s talk.', ko: '직접 대화 나누시죠!' }} />
                    </p>
                    <div className="foot-top">
                        <div>
                            <p className="foot-name">
                                Joyce Hayon Kim <span lang="ko" style={{ fontWeight: 400 }}>김하연</span>
                            </p>
                            <p className="foot-place">
                                <B v={site.place} /> · <B v={site.role} />
                            </p>
                        </div>
                        <div className="foot-links">
                            <a href={`mailto:${site.email}`}>{site.email}</a>
                            <a href={site.linkedin} target="_blank" rel="noopener noreferrer">
                                LinkedIn
                            </a>
                            <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer">
                                Instagram
                            </a>
                        </div>
                    </div>
                    <div className="foot-bottom">
                        <span>© 2026 Joyce Hayon Kim</span>
                        <span>
                            <a href="#top">Top ↑</a>
                        </span>
                    </div>
                </div>
            </footer>
        </>
    );
}
