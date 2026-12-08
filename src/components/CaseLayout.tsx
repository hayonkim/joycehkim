import Link from 'next/link';
import { ReactNode } from 'react';
import Layout from './Layout';

export type CaseMeta = { label: string; value: string };

type Props = {
    index: string;
    kicker: string;
    title: string;
    ko: string;
    meta: CaseMeta[];
    children: ReactNode;
    next?: { title: string; href: string; label?: string };
    description?: string;
    image?: string;
};

export default function CaseLayout({ index, kicker, title, ko, meta, children, next, description, image }: Props) {
    return (
        <Layout
            title={title}
            description={description}
            image={image}
        >
            <div className="wrap case-head">
                <div className="case-kicker">
                    <Link href="/#work" className="mono" style={{ color: 'var(--paper)' }}>
                        ← All work
                    </Link>
                    <span className="mono" aria-hidden="true">
                        /
                    </span>
                    <span className="mono">
                        Project {index} — {kicker}
                    </span>
                </div>

                <h1>{title}</h1>
                <p className="case-ko ko">{ko}</p>

                <dl className="case-meta">
                    {meta.map((item) => (
                        <div key={item.label}>
                            <dt className="mono">{item.label}</dt>
                            <dd>{item.value}</dd>
                        </div>
                    ))}
                </dl>
            </div>

            <div className="wrap">{children}</div>

            {next && (
                <div className="wrap">
                    <Link href={next.href} className="next-case">
                        <div>
                            <span className="mono">{next.label || 'Next project'}</span>
                            <h3>{next.title}</h3>
                        </div>
                        <span className="arrow" aria-hidden="true">
                            →
                        </span>
                    </Link>
                </div>
            )}
        </Layout>
    );
}

export function CaseSection({
    title,
    ko,
    children,
    id,
}: {
    title: string;
    ko?: string;
    children: ReactNode;
    id?: string;
}) {
    return (
        <section className="case-section" id={id}>
            <h2>
                {title}
                {ko && <span className="ko-sub ko">{ko}</span>}
            </h2>
            <div className="body">{children}</div>
        </section>
    );
}
