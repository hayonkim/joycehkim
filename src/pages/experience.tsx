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
                        <B v={{ en: 'What I have made, and when.', ko: '무엇을, 언제 만들었나.' }} />
                    </h1>
                    <p className="exp-intro">
                        <B
                            v={{
                                en: 'Production, archive research, editorial and social — newest first. Percentages are the share of each piece I was responsible for.',
                                ko: '제작, 아카이브 리서치, 에디토리얼, 소셜 — 최근 순. 퍼센트는 각 작업에서 맡은 몫입니다.'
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
                            <span className="label mono">{String(group.entries.length).padStart(2, '0')}</span>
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
