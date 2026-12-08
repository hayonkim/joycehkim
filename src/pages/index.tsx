import Link from 'next/link';
import Layout from '@/components/Layout';
import Reveal from '@/components/Reveal';
import { hero, projects, strengths } from '@/data/content';
import { B } from '@/lib/i18n';

export default function Home() {
    return (
        <Layout>
            <section className="hero shell page-fade">
                <div className="hero-top">
                    <div className="hero-text">
                        <p className="hero-kicker label">
                            <B v={hero.kicker} />
                        </p>
                        <h1 className="statement">
                            <B v={hero.statement[0]} />
                            <B v={hero.statement[1]} />
                        </h1>
                        <p className="hero-label label">
                            <B v={hero.label} />
                        </p>
                    </div>
                    <div className="hero-figure">
                        <img
                            className="hero-portrait"
                            src="/images/portrait.webp"
                            width={600}
                            height={750}
                            alt="Joyce Hayon Kim, photographed in Seoul"
                        />
                    </div>
                </div>

                <Reveal delay={0.12}>
                    <ul className="strength-strip">
                        {strengths.map((s) => (
                            <li key={s.title.en}>
                                <span className="ss-title">
                                    <B v={s.title} />
                                </span>
                                <span className="ss-line">
                                    <B v={s.line} />
                                </span>
                            </li>
                        ))}
                    </ul>
                </Reveal>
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
                        <Reveal key={p.slug} className="work-item-wrap">
                            <article className="work-item">
                                <div className={`work-frame frame--${p.coverRatio}`}>
                                    <Link href={`/work/${p.slug}/`} className="work-media" aria-label={p.title.en}>
                                        <img src={p.cover} alt={p.coverAlt.en} loading="lazy" />
                                        <span className="work-cta" aria-hidden="true">
                                            <B v={{ en: 'View', ko: '보기' }} />
                                            <span>↗</span>
                                        </span>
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
                                                <B v={p.roleLine} />
                                            </span>
                                        </div>
                                        <ul className="work-facts">
                                            {p.facts.map((f, i) => (
                                                <li key={f.en}>
                                                    {i > 0 ? (
                                                        <span className="fact-sep" aria-hidden="true">
                                                            ·
                                                        </span>
                                                    ) : null}
                                                    <B v={f} />
                                                </li>
                                            ))}
                                        </ul>
                                        <p className="work-sum">
                                            <B v={p.summary} />
                                        </p>
                                    </div>
                                </div>
                            </article>
                        </Reveal>
                    ))}
                </div>
            </section>
        </Layout>
    );
}
