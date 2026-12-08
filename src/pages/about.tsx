import Link from 'next/link';
import Layout from '@/components/Layout';
import { site } from '@/data/site';

const principles = [
    {
        n: '01',
        title: 'Research first, then taste',
        ko: '리서치가 먼저, 그다음 감각',
        body: 'Before a single image is generated I want the facts, the references and the constraint. It is the same whether the subject is a church archive or a fictional factory: the design only holds if the research does.',
    },
    {
        n: '02',
        title: 'Lock one reference, then scale',
        ko: '기준을 하나 고정하고 확장하기',
        body: 'A style paragraph alone drifts. One strong reference image — a key visual, a character sheet, a spec sheet — keeps a whole range consistent, from a city edition to episode twelve.',
    },
    {
        n: '03',
        title: 'Say what is generated',
        ko: '생성한 것은 밝히기',
        body: 'AI is a production tool, not a shortcut around credit. Generated images, motion and music are labelled, and no real person’s likeness or brand is borrowed to sell the work.',
    },
];

export default function About() {
    return (
        <Layout
            title="About"
            description="Joyce Hayon Kim (김하연) — marketing, creative production and AI content planning. NYU Tisch BFA, Theater Studies. Based in Seoul and New York."
            path="/about"
        >
            <section className="section" style={{ paddingBottom: 0 }}>
                <div className="wrap">
                    <div className="rule-label">
                        <span className="mono">About</span>
                        <span className="mono">소개</span>
                    </div>

                    <div className="hero-grid" style={{ marginTop: 'clamp(28px, 4vw, 56px)' }}>
                        <div>
                            <h1
                                style={{
                                    fontSize: 'clamp(36px, 5.6vw, 76px)',
                                    lineHeight: 1.0,
                                    letterSpacing: '-0.04em',
                                    fontWeight: 500,
                                    textTransform: 'none',
                                    maxWidth: '16ch',
                                }}
                            >
                                A generalist by <span style={{ fontFamily: 'Instrument Serif, serif', fontStyle: 'italic' }}>design</span>.
                            </h1>
                            <p className="ko" style={{ marginTop: 20, color: 'var(--muted)', maxWidth: '46ch', lineHeight: 1.8 }}>
                                기획하고, 만들고, 찾아냅니다. 연극에서 시작해 이미지와 영상, 아카이브, 그리고 AI 제작
                                방식으로 같은 질문을 옮겨 왔습니다 — 무엇이 사람을 움직이는가.
                            </p>

                            <div className="about-copy" style={{ marginTop: 'clamp(28px, 4vw, 44px)' }}>
                                <p>
                                    I’m Joyce Hayon Kim — 김하연 — finishing a BFA in Theater Studies at NYU Tisch.
                                    I work where marketing meets making: concept and art direction, shooting and
                                    editing, archive research, and AI-assisted production.
                                </p>
                                <p>
                                    That mix is deliberate. A campaign needs someone who can write the concept and
                                    also build the package; a documentary needs someone who can find the footage and
                                    also sit through the edit; an AI project needs someone who can direct the tool
                                    like a designer rather than a button. I’ve done each of these on real
                                    productions, and I like being the person who can carry a piece across all four.
                                </p>
                                <p>
                                    Right now I’m in Seoul on exchange from NYU, covering performances for the
                                    National Theater of Korea’s youth press corps and keeping archive research moving
                                    for a New York documentary — while building AI content projects of my own.
                                </p>
                            </div>
                        </div>

                        <figure className="hero-portrait">
                            <div className="frame">
                                <img
                                    src="/images/profile.webp"
                                    alt="Studio portrait of Joyce Hayon Kim"
                                    width={1000}
                                    height={1333}
                                />
                            </div>
                            <figcaption>
                                <span className="mono">김하연 — studio portrait</span>
                                <span className="mono">2026</span>
                            </figcaption>
                        </figure>
                    </div>
                </div>
            </section>

            <section className="section">
                <div className="wrap">
                    <div className="rule-label" style={{ marginBottom: 28 }}>
                        <span className="mono">At a glance</span>
                        <span className="mono">한눈에</span>
                    </div>
                    <dl className="case-meta" style={{ marginTop: 0 }}>
                        <div>
                            <dt className="mono">Based in</dt>
                            <dd>
                                Seoul / New York
                                <br />
                                <span style={{ color: 'var(--muted)', fontSize: 12.5 }}>연세대 교환 · 2026 가을학기</span>
                            </dd>
                        </div>
                        <div>
                            <dt className="mono">Languages</dt>
                            <dd>
                                Korean (native)
                                <br />
                                English (fluent)
                            </dd>
                        </div>
                        <div>
                            <dt className="mono">Education</dt>
                            <dd>
                                NYU Tisch, BFA 2026
                                <br />
                                <span style={{ color: 'var(--muted)', fontSize: 12.5 }}>
                                    Theater Studies, Honors
                                </span>
                            </dd>
                        </div>
                        <div>
                            <dt className="mono">Open to</dt>
                            <dd>
                                Marketing · Content · Production
                                <br />
                                <span style={{ color: 'var(--muted)', fontSize: 12.5 }}>2026.12 졸업 예정</span>
                            </dd>
                        </div>
                    </dl>
                </div>
            </section>

            <section className="section paper">
                <div className="wrap">
                    <div className="rule-label">
                        <span className="mono">How I work</span>
                        <span className="mono">일하는 방식</span>
                    </div>
                    <div className="section-head" style={{ paddingTop: 34 }}>
                        <h2>
                            Three rules
                            <br />
                            I keep.
                        </h2>
                        <p className="ko-line ko">
                            도구가 바뀌어도 기준은 그대로입니다. 리서치, 일관성, 그리고 만든 것에 대한 정직함.
                        </p>
                    </div>

                    <div className="field-grid">
                        {principles.map((p) => (
                            <div className="field-row" key={p.n}>
                                <span className="mono" style={{ color: 'var(--muted-ink)' }}>
                                    {p.n}
                                </span>
                                <h3>
                                    {p.title}
                                    <span
                                        className="ko"
                                        style={{ display: 'block', fontSize: 12, color: 'var(--muted-ink)', marginTop: 4, fontWeight: 400 }}
                                    >
                                        {p.ko}
                                    </span>
                                </h3>
                                <p>{p.body}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="section">
                <div className="wrap">
                    <div className="rule-label" style={{ marginBottom: 32 }}>
                        <span className="mono">Next</span>
                        <span className="mono">더 보기</span>
                    </div>
                    <div className="about-strip">
                        <p className="lead">The work is the argument. Start with the four projects, then the record.</p>
                        <div className="about-copy">
                            <p>
                                Selected work covers AI content, documentary production and archive research. The
                                experience page has the full production record — press corps, festival, stage and
                                social — plus education.
                            </p>
                            <div style={{ display: 'flex', gap: 28, flexWrap: 'wrap' }}>
                                <Link href="/#work" className="text-link">
                                    Selected work ↗
                                </Link>
                                <Link href="/experience" className="text-link">
                                    Experience ↗
                                </Link>
                            </div>
                        </div>
                    </div>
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
                                Say <em>hello</em>.
                            </h2>
                            <p className="contact-ko ko">
                                채용 · 협업 · 프로젝트 문의 모두 메일로 연락 주세요. 포트폴리오와 CV는 요청하시면 바로
                                보내드립니다.
                            </p>
                        </div>
                        <div>
                            <a className="mail-link" href={`mailto:${site.email}`}>
                                {site.email}
                            </a>
                            <p className="contact-aside mono" style={{ marginTop: 22 }}>
                                {site.location}
                                <br />
                                CV available on request
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </Layout>
    );
}
