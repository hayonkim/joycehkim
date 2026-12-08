import Layout from '@/components/Layout';
import { experience } from '@/data/content';
import { B } from '@/lib/i18n';

export default function Experience() {
    return (
        <Layout
            title="Experience"
            description="Production, archival research, editorial and social work — Joyce Hayon Kim (김하연): The Dance, Walking into Nostalgia, Blue Blind, National Theater of Korea, NYU Tisch Drama."
        >
            <div className="shell page-fade">
                <header className="exp-head">
                    <p className="label">
                        <B v={{ en: '( Experience )', ko: '( 경력 )' }} />
                    </p>
                    <h1 className="exp-title">
                        <B v={{ en: 'What I have made, and when.', ko: '무엇을, 언제 만들었나' }} />
                    </h1>
                    <p className="exp-intro">
                        <B
                            v={{
                                en: 'Production, archive research, editorial and social, newest first. The percentages are my share of each piece.',
                                ko: '제작과 아카이브 리서치, 에디토리얼, 소셜. 최근 순입니다. 퍼센트는 제가 맡은 몫입니다.'
                            }}
                        />
                    </p>
                </header>

                {experience.map((group) => (
                    <section className="exp-group" key={group.group.en}>
                        <div className="exp-group-head">
                            <span className="label">
                                <B v={group.group} />
                            </span>
                        </div>
                        {group.entries.map((e) => (
                            <div className="exp-row" key={e.role.en + e.date}>
                                <span className="exp-date mono">{e.date}</span>
                                <div>
                                    <h2 className="exp-role">
                                        <B v={e.role} />
                                    </h2>
                                    <p className="exp-org">
                                        <B v={e.org} />
                                    </p>
                                    {e.note ? (
                                        <span className="exp-note mono">
                                            <B v={e.note} />
                                        </span>
                                    ) : null}
                                    {e.links && e.links.length > 0 ? (
                                        <span className="exp-links">
                                            {e.links.map((l) => (
                                                <a
                                                    key={l.href}
                                                    href={l.href}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                >
                                                    <B v={l.label} /> ↗
                                                </a>
                                            ))}
                                        </span>
                                    ) : null}
                                </div>
                                <p className="exp-detail">
                                    <B v={e.detail} />
                                </p>
                            </div>
                        ))}
                    </section>
                ))}
            </div>
        </Layout>
    );
}
