import Layout from '@/components/Layout';
import Reveal from '@/components/Reveal';
import { about, site, strengths } from '@/data/content';
import { B } from '@/lib/i18n';

export default function About() {
    return (
        <Layout
            title="About"
            description="Joyce Hayon Kim (김하연) — content creator, NYU Tisch Theatre Studies. Video, social media and archive research in Seoul and New York."
        >
            <div className="shell page-fade">
                <header className="about-head">
                    <p className="label">
                        <B v={about.label} />
                    </p>
                    <h1 className="about-statement">
                        <B v={about.statement} />
                    </h1>
                </header>

                <Reveal>
                    <div className="about-grid">
                        <img
                            className="about-portrait"
                            src="/images/portrait.webp"
                            alt={about.portraitAlt.en}
                            width={600}
                            height={750}
                        />
                        <div className="about-prose">
                            {about.paragraphs.map((p) => (
                                <p key={p.en}>
                                    <B v={p} />
                                </p>
                            ))}
                        </div>
                    </div>
                </Reveal>

                <Reveal>
                    <div className="strengths">
                        {strengths.map((s) => (
                            <div className="strength" key={s.title.en}>
                                <h2>
                                    <B v={s.title} />
                                </h2>
                                <p className="strength-line">
                                    <B v={s.line} />
                                </p>
                                <p className="strength-detail">
                                    <B v={s.detail} />
                                </p>
                            </div>
                        ))}
                    </div>
                </Reveal>

                <Reveal>
                    <dl className="facts">
                        <div className="fact">
                            <dt>
                                <B v={{ en: 'Education', ko: '학력' }} />
                            </dt>
                            <dd>
                                {about.education.map((e) => (
                                    <div className="edu-row" key={e.title.en}>
                                        <span className="y">{e.year}</span>
                                        <span>
                                            <span className="t">
                                                <B v={e.title} />
                                            </span>
                                            <span className="b" style={{ display: 'block' }}>
                                                <B v={e.body} />
                                            </span>
                                        </span>
                                    </div>
                                ))}
                            </dd>
                        </div>
                        <div className="fact">
                            <dt>
                                <B v={{ en: 'Tools', ko: '툴' }} />
                            </dt>
                            <dd>{about.tools}</dd>
                        </div>
                        <div className="fact">
                            <dt>
                                <B v={{ en: 'Languages', ko: '언어' }} />
                            </dt>
                            <dd>
                                <B v={about.languages} />
                            </dd>
                        </div>
                        <div className="fact">
                            <dt>
                                <B v={{ en: 'Elsewhere', ko: '링크' }} />
                            </dt>
                            <dd>
                                <a className="text-link" href={site.linkedin} target="_blank" rel="noopener noreferrer">
                                    LinkedIn ↗
                                </a>
                                <a
                                    className="text-link"
                                    href={site.instagramUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    style={{ marginLeft: 18 }}
                                >
                                    Instagram ↗
                                </a>
                                <a className="text-link" href={`mailto:${site.email}`} style={{ marginLeft: 18 }}>
                                    {site.email}
                                </a>
                            </dd>
                        </div>
                    </dl>
                </Reveal>
            </div>
        </Layout>
    );
}
