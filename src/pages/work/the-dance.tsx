import CaseLayout, { CaseSection } from '@/components/CaseLayout';

const fields = [
    { field: 'Title / working title', note: 'What the material calls itself, and what the production calls it' },
    { field: 'Year & era', note: 'Date of capture, not date of the print' },
    { field: 'Format & source', note: '16 mm, betacam, broadcast master, personal collection' },
    { field: 'Holder', note: 'Library, archive or rights-holder, with the contact that actually answers' },
    { field: 'Rights status', note: 'Clearance state and restrictions, before anyone falls in love with the shot' },
    { field: 'Timecode & description', note: 'What happens, and exactly where' },
    { field: 'Editorial note', note: 'Why it matters to this film — the reason it survives the first cut' },
];

export default function TheDance() {
    return (
        <CaseLayout
            index="04"
            kicker="Archive Research"
            title="The Dance"
            ko="뉴욕에서 제작 중인 장편 다큐멘터리의 아카이브 리서치. 포맷과 시대를 가로지르는 영상을 찾고, 검증하고, 편집실이 바로 쓸 수 있는 데이터베이스로 만듭니다."
            description="Archive research for 'The Dance' — a New York feature documentary: sourcing, verifying and cataloguing footage across formats and eras."
            meta={[
                { label: 'Year', value: '2026 —' },
                { label: 'Role', value: 'Archival assistant' },
                { label: 'Production', value: 'Feature documentary, in production' },
                { label: 'Based', value: 'New York' },
            ]}
            next={{ title: 'Love Factory', href: '/work/love-factory', label: 'Back to the start' }}
        >
            <section className="case-section" style={{ borderTop: '1px solid var(--line)' }}>
                <h2>
                    The work
                    <span className="ko-sub ko">하는 일</span>
                </h2>
                <div className="body">
                    <p>
                        A documentary is built twice — once in the archive, once in the edit. I work the first pass
                        for a New York-based feature: sourcing footage, checking what it actually shows, and making it
                        findable for the people who will cut it.
                    </p>
                    <p>
                        That means time in media libraries and institutional archives, a lot of folders and timecode,
                        and a research database that has to be right the first time. A shot that cannot be found again
                        is a shot that does not exist.
                    </p>
                    <blockquote className="pullquote">
                        “An archive is only useful if someone can find the shot again.”
                        <span className="ko">다시 찾을 수 없는 영상은, 없는 영상이다.</span>
                    </blockquote>
                </div>
            </section>

            <CaseSection title="Method" ko="방식">
                <div className="steps">
                    <div className="step">
                        <span className="num">01</span>
                        <h3>Source</h3>
                        <p>
                            Track material across formats and eras — broadcast, institutional, personal — starting
                            from what the story needs rather than what is easy to find.
                        </p>
                    </div>
                    <div className="step">
                        <span className="num">02</span>
                        <h3>Verify</h3>
                        <p>
                            Visit libraries and archives to review footage in person and confirm what it is, who
                            holds it, and how it can be used. Research notes stay attached to the record.
                        </p>
                    </div>
                    <div className="step">
                        <span className="num">03</span>
                        <h3>Catalogue</h3>
                        <p>
                            Build and maintain the structured database: consistent fields, editorial judgement on
                            priority, and data clean enough that the production team can trust it.
                        </p>
                    </div>
                    <div className="step">
                        <span className="num">04</span>
                        <h3>Hand off</h3>
                        <p>
                            Keep the sheets and systems current so the edit room can search instead of re-research —
                            and so a rights question is answered before it becomes a scheduling problem.
                        </p>
                    </div>
                </div>
            </CaseSection>

            <section className="paper" style={{ marginTop: 0 }}>
                <div style={{ padding: 'clamp(36px, 5vw, 64px) clamp(22px, 3vw, 44px)' }}>
                    <div className="rule-label">
                        <span className="mono">The log — what every record holds</span>
                        <span className="mono">아카이브 로그</span>
                    </div>
                    <div className="field-grid">
                        {fields.map((row, i) => (
                            <div className="field-row" key={row.field}>
                                <span className="mono" style={{ color: 'var(--muted-ink)' }}>
                                    {String(i + 1).padStart(2, '0')}
                                </span>
                                <h3>{row.field}</h3>
                                <p>{row.note}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <CaseSection title="Notes" ko="유의">
                <p>
                    The production, its subjects and its rights holders are described here only in general terms.
                    Footage references, holder contacts and internal research notes stay inside the production and are
                    not published.
                </p>
            </CaseSection>
        </CaseLayout>
    );
}
