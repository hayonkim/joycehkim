import Link from 'next/link';
import Layout from '@/components/Layout';
import { hero, projects } from '@/data/content';
import { B } from '@/lib/i18n';

export default function Home() {
    return (
        <Layout>
            <section className="hero shell page-fade">
                <div className="hero-figure">
                    <img
                        className="hero-portrait"
                        src="/images/portrait.webp"
                        width={600}
                        height={750}
                        alt="Joyce Hayon Kim, photographed in Seoul"
                    />
                </div>
                <div className="hero-foot">
                    <p className="statement">
                        <B v={hero.statement[0]} />
                        <B v={hero.statement[1]} />
                    </p>
                    <p className="hero-label label">
                        <B v={hero.label} />
                    </p>
                </div>
            </section>

            <section className="work shell" id="work">
                <div className="work-head">
                    <span className="label">
                        <B v={{ en: '( Selected work )', ko: '( 작업 )' }} />
                    </span>
                    <span className="label">
                        <B v={{ en: '2025 — 2026', ko: '2025 — 2026' }} />
                    </span>
                </div>

                <div className="work-list">
                    {projects.map((p) => (
                        <article className="work-item" key={p.slug}>
                            <div className={`work-frame frame--${p.coverRatio}`}>
                                <Link
                                    href={`/work/${p.slug}/`}
                                    className="work-media"
                                    aria-label={p.title.en}
                                >
                                    <img src={p.cover} alt={p.coverAlt.en} loading="lazy" />
                                </Link>
                                <div className="work-cap">
                                    <div className="row">
                                        <span className="work-idx mono">{p.index}</span>
                                        <h3 className="work-title">
                                            <Link href={`/work/${p.slug}/`}>
                                                <B v={p.title} />
                                            </Link>
                                        </h3>
                                        <span className="work-role">
                                            <B v={p.roleLine} /> · {p.year}
                                        </span>
                                    </div>
                                    <p className="work-sum">
                                        <B v={p.summary} />
                                    </p>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </section>
        </Layout>
    );
}
