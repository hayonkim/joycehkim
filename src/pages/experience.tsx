import Layout from '@/components/Layout';
import Reveal from '@/components/Reveal';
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
                        <B v={{ en: 'What I have made, and where.', ko: '지금까지 한 일' }} />
                    </h1>
                    <p className="exp-intro">
                        <B
                            v={{
                                en: 'Production and archive research, then editorial and social, then design and teaching. Newest first; the percentages are my share of each piece.',
                                ko: '제작과 아카이브 리서치, 에디토리얼과 소셜, 디자인과 교육 순으로 최근 것부터 정리했습니다. 퍼센트는 제가 맡은 몫입니다.'
                            }}
                        />
                    </p>
                </header>

                {experience.map((group) => (
                    <Reveal key={group.group.en}>
                        <section className="exp-group">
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
                    </Reveal>
                ))}
            </div>
        </Layout>
    );
}
