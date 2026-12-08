import CaseLayout, { CaseSection } from '@/components/CaseLayout';
import AudioPlayer from '@/components/AudioPlayer';

export default function LoveFactory() {
    return (
        <CaseLayout
            index="01"
            kicker="AI Content · Packaging"
            title="Love Factory"
            ko="팬덤의 세계관을 손에 잡히는 패키지로. 2026 가상 팬덤의 1st Package — 기획과 아트디렉팅, 그리고 이미지 · 영상 · 사운드 생성까지."
            description="Love Factory — a fictional fandom MD package: concept, package system, city editions, teaser and theme, art-directed with AI."
            image="/images/lovefactory/keyvisual.webp"
            meta={[
                { label: 'Year', value: '2026' },
                { label: 'Role', value: 'Concept · Art direction · AI production' },
                { label: 'Format', value: 'Spec project — fictional' },
                { label: 'Output', value: '4 visuals · package system · 5 s teaser · 30 s theme' },
            ]}
            next={{ title: 'The Great Emu War (1932)', href: '/work/emu-war' }}
        >
            <figure className="case-hero">
                <img
                    src="/images/lovefactory/keyvisual.webp"
                    alt="A grey linen-wrapped package box with embossed LOVE FACTORY lettering, opened on a dark studio surface"
                    width={1536}
                    height={1024}
                />
                <figcaption>
                    <span className="mono">1st package — key visual</span>
                    <span className="mono">Made with AI</span>
                </figcaption>
            </figure>

            <CaseSection title="Intent" ko="기획 의도">
                <p>
                    Every fandom lives in two places at once: in the crowd, and in the object that proves you were
                    there. When the same tour plays six Asian cities within a few weeks, what travels between them is
                    usually merchandise — and the good kind does not say “our artist”, it says <strong>our city</strong>.
                </p>
                <p>
                    So LOVE FACTORY was designed as a factory that manufactures affection and ships it. The first
                    package is a slipcase box in grey linen, opened to a QR card, a set of city postcards, an acrylic
                    keyring, a mini film book and a sticker sheet — each piece carrying one sentence, printed in
                    letterpress and silver foil.
                </p>
                <p>
                    Everything here is fictional: no artist, agency or logo appears anywhere in the line. The face of
                    the brand is the factory itself, which lets the same system travel to any city without borrowing a
                    real person’s image.
                </p>
                <blockquote className="pullquote">
                    “A world outlasts its sentence only when it becomes something you can hold.”
                    <span className="ko">
                        세계관은 문장이 아니라, 손에 쥘 수 있는 물건으로 남을 때 오래 간다.
                    </span>
                </blockquote>
            </CaseSection>

            <CaseSection title="The package system" ko="패키지 시스템">
                <p>
                    Four passes, in the order a real line would be built: the concept and the spec sheet first, the
                    key visual second, then the flat-lay that proves it can be manufactured, and finally the city
                    editions that make it a range.
                </p>

                <div className="steps" style={{ marginTop: 26 }}>
                    <div className="step">
                        <span className="num">01</span>
                        <h3>Concept &amp; spec</h3>
                        <p>
                            One page, one sentence — love is made here, and it is addressed to you. From it came the
                            component list, materials and dimensions: 165 × 120 × 35 mm, 150 g cotton paper, 1200 g
                            grey board, letterpress, silver foil.
                        </p>
                    </div>
                    <div className="step">
                        <span className="num">02</span>
                        <h3>Key visual</h3>
                        <p>
                            The moment the slipcase opens, shot as a studio still-life: paper, shadow, one silver
                            heart. This image becomes the reference every other asset is edited against, which is what
                            keeps the tone from drifting between generations.
                        </p>
                    </div>
                    <div className="step">
                        <span className="num">03</span>
                        <h3>Flat-lay &amp; spec sheet</h3>
                        <p>
                            Every component laid out and labelled with its material and size, so the package reads as
                            something a printer could actually produce rather than a mood board.
                        </p>
                    </div>
                    <div className="step">
                        <span className="num">04</span>
                        <h3>City editions</h3>
                        <p>
                            Seoul, Bangkok and Taipei keep the typography and change only the colourway and the line
                            drawing — hanok rooftops and Namsan, a canal with longtail boats, red lanterns on a
                            hillside. A range that scales without losing its face.
                        </p>
                    </div>
                </div>

                <div className="gallery" style={{ marginTop: 30 }}>
                    <figure className="plain">
                        <img
                            src="/images/lovefactory/layout.webp"
                            alt="Flat-lay of every package component labelled with its name: package box, QR card, city postcards, acrylic keyring, mini film book, sticker set"
                            loading="lazy"
                        />
                        <span className="ai-tag">Made with AI</span>
                        <figcaption>
                            <span className="mono">Flat-lay — components</span>
                            <span className="mono">01</span>
                        </figcaption>
                    </figure>
                    <figure className="plain">
                        <img
                            src="/images/lovefactory/seoul.webp"
                            alt="Seoul edition of the package: city postcard with hanok rooftops and Namsan tower, an acrylic keyring and a ticket-shaped card"
                            loading="lazy"
                        />
                        <span className="ai-tag">Made with AI</span>
                        <figcaption>
                            <span className="mono">Seoul edition</span>
                            <span className="mono">02</span>
                        </figcaption>
                    </figure>
                    <figure className="plain">
                        <img
                            src="/images/lovefactory/bangkok.webp"
                            alt="Bangkok edition of the package: a floating love factory on a canal at night with longtail boats"
                            loading="lazy"
                        />
                        <span className="ai-tag">Made with AI</span>
                        <figcaption>
                            <span className="mono">Bangkok edition</span>
                            <span className="mono">03</span>
                        </figcaption>
                    </figure>
                    <figure className="plain">
                        <img
                            src="/images/lovefactory/keyvisual-light.webp"
                            alt="Light study of the same package in a pale paper palette"
                            loading="lazy"
                        />
                        <span className="ai-tag">Made with AI</span>
                        <figcaption>
                            <span className="mono">Light study — same set, paper palette</span>
                            <span className="mono">04</span>
                        </figcaption>
                    </figure>
                </div>
            </CaseSection>

            <CaseSection title="Motion &amp; sound" ko="영상 · 사운드">
                <p>
                    A five-second teaser cut from the key visual — a slow push-in while heart-shaped steam rises and
                    envelopes move toward camera — and a thirty-second theme: lo-fi music box, soft piano,
                    glockenspiel and a little mechanical percussion at 85 bpm.
                </p>
                <p>
                    The teaser’s first frame is the key visual, so the film never steps outside the design system. The
                    music model returned 69 seconds instead of 30; the opening half-minute was kept and faded to fit.
                </p>

                <div className="media-block">
                    <video
                        src="/media/lovefactory-teaser.mp4"
                        poster="/images/lovefactory/keyvisual.webp"
                        controls
                        playsInline
                        preload="metadata"
                    />
                    <div className="media-cap">
                        <span className="mono">Teaser — 5 s · 16:9</span>
                        <span className="mono">Made with AI</span>
                    </div>
                </div>

                <AudioPlayer src="/media/lovefactory-theme-30s.mp3" title="Theme — “Love Factory”" meta="0:30" />
            </CaseSection>

            <CaseSection title="Credits &amp; notes" ko="크레딧 · 유의">
                <dl className="credits">
                    <div>
                        <dt className="mono">Concept &amp; art direction</dt>
                        <dd>Joyce Hayon Kim</dd>
                    </div>
                    <div>
                        <dt className="mono">Images</dt>
                        <dd>AI image generation, reference-driven from the key visual</dd>
                    </div>
                    <div>
                        <dt className="mono">Motion</dt>
                        <dd>AI image-to-video · 5.03 s · 1280 × 720 · sound</dd>
                    </div>
                    <div>
                        <dt className="mono">Music</dt>
                        <dd>AI music generation · 30 s edit of a 69 s original</dd>
                    </div>
                </dl>
                <p className="note">
                    <strong>Spec project.</strong> Not affiliated with any agency, artist or brand; no real likeness,
                    logo or official photograph is used. Every image, the teaser and the theme are AI-generated and
                    labelled <strong>Made with AI</strong>.
                </p>
            </CaseSection>
        </CaseLayout>
    );
}
