import CaseLayout, { CaseSection } from '@/components/CaseLayout';

export default function JudsonChurch() {
    return (
        <CaseLayout
            index="03"
            kicker="Documentary"
            title="A Portrait of Judson Memorial Church"
            ko="그리니치빌리지의 한 교회에 대한 다큐멘터리 단편. 아키비스트의 인터뷰와 기록 영상을 엮어, 성(聖)과 세속이 같은 방에 머물렀던 자리를 그렸습니다."
            description="A Portrait of Judson Memorial Church — a short documentary on the Greenwich Village church that kept the sacred and the secular in one room. Planning, production, camera and sound."
            image="/images/judson/poster.webp"
            meta={[
                { label: 'Year', value: '2025' },
                { label: 'Role', value: 'Planning · Production · Camera · Sound' },
                { label: 'Contribution', value: '65%' },
                { label: 'Format', value: 'Short documentary' },
            ]}
            next={{ title: 'The Dance', href: '/work/the-dance' }}
        >
            <figure className="case-hero">
                <img
                    src="/images/judson/poster.webp"
                    alt="Title card of the documentary: a stained-glass rose window lit violet, with the title A Portrait of Judson Memorial Church"
                    width={1600}
                    height={900}
                />
                <figcaption>
                    <span className="mono">Title card — “A Portrait of Judson Memorial Church”</span>
                    <span className="mono">2025</span>
                </figcaption>
            </figure>

            <CaseSection title="The film" ko="작품 소개">
                <p>
                    Judson Memorial Church sits at 55 Washington Square South, easy to mistake for another NYU
                    building. It is not. Through the 1960s, 70s and 80s it was a sanctuary for avant-garde performance
                    and a gathering place for gay and lesbian political organising, at a time when very few
                    congregations would host either.
                </p>
                <p>
                    The film asks whether a church can be a place where the secular and the sacred coexist — and
                    answers it through <strong>Abigail Hastings</strong>, the church’s archivist, walking us through
                    the building and its history. Her account is the spine; archival footage and our own present-day
                    B-roll sit around it, so that past and present share the same frame.
                </p>
                <p>
                    I worked across planning, production, camera and sound — <strong>65% of the piece</strong> — with a
                    three-person team, and wrote the research dossier and interview questions that shaped the cut.
                </p>

                <a
                    className="text-link"
                    href="https://drive.google.com/file/d/1wx5cIG6v5fv1WNEWQfQlZHW1Umd0gULH/view"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    Watch the film on Google Drive ↗
                </a>
            </CaseSection>

            <CaseSection title="Research &amp; production" ko="리서치 · 제작">
                <p>
                    The documentary was built the way a small archival film should be: read first, then ask, then
                    shoot.
                </p>

                <div className="steps" style={{ marginTop: 26 }}>
                    <div className="step">
                        <span className="num">01</span>
                        <h3>Research dossier</h3>
                        <p>
                            Mapped the church’s performance history — the Judson Dance Theater, the Judson Poets
                            Theater under Al Carmines, Carolee Schneemann’s kinetic theater, Yoko Ono’s “Painting to
                            Hammer a Nail In 1961–1990” — alongside its community and abortion-access work.
                        </p>
                    </div>
                    <div className="step">
                        <span className="num">02</span>
                        <h3>Interview</h3>
                        <p>
                            Wrote the question set — origins, preachers, services past and present, and how the church
                            balances religious and artistic practice — and recorded the archivist on site.
                        </p>
                    </div>
                    <div className="step">
                        <span className="num">03</span>
                        <h3>Shoot</h3>
                        <p>
                            Interview plus present-day B-roll of the sanctuary, the stained glass, Thompson Street and
                            the Washington Square corner, recorded with our own camera and sound kit.
                        </p>
                    </div>
                    <div className="step">
                        <span className="num">04</span>
                        <h3>Assembly</h3>
                        <p>
                            Intercut the interview with found footage and B-roll, keeping the contrast between the
                            church as it was documented and the church as it is used today.
                        </p>
                    </div>
                </div>

                <figure style={{ marginTop: 30 }}>
                    <img
                        src="/images/judson/broll.webp"
                        alt="Present-day B-roll of Judson Memorial Church: the brick facade with memorial tablets, a pride banner in a ground-floor window, cars on Washington Square South"
                        loading="lazy"
                        style={{ width: '100%', border: '1px solid var(--line)' }}
                    />
                    <figcaption style={{ display: 'flex', justifyContent: 'space-between', gap: 16, paddingTop: 10 }}>
                        <span className="mono">B-roll — Washington Square South</span>
                        <span className="mono">Own footage</span>
                    </figcaption>
                </figure>
            </CaseSection>

            <CaseSection title="Credits &amp; notes" ko="크레딧 · 유의">
                <dl className="credits">
                    <div>
                        <dt className="mono">Planning, production, camera, sound</dt>
                        <dd>Joyce Hayon Kim — 65% contribution</dd>
                    </div>
                    <div>
                        <dt className="mono">Team</dt>
                        <dd>Tess, Lucy, Joyce, Kathleen — NYU Tisch group project</dd>
                    </div>
                    <div>
                        <dt className="mono">Interviewee</dt>
                        <dd>Abigail Hastings, Archivist, Judson Memorial Church</dd>
                    </div>
                    <div>
                        <dt className="mono">Format</dt>
                        <dd>Short documentary (mini-doc) · 2025</dd>
                    </div>
                </dl>
                <p className="note">
                    <strong>Access.</strong> The full film is hosted on Google Drive and opens in a new tab. Archival
                    stills used inside the film belong to their respective archives; they are shown only within the
                    documentary.
                </p>
            </CaseSection>
        </CaseLayout>
    );
}
