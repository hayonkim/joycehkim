import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { ReactNode } from 'react';
import { site } from '@/data/site';

type Props = {
    children: ReactNode;
    title?: string;
    description?: string;
    path?: string;
    image?: string;
};

const navItems = [
    { label: 'Work', href: '/#work' },
    { label: 'About', href: '/about' },
    { label: 'Experience', href: '/experience' },
];

export default function Layout({ children, title, description, path, image = '/og.jpg' }: Props) {
    const router = useRouter();
    const canonicalPath = path || router.asPath.split('?')[0];
    const pageTitle = title ? `${title} — ${site.name}` : `${site.name} — Marketing · Creative Production · AI Content`;
    const pageDescription =
        description ||
        'Joyce Hayon Kim (김하연) — marketing, creative production and AI content planning. Portfolio: fandom MD packaging, AI history shorts, documentary production and archive research.';

    return (
        <>
            <Head>
                <title>{pageTitle}</title>
                <meta name="description" content={pageDescription} />
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
                <meta property="og:type" content="website" />
                <meta property="og:site_name" content={site.name} />
                <meta property="og:title" content={pageTitle} />
                <meta property="og:description" content={pageDescription} />
                <meta property="og:url" content={`${site.url}${canonicalPath}`} />
                <meta property="og:image" content={`${site.url}${image}`} />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content={pageTitle} />
                <meta name="twitter:description" content={pageDescription} />
                <meta name="twitter:image" content={`${site.url}${image}`} />
                <meta name="theme-color" content="#141414" />
            </Head>

            <header className="topbar">
                <div className="wrap topbar-inner">
                    <Link href="/" className="brand" aria-label="Joyce Hayon Kim — home">
                        <span>Joyce Hayon Kim</span>
                        <span className="brand-ko">김하연</span>
                    </Link>
                    <nav className="nav" aria-label="Main">
                        {navItems.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                data-active={router.pathname === item.href ? 'true' : undefined}
                            >
                                {item.label}
                            </Link>
                        ))}
                        <a className="nav-contact" href={`mailto:${site.email}`}>
                            Contact
                        </a>
                    </nav>
                </div>
            </header>

            <main>{children}</main>

            <footer className="footer">
                <div className="wrap footer-inner">
                    <p className="mono">© 2026 Joyce Hayon Kim — Seoul / New York</p>
                    <div className="footer-links">
                        <Link href="/#work">Work</Link>
                        <Link href="/about">About</Link>
                        <Link href="/experience">Experience</Link>
                        <a href={`mailto:${site.email}`}>{site.email}</a>
                    </div>
                </div>
            </footer>
        </>
    );
}
