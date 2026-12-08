import Link from 'next/link';
import Layout from '@/components/Layout';
import WorkCard from '@/components/WorkCard';
import { capabilities, projects, site } from '@/data/site';

const marqueeWords = [
    'Marketing',
    'Creative Production',
    'Archive Research',
    'AI Content',
    'Packaging & Art Direction',
    'Documentary',
    'Social & Editorial',
];

export default function Home() {
    return (
        <Layout path="/">
            <section className="hero">
                <div className="wrap">
                    <div className="hero-grid">
                        <div>
                            <div className="hero-eyebrow">
                                <span className="dot" aria-hidden="true" />
                                <span className="mono">Portfolio — 2026</span>
                                <span className="mono" style={{ marginLeft: 'auto' }}>
                                    Seoul / New York
                                </span>
                            </div>

                            <h1>
                                Joyce
                                <br />
                                Hayon <span className="thin">Kim</span>
                            </h1>

                            <p className="hero-role">
                                Marketing &amp; Creative Production
                                <span className="ko-block ko">마케팅 · 크리에이티브 프로덕션 · AI 콘텐츠 기획</span>
                            </p>

                            <p className="hero-lede">
                                I plan and produce the things a story needs in order to reach people: the concept,
                                the package, the film, and the channel that carries it.
                            </p>
                            <p className="hero-lede">
                                Trained in theater at NYU Tisch, I now work across documentary production, archival
                                research, and AI-assisted image, video and sound — most recently a fandom MD package
                                and an AI history shorts channel of my own.
                            </p>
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

                    <dl className="hero-facts">
                        <div>
                            <dt className="mono">Based in</dt>
                            <dd>
                                Seoul / New York
                                <span className="ko">연세대 교환 · 2026 가을학기</span>
                            </dd>
                        </div>
                        <div>
                            <dt className="mono">Education</dt>
                            <dd>
                                NYU Tisch, BFA ’26
                                <span>Theater Studies, Honors</span>
                            </dd>
                        </div>
                        <div>
                            <dt className="mono">Currently</dt>
                            <dd>
                                N-TALK Youth Press Corps
                                <span className="ko">국립극장 청년기자단 4기 · 영상 트랙</span>
                            </dd>
                        </div>
                        <div>
                            <dt className="mono">Open to</dt>
                            <dd>
                                Marketing · Content · Production
                                <span className="ko">2026.12 졸업 예정</span>
                            </dd>
                        </div>
                    </dl>
                </div>
            </section>

            <div className="marquee" aria-hidden="true">
                <div className="marquee-track">
                    {[0, 1].map((run) => (
                        <span key={run} style={{ display: 'contents' }}>
                            {marqueeWords.map((word) => (
                                <span key={`${run}-${word}`}>{word}</span>
                            ))}
                        </span>
                    ))}
                </div>
            </div>

            <section className="section" id="work">
                <div className="wrap">
                    <div className="section-head">
                        <h2>
                            Selected
                            <br />
                            Work
                        </h2>
                        <p className="ko-line ko">
                            기획에서 제작물까지 — AI 콘텐츠, 다큐멘터리, 아카이브 리서치.
                            <br />
                            Four projects, two of them made entirely with generative tools.
                        </p>
                    </div>

                    <div className="work-list">
                        {projects.map((project) => (
                            <WorkCard key={project.slug} project={project} />
                        ))}
                    </div>
                </div>
            </section>

            <section className="section paper">
                <div className="wrap">
                    <div className="rule-label">
                        <span className="mono">02 — What I do</span>
                        <span className="mono">하는 일</span>
                    </div>
                    <div className="section-head" style={{ paddingTop: 36 }}>
                        <h2>
                            From the first
                            <br />
                            sentence to the
                            <br />
                            final export.
                        </h2>
                        <p className="ko-line ko">
                            기획 · 제작 · 리서치 · AI 워크플로. 한 사람이 처음부터 끝까지 맡아 완성하는 일을
                            좋아합니다.
                        </p>
                    </div>

                    <div className="caps-grid">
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
                </div>
            </section>

            <section className="section">
                <div className="wrap">
                    <div className="rule-label" style={{ marginBottom: 40 }}>
                        <span className="mono">03 — About</span>
                        <span className="mono">소개</span>
                    </div>
                    <div className="about-strip">
                        <p className="lead">
                            I started in the theater, asking what makes a room feel something. Now I answer it in
                            images, film, packages and feeds.
                        </p>
                        <div className="about-copy">
                            <p>
                                I’m Joyce — 김하연 — a marketing and production generalist finishing a BFA in Theater
                                Studies at NYU Tisch. My work sits between the idea and the object: the concept deck,
                                the shoot, the archive, the post that reaches the right person.
                            </p>
                            <p>
                                Recent work includes a fictional MD package art-directed entirely with AI, a
                                60-second AI history short, archive research for a New York documentary, and video
                                coverage for the National Theater of Korea.
                            </p>
                            <Link href="/about" className="text-link">
                                More about me ↗
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            <section className="contact" id="contact">
                <div className="wrap">
                    <div className="rule-label" style={{ marginBottom: 40 }}>
                        <span className="mono">04 — Contact</span>
                        <span className="mono">연락</span>
                    </div>
                    <div className="contact-grid">
                        <div>
                            <h2>
                                Let’s make the <em>next</em> one.
                            </h2>
                            <p className="contact-ko ko">
                                마케팅 · 콘텐츠 기획 · 제작 · 아카이브 리서치, 그리고 AI를 쓰는 새로운 제작 방식에
                                대해 이야기하고 싶으시면 언제든 메일 주세요.
                            </p>
                        </div>
                        <div>
                            <a className="mail-link" href={`mailto:${site.email}`}>
                                {site.email}
                            </a>
                            <p className="contact-aside mono" style={{ marginTop: 22 }}>
                                Seoul / New York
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
