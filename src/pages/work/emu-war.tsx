import CaseLayout, { CaseSection } from '@/components/CaseLayout';

const stills = [
    { n: 'C01', title: 'Hook', src: '/images/emu/still-1.webp', alt: 'A gunner lying prone with a Lewis gun in a wheat field, a major standing behind him' },
    { n: 'C02', title: 'Cause', src: '/images/emu/still-2.webp', alt: 'An emu pushing through a wire fence while a flock waits behind it' },
    { n: 'C03', title: 'First contact', src: '/images/emu/still-3.webp', alt: 'A major with binoculars and a gunner facing an emu on red dirt' },
    { n: 'C04', title: 'The ambush', src: '/images/emu/still-4.webp', alt: 'Soldiers hidden behind a bush at a waterhole, emus approaching' },
];

export default function EmuWar() {
    return (
        <CaseLayout
            index="02"
            kicker="AI Film · Short-form"
            title="The Great Emu War (1932)"
            ko="AI 역사 숏폼 채널 — 에피소드 01. 60초 세로 영상, 플랫 2D 스틱맨. ‘새들과의 전쟁에서 진 나라’라는 실화를 담담하게."
            description="The Great Emu War (1932) — a 60-second AI-made vertical history short: style lock, character sheets, six generated scenes and an original score."
            image="/images/emu/still-3.webp"
            meta={[
                { label: 'Year', value: '2026' },
                { label: 'Role', value: 'Concept · Script · Prompt direction · Edit' },
                { label: 'Format', value: '60 s vertical · 720 × 1280 · 24 fps' },
                { label: 'Output', value: 'Finished short · 6 stills · 3 character sheets' },
            ]}
            next={{ title: 'A Portrait of Judson Memorial Church', href: '/work/judson-church' }}
        >
            <div className="vertical-media">
                <video
                    src="/media/emu-war-60s.mp4"
                    poster="/images/emu/poster.webp"
                    controls
                    playsInline
                    preload="metadata"
                />
                <div>
                    <p className="mono" style={{ marginBottom: 14 }}>
                        Episode 01 — finished short
                    </p>
                    <p style={{ fontSize: 15.5, lineHeight: 1.8, color: '#cbc6bc' }}>
                        Six scenes, sixty seconds, English subtitles burned in and an original score. The film is the
                        portfolio piece; the six scenes and the character sheets below are the process behind it.
                    </p>
                    <p className="mono" style={{ marginTop: 18 }}>
                        720 × 1280 · 24 fps · 60.00 s · Made with AI
                    </p>
                </div>
            </div>

            <CaseSection title="Intent" ko="기획 의도">
                <p>
                    History is full of events that sound invented. The Great Emu War is one of them: in November 1932
                    the Australian army sent soldiers into the Western Australian wheatbelt with a single Lewis gun to
                    deal with twenty thousand emus. Two weeks and ten thousand rounds later, the army withdrew. The
                    birds won.
                </p>
                <p>
                    The channel’s rule is to tell it straight, in the flattest possible drawing style, and let the
                    absurdity come from the facts. Flat 2D stick figures, thick black outlines, warm off-white paper
                    and a 1932 wheatbelt palette — muted gold, red dirt, eucalyptus green. No added jokes, no dramatic
                    camera moves.
                </p>
                <p>
                    Episode 01 is the template for the format: a cold open, a cause, a first contact, an ambush, a
                    chase, and an outcome — the rhythm of a newsreel compressed into a minute you can watch standing
                    up.
                </p>
            </CaseSection>

            <CaseSection title="Production pipeline" ko="제작 파이프라인">
                <p>
                    The whole episode is built from one written style block and one reference image, so that sixty
                    seconds of generated footage still looks drawn by the same hand.
                </p>

                <div className="steps" style={{ marginTop: 26 }}>
                    <div className="step">
                        <span className="num">01</span>
                        <h3>Style lock</h3>
                        <p>
                            One paragraph fixes line weight, palette, paper tone and the rule of “no gradients, no 3D,
                            no photorealism”. Every image and clip afterwards is generated against that paragraph.
                        </p>
                    </div>
                    <div className="step">
                        <span className="num">02</span>
                        <h3>Character sheets</h3>
                        <p>
                            The major, the gunner and the emu were designed as full-body turnaround sheets. The
                            gunner came back with a skin-toned face on the first pass; adding “round head filled with
                            the same off-white as the paper” fixed it.
                        </p>
                    </div>
                    <div className="step">
                        <span className="num">03</span>
                        <h3>Six scenes from one reference</h3>
                        <p>
                            The three characters were combined into a single reference image and used as the edit
                            target for every scene, with the background replaced each time — so the cast stays
                            identical while the location changes.
                        </p>
                    </div>
                    <div className="step">
                        <span className="num">04</span>
                        <h3>Motion</h3>
                        <p>
                            Each still became a ten-second clip with a locked-off camera, keeping the design, line
                            weight and colour of its first frame. The first scene was rebuilt once — a boot read as
                            standing on the gun barrel — and the clip regenerated with it.
                        </p>
                    </div>
                    <div className="step">
                        <span className="num">05</span>
                        <h3>Edit &amp; sound</h3>
                        <p>
                            Six clips cut to exactly 60 seconds, subtitles burned in at a height checked shot by shot
                            so they never cover a face, and a 58.7-second score looped and faded to picture.
                        </p>
                    </div>
                </div>
            </CaseSection>

            <CaseSection title="Scenes" ko="씬 스틸">
                <p>Four of the six scenes, as animation stills.</p>
                <div className="gallery four-five">
                    {stills.map((still) => (
                        <figure className="plain" key={still.n}>
                            <img src={still.src} alt={still.alt} loading="lazy" />
                            <span className="ai-tag">Made with AI</span>
                            <figcaption>
                                <span className="mono">
                                    {still.n} — {still.title}
                                </span>
                            </figcaption>
                        </figure>
                    ))}
                </div>

                <figure style={{ marginTop: 26 }}>
                    <img
                        src="/images/emu/contact-sheet.webp"
                        alt="Contact sheet of all six scenes with captions: hook, cause, first contact, ambush, truck chase, outcome"
                        loading="lazy"
                        style={{ width: '100%', border: '1px solid var(--line)' }}
                    />
                    <figcaption style={{ display: 'flex', justifyContent: 'space-between', gap: 16, paddingTop: 10 }}>
                        <span className="mono">Contact sheet — all six scenes</span>
                        <span className="mono">Made with AI</span>
                    </figcaption>
                </figure>
            </CaseSection>

            <CaseSection title="Credits &amp; notes" ko="크레딧 · 유의">
                <dl className="credits">
                    <div>
                        <dt className="mono">Concept, script, edit</dt>
                        <dd>Joyce Hayon Kim</dd>
                    </div>
                    <div>
                        <dt className="mono">Design &amp; motion</dt>
                        <dd>AI image and image-to-video generation, locked to a written style block</dd>
                    </div>
                    <div>
                        <dt className="mono">Music</dt>
                        <dd>AI-generated 1930s novelty score · 58.7 s, looped to 60 s</dd>
                    </div>
                    <div>
                        <dt className="mono">Subtitles</dt>
                        <dd>English, burned in · Liberation Sans Bold</dd>
                    </div>
                </dl>
                <p className="note">
                    <strong>Made with AI.</strong> Every image, clip and note of music was generated; the stills carry
                    the label on this page and in the film’s credits. The script follows the documented events of
                    November–December 1932 — Major Meredith, one Lewis gun, roughly ten thousand rounds, withdrawal
                    after two weeks.
                </p>
            </CaseSection>
        </CaseLayout>
    );
}
