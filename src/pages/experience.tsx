import Layout from '@/components/Layout';
import { capabilities, experience, site } from '@/data/site';

const education = [
    {
        date: '2023 — 2026',
        role: 'BFA, Theater Studies — Honors',
        org: 'New York University, Tisch School of the Arts · New York',
        detail: 'Programme in theater studies with an emphasis on performance history, production and collaborative making. Graduating December 2026.',
    },
    {
        date: '2026 Fall',
        role: 'Exchange semester — GLOBEX',
        org: 'Yonsei University, Media & Communication · Seoul',
        detail: 'Study-away semester in Seoul, taken alongside the National Theater press corps and documentary archive work.',
    },
];

export default function Experience() {
    return (
        <Layout
            title="Experience"
            description="Experience — Joyce Hayon Kim: production and archive research, editorial and social, design and teaching. National Theater of Korea press corps, NYU Tisch Drama, EIDF2026."
            path="/experience"
        >
            <section className="section" style={{ paddingBottom: 0 }}>
                <div className="wrap">
                    <div className="rule-label">
                        <span className="mono">Experience</span>
                        <span className="mono">경력</span>
                    </div>
                    <h1
                        style={{
                            marginTop: 'clamp(28px, 4vw, 52px)',
                            fontSize: 'clamp(36px, 5.6vw, 76px)',
                            lineHeight: 1.0,
                            letterSpacing: '-0.04em',
                            fontWeight: 500,
                            maxWidth: '18ch',
                        }}
                    >
                        The production record.
                    </h1>
                    <p className="ko" style={{ marginTop: 18, color: 'var(--muted)', maxWidth: '52ch', lineHeight: 1.8 }}>
                        제작 · 리서치, 에디토리얼 · 소셜, 디자인 · 교육. 실제로 맡았던 일과 기간을 그대로 적었습니다.
                    </p>
                </div>
            </section>

            {experience.map((group) => (
                <section className="section" key={group.group} style={{ paddingBlock: 'clamp(36px, 4vw, 56px)' }}>
                    <div className="wrap">
                        <div className="rule-label" style={{ marginBottom: 8 }}>
                            <span className="mono">{group.group}</span>
                            <span className="mono">{group.groupKo}</span>
                        </div>
                        <div className="xp-list">
                            {group.items.map((item) => (
                                <div className="xp-row" key={item.role + item.org}>
                                    <span className="xp-date">{item.date}</span>
                                    <div>
                                        <h3>{item.role}</h3>
                                        <p className="xp-org">{item.org}</p>
                                    </div>
                                    <p>{item.detail}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            ))}

            <section className="section" style={{ paddingBlock: 'clamp(36px, 4vw, 56px)' }}>
                <div className="wrap">
                    <div className="rule-label" style={{ marginBottom: 8 }}>
                        <span className="mono">Education</span>
                        <span className="mono">학력</span>
                    </div>
                    <div className="xp-list">
                        {education.map((item) => (
                            <div className="xp-row" key={item.role}>
                                <span className="xp-date">{item.date}</span>
                                <div>
                                    <h3>{item.role}</h3>
                                    <p className="xp-org">{item.org}</p>
                                </div>
                                <p>{item.detail}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="section paper">
                <div className="wrap">
                    <div className="rule-label">
                        <span className="mono">Capabilities</span>
                        <span className="mono">할 수 있는 일</span>
                    </div>
                    <div className="caps-grid" style={{ marginTop: 24 }}>
                        {capabilities.map((cap) => (
                            <div className="cap" key={cap.title}>
                                <h3>{cap.title}</h3>
                                <span className="cap-ko">{cap.ko}</span>
                                <p>{cap.body}</p>
                                <ul>
                                    {cap.items.map((item) => (
                                        <li key={item}>{item}</li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                    <p className="mono" style={{ marginTop: 26, color: 'var(--muted-ink)' }}>
                        Tools — Adobe Photoshop · Illustrator · Premiere Pro · Final Cut · CapCut · Figma · Canva ·
                        Max/MSP · AI image / video / music
                    </p>
                </div>
            </section>

            <section className="contact" id="contact">
                <div className="wrap">
                    <div className="rule-label" style={{ marginBottom: 40 }}>
                        <span className="mono">Contact</span>
                        <span className="mono">연락</span>
                    </div>
                    <div className="contact-grid">
                        <div>
                            <h2>
                                Full CV on <em>request</em>.
                            </h2>
                            <p className="contact-ko ko">
                                이력서와 상세 포트폴리오(PDF)는 메일로 요청해 주시면 바로 보내드립니다.
                            </p>
                        </div>
                        <div>
                            <a className="mail-link" href={`mailto:${site.email}`}>
                                {site.email}
                            </a>
                            <p className="contact-aside mono" style={{ marginTop: 22 }}>
                                {site.location}
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </Layout>
    );
}
