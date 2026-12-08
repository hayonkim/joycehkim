export type Bi = { en: string; ko: string };
export const bi = (en: string, ko: string): Bi => ({ en, ko });

export const site = {
    name: 'Joyce Hayon Kim',
    nameKo: '김하연',
    role: bi('Content Creator — Video · Social Media', '콘텐츠 크리에이터 — 영상 · 소셜미디어'),
    email: 'hk3973@nyu.edu',
    instagram: '@joyceehkimm_',
    instagramUrl: 'https://www.instagram.com/joyceehkimm_/',
    linkedin: 'https://www.linkedin.com/in/joycehayonkim/',
    url: 'https://joycehayonkim.netlify.app',
    place: bi('Seoul / New York', '서울 / 뉴욕')
};

export const nav = [
    { href: '/#work', label: bi('Selected work', '작업') },
    { href: '/about', label: bi('About', '소개') },
    { href: '/experience', label: bi('Experience', '경력') }
];

export const hero = {
    kicker: bi('Content Creator · Video · Social Media', '콘텐츠 크리에이터 · 영상 · 소셜미디어'),
    statement: [
        bi(
            'I make content that brings the story from backstage out in front of an audience.',
            '무대 뒤의 이야기를 사람들 앞으로 꺼내는 콘텐츠를 만듭니다.'
        ),
        bi('Planning, shooting, editing and subtitles — all one person.', '기획부터 촬영, 편집, 자막까지 혼자 합니다.')
    ],
    label: bi('( Seoul · New York · Korean · English )', '( 서울 · 뉴욕 · 한국어 · 영어 )')
};

/** the three things a reader should get in the first screen */
export const strengths = [
    {
        title: bi('End to end, alone', '혼자서 끝까지'),
        line: bi('Planning, shooting, editing, subtitles — one person', '기획 · 촬영 · 편집 · 자막까지 1인 제작'),
        detail: bi(
            'Two films for the National Theater of Korea, the department TikTok, a 60-second history short — all made alone, from idea to subtitle file.',
            '국립극장 공연 리뷰와 백스테이지 투어, 학과 공식 틱톡, 60초 역사 숏폼을 혼자 만들었습니다. 팀이 필요한 순간은 먼저 말합니다.'
        )
    },
    {
        title: bi('Official channels', '공식 채널 감각'),
        line: bi(
            'A year on the department TikTok · published by the National Theater',
            '학과 공식 틱톡 1년 · 국립극장 공식 홈페이지 게재'
        ),
        detail: bi(
            'A year of short-form for Tisch Drama’s official TikTok as “Arts Rep Joyce”, and two films published on the National Theater of Korea’s website.',
            '〈Life After 9–5: Studio Day〉로 1년 동안 학과 공식 틱톡에 올렸고, 국립극장 공식 홈페이지에 영상 두 편이 실렸습니다.'
        )
    },
    {
        title: bi('Korean and English', '한 · 영 이중언어'),
        line: bi('Sole interpreter for a director on a New York musical', '뉴욕 뮤지컬 현장에서 연출가 단독 통역'),
        detail: bi(
            'Interviews, subtitles and live interpretation in both directions — on the production team of the musical “Blue Blind” in New York.',
            '두 언어 사이의 인터뷰와 자막, 현장 통역. 뮤지컬 〈Blue Blind〉 제작팀에서 조연출과 통역을 함께 맡았습니다.'
        )
    }
];

export type Meta = { label: Bi; value: Bi };
export type Link = { label: Bi; href: string };
export type Plate = { src: string; alt: Bi; caption?: Bi; ratio?: 'wide' | 'land' | 'square' | 'tall' | 'sheet' };
/** a case-study block: a short label and one to three short lines */
export type Block = { label: Bi; lines: Bi[] };

export type Project = {
    slug: string;
    index: string;
    title: Bi;
    /** secondary line in the list caption: the form, and when */
    roleLine: Bi;
    year: string;
    summary: Bi;
    /** two short scannable facts under the list caption: role, contribution */
    facts: Bi[];
    cover: string;
    coverAlt: Bi;
    coverRatio: 'land' | 'wide' | 'video' | 'sheet' | 'tall';
    /** set when the case page opens on text instead of a full-width image */
    noHero?: boolean;
    lead: Bi;
    meta: Meta[];
    blocks: Block[];
    plates: Plate[];
    video?: { src: string; poster: string; caption: Bi; vertical?: boolean };
    audio?: { src: string; label: Bi };
    links?: Link[];
    ai?: Bi;
};

export const projects: Project[] = [
    {
        slug: 'walking-into-nostalgia',
        index: '01',
        title: bi('Walking into Nostalgia', 'Walking into Nostalgia'),
        roleLine: bi('Immersive media performance · 2026.08', '몰입형 미디어 퍼포먼스 · 2026.08'),
        year: '2026.08',
        summary: bi(
            'A performance you walk into: aerial contortion, an operatic voice and archival film from four traditions, answering each other live.',
            '공중 곡예와 오페라, 네 문화권의 아카이브 필름을 한 공간에 놓고 실시간으로 반응하게 만든 공연.'
        ),
        facts: [
            bi('Concept · Sound · Max/MSP', '기획 · 사운드 · Max/MSP 코딩'),
            bi('Co-created with Milla, Winnie & Holly', 'Milla·Winnie·Holly와 공동 제작')
        ],
        cover: '/images/nostalgia/stage.webp',
        coverAlt: bi(
            'A performer on an aerial hoop in front of a projected archival image, another performer standing below in the same room',
            '투사된 아카이브 영상 앞에서 공중 후프에 올라간 연기자와 그 아래 서 있는 또 다른 연기자'
        ),
        coverRatio: 'wide',
        lead: bi(
            'New York, August 2026. An immersive media performance made with Milla, Winnie and Holly: aerial work, an operatic voice and archival film from four cultural traditions in one room, reacting to each other live.',
            '2026년 8월, 뉴욕. Milla·Winnie·Holly와 넷이 만든 몰입형 미디어 퍼포먼스입니다. 공중 곡예와 오페라, 네 문화권의 아카이브 필름이 같은 공간에서 서로 반응했습니다.'
        ),
        meta: [
            { label: bi('Period', '기간'), value: bi('2026.08', '2026.08') },
            {
                label: bi('Form', '형태'),
                value: bi(
                    'Immersive media performance — aerial, opera, archive film',
                    '몰입형 미디어 퍼포먼스 — 공중 곡예 · 오페라 · 아카이브 필름'
                )
            },
            { label: bi('Role', '역할'), value: bi('Concept, sound, Max/MSP', '기획 · 사운드 · Max/MSP 코딩') },
            { label: bi('Contribution', '기여'), value: bi('Max/MSP 100%', 'Max/MSP 100%') }
        ],
        blocks: [
            {
                label: bi('Why', '왜'),
                lines: [
                    bi(
                        'I did not want nostalgia to stay private longing. It is a feeling anyone who has moved between countries carries, and it is still there in the old footage each culture keeps of itself.',
                        '노스탤지어를 개인의 그리움으로만 보고 싶지 않았습니다. 이주해 본 사람이라면 아는 감각이고, 그 감각은 각 문화권이 오래 남겨 둔 영상 안에 있습니다.'
                    ),
                    bi(
                        'We wanted the audience inside the image, not standing in front of it.',
                        '관객이 영상 앞에 서는 게 아니라 영상 안으로 걸어 들어오게 하려 했습니다.'
                    )
                ]
            },
            {
                label: bi('How', '어떻게'),
                lines: [
                    bi(
                        'In Max/MSP I mapped live movement and voice to the projected footage, so the archive followed the performers instead of running beside them.',
                        'Max/MSP에서 공연자의 움직임과 목소리를 투사 영상에 연결했습니다. 아카이브가 옆에서 따로 흐르지 않고 공연을 따라 움직이게 했습니다.'
                    ),
                    bi(
                        'I learned Max/MSP for this piece, sitting with a Stony Brook professor until the patch did what the room needed.',
                        'Max/MSP는 이 작업 때문에 스토니브룩대 교수님께 직접 찾아가 배웠습니다. 패치가 공간에 맞게 돌아갈 때까지 붙잡고 있었습니다.'
                    ),
                    bi(
                        'A gesture that read as noise, a clip that arrived a beat late — and the delay that finally made it feel like memory.',
                        '소음처럼 들리던 동작, 한 박자 늦게 도착하던 클립. 결국 그 딜레이가 기억처럼 느껴지게 만들었습니다.'
                    )
                ]
            },
            {
                label: bi('Who did what', '네 사람'),
                lines: [
                    bi(
                        'Four of us, one material each: the body (Milla), the voice (Winnie), the image (Holly), the system that made them talk (me).',
                        '넷이 각자 다른 재료를 맡았습니다. 몸(Milla), 목소리(Winnie), 이미지(Holly), 그리고 그 셋이 서로 말을 걸게 하는 시스템(저).'
                    )
                ]
            }
        ],
        plates: [
            {
                src: '/images/nostalgia/stage.webp',
                alt: bi(
                    'Aerial performer on a hoop against a wash of projected colour, a second performer standing at the edge of the projection',
                    '투사된 색 앞에서 후프에 매달린 연기자와 투사면 가장자리에 서 있는 또 다른 연기자'
                ),
                caption: bi('The performance in August 2026.', '2026년 8월, 공연장에서.'),
                ratio: 'wide'
            },
            {
                src: '/images/nostalgia/projection.webp',
                alt: bi(
                    'A performer lit by overlapping projections on a scrim, archive footage spilling across the fabric',
                    '스크림 위로 겹친 투사광을 받은 연기자와 천 위로 번지는 아카이브 영상'
                ),
                caption: bi(
                    'Archive film mapped onto the set, not beside it.',
                    '세트 옆이 아니라 세트 위에 얹은 아카이브 영상.'
                ),
                ratio: 'land'
            }
        ]
    },
    {
        slug: 'judson-church',
        index: '02',
        title: bi('A Portrait of Judson Memorial Church', 'A Portrait of Judson Memorial Church'),
        roleLine: bi(
            'Documentary short · NYU Tisch group project · 2025',
            '다큐멘터리 단편 · NYU 티시 그룹 프로젝트 · 2025'
        ),
        year: '2025',
        summary: bi(
            'The Greenwich Village church that kept the sacred and the secular in one room, told through its archivist, its own archive and our camera.',
            '1890년부터 예술과 시위, 돌봄이 함께 있던 교회를 아키비스트와 교회의 기록으로 찍은 단편.'
        ),
        facts: [bi('Planning · Production · Camera · Sound', '기획 · 제작 · 촬영 · 녹음'), bi('65%', '65%')],
        cover: '/images/judson/poster.webp',
        coverAlt: bi(
            'Documentary title card over a stained-glass rose window lit violet and gold',
            '보라와 금빛으로 빛나는 스테인드글라스 장미창 위의 다큐멘터리 타이틀'
        ),
        coverRatio: 'video',
        lead: bi(
            'Judson Memorial Church has stood on Washington Square since 1890, and has spent most of that time in the middle of the argument — art, protest, care, dance. Our short goes looking for the room where that happens, guided by the church’s archivist.',
            '워싱턴 스퀘어의 저드슨 메모리얼 교회는 교회이면서 교회로만 있지 않았던 곳입니다. 춤과 연극, 시위와 돌봄이 이 안에서 벌어졌고, 그 기록이 교회 아카이브에 남아 있습니다. 단편은 그 아카이브와, 아카이브를 지키는 사람으로 만들었습니다.'
        ),
        meta: [
            { label: bi('Year', '연도'), value: bi('2025', '2025') },
            {
                label: bi('Form', '형태'),
                value: bi('Documentary short — NYU Tisch group project', '다큐멘터리 단편 — NYU 티시 그룹 프로젝트')
            },
            {
                label: bi('Role', '역할'),
                value: bi('Planning · Production · Camera · Sound', '기획 · 제작 · 촬영 · 녹음')
            },
            { label: bi('Contribution', '기여'), value: bi('65%', '65%') }
        ],
        blocks: [
            {
                label: bi('Why', '왜'),
                lines: [
                    bi(
                        'A church that documents itself this carefully is making an argument about what it is. I wanted to put that argument on screen.',
                        '이렇게 꼼꼼하게 자신을 기록해 온 교회는 “우리가 무엇인지”를 계속 말해 왔습니다. 그걸 영상으로 옮기고 싶었습니다.'
                    )
                ]
            },
            {
                label: bi('How', '어떻게'),
                lines: [
                    bi(
                        'I recorded the archivist interview and the B-roll myself, and assembled the cut with footage from the church’s own archive.',
                        '교회 아키비스트 인터뷰와 B-롤을 직접 촬영하고 녹음했습니다. 교회가 보관한 아카이브 영상까지 모아 편집했습니다.'
                    ),
                    bi(
                        'The research dossier and the interview questions I wrote with the group.',
                        '리서치 자료집과 인터뷰 질문지는 팀과 함께 썼습니다.'
                    )
                ]
            },
            {
                label: bi('Result', '결과'),
                lines: [
                    bi(
                        'Sixty-five percent of the piece: planning, production, camera, sound.',
                        '기획·제작·촬영·녹음까지 65%를 맡아 완성했습니다.'
                    )
                ]
            }
        ],
        plates: [
            {
                src: '/images/judson/poster.webp',
                alt: bi('Documentary title card over a stained-glass window', '스테인드글라스 위의 다큐멘터리 타이틀'),
                caption: bi('Title card, cut from the church’s own imagery.', '교회가 가진 이미지로 만든 타이틀.'),
                ratio: 'wide'
            },
            {
                src: '/images/judson/broll.webp',
                alt: bi(
                    'The brick facade of Judson Memorial Church on Washington Square South, a pride banner in a ground-floor window',
                    '워싱턴 스퀘어 사우스에 있는 저드슨 메모리얼 교회의 벽돌 파사드와 1층 창가의 무지개 깃발'
                ),
                caption: bi(
                    'Washington Square South — the facade the film keeps returning to.',
                    '워싱턴 스퀘어 사우스. 영상이 계속 돌아오는 파사드.'
                ),
                ratio: 'land'
            }
        ],
        links: [
            {
                label: bi('Watch the short — Google Drive', '영상 보기 — 구글 드라이브'),
                href: 'https://drive.google.com/file/d/1wx5cIG6v5fv1WNEWQfQlZHW1Umd0gULH/view'
            }
        ]
    },
    {
        slug: 'love-factory',
        index: '03',
        title: bi('LOVE FACTORY', 'LOVE FACTORY'),
        roleLine: bi('Spec fandom MD package · fictional artist · 2026', '가상 아티스트 MD 패키지 · 2026'),
        year: '2026',
        summary: bi(
            'A first merchandise line for a hypothetical 2026 rookie: one key visual, three city editions, a teaser and a theme.',
            '2026년에 데뷔하는 신인을 가정하고 만든 첫 MD. 키비주얼 하나에서 세 도시 에디션과 티저, 테마곡까지.'
        ),
        facts: [
            bi('Concept · Art direction · Image & music generation', '기획 · 아트디렉팅 · 이미지·음악 생성'),
            bi('Made with AI', 'AI 제작')
        ],
        cover: '/images/lovefactory/keyvisual.webp',
        coverAlt: bi(
            'A grey linen-wrapped package box with an embossed LOVE FACTORY mark, photographed on a dark surface',
            '어두운 배경 위, LOVE FACTORY가 음각된 회색 리넨 패키지 박스'
        ),
        coverRatio: 'land',
        lead: bi(
            'A spec project, not a client one: I invented a rookie and gave them the thing every fandom wants on day one — a first package that looks like the label designed it.',
            '의뢰받은 일이 아니라 제가 시작한 스펙 작업입니다. 없던 신인을 하나 만들고, 팬덤이 데뷔 첫날부터 갖고 싶어 할 첫 패키지를 만들었습니다. 레이블이 직접 디자인한 것처럼 보이는 패키지요.'
        ),
        meta: [
            { label: bi('Year', '연도'), value: bi('2026', '2026') },
            {
                label: bi('Form', '형태'),
                value: bi(
                    'Fandom MD package — fictional artist, AI-assisted',
                    '팬덤 MD 패키지 — 가상 아티스트 · AI 제작'
                )
            },
            {
                label: bi('Role', '역할'),
                value: bi('Concept · Art direction · Image & music generation', '기획 · 아트디렉팅 · 이미지·음악 생성')
            },
            {
                label: bi('Output', '결과물'),
                value: bi('Key visual, 3 editions, teaser, 30s theme', '키비주얼 · 3개 에디션 · 티저 · 30초 테마')
            }
        ],
        blocks: [
            {
                label: bi('Why', '왜'),
                lines: [
                    bi(
                        'Most spec packaging is a mood board. I wanted one object you could judge as a package: the same box, the same paper, the same three greys.',
                        '스펙 패키지는 대개 무드보드에서 끝납니다. 무드보드가 아니라 하나의 물건으로 보이게, 첫 패키지의 문법을 끝까지 밀어붙였습니다.'
                    )
                ]
            },
            {
                label: bi('How', '어떻게'),
                lines: [
                    bi(
                        'The rule was one visual language and no wandering. A single key visual decided the palette, the type and the props, and every piece was cut from it.',
                        '규칙은 하나였습니다. 시각 언어 하나, 끝까지 흔들리지 않기. 키비주얼 하나가 팔레트와 서체, 소품을 정했고 모든 결과물은 거기서 잘라 나왔습니다.'
                    ),
                    bi(
                        'Grey linen box, embossed mark, film keyring, photocards, a Seoul edition and a Bangkok edition.',
                        '회색 리넨 박스, 음각 로고, 필름 키링, 포토카드. 서울판과 방콕판까지 같은 규칙으로 만들었습니다.'
                    )
                ]
            },
            {
                label: bi('Made with AI', 'AI가 한 일'),
                lines: [
                    bi(
                        'Every image, the theme and the teaser were generated with AI, then art-directed, retouched and assembled by hand.',
                        '이미지와 테마, 티저는 모두 AI로 생성한 뒤 직접 아트디렉팅하고 보정해 조립했습니다.'
                    ),
                    bi(
                        'No real artist, label or logo appears anywhere in the set.',
                        '실제 아티스트나 레이블, 로고는 쓰지 않았습니다.'
                    )
                ]
            }
        ],
        plates: [
            {
                src: '/images/lovefactory/keyvisual.webp',
                alt: bi(
                    'Grey linen package box with embossed LOVE FACTORY lettering on a dark surface',
                    '어두운 배경 위, LOVE FACTORY가 음각된 회색 리넨 박스'
                ),
                caption: bi(
                    'Key visual — the object the whole set is cut from.',
                    '키비주얼. 세트 전체가 여기서 잘려 나옵니다.'
                ),
                ratio: 'land'
            },
            {
                src: '/images/lovefactory/keyvisual-light.webp',
                alt: bi(
                    'The same package opened on a pale green surface, a necklace and a photo frame inside',
                    '연한 초록 배경에서 열린 같은 패키지와 그 안의 목걸이, 포토 프레임'
                ),
                caption: bi('The same box, opened.', '같은 박스, 열린 모습.'),
                ratio: 'land'
            },
            {
                src: '/images/lovefactory/seoul.webp',
                alt: bi(
                    'Seoul edition: a fold-out card with a city skyline drawing, a keyring and a ticket stub',
                    '서울 에디션. 도시 스카이라인을 그린 접지 카드와 키링, 티켓'
                ),
                caption: bi('Seoul edition.', '서울 에디션.'),
                ratio: 'land'
            },
            {
                src: '/images/lovefactory/bangkok.webp',
                alt: bi(
                    'Bangkok edition: a fold-out card with a temple skyline, two charms and a ticket stub',
                    '방콕 에디션. 사원 스카이라인을 그린 접지 카드와 참 두 개, 티켓'
                ),
                caption: bi('Bangkok edition.', '방콕 에디션.'),
                ratio: 'land'
            },
            {
                src: '/images/lovefactory/layout.webp',
                alt: bi(
                    'Flat-lay of the full package system: box, photocards, keyring, stickers, acrylic charms and film frames',
                    '박스와 포토카드, 키링, 스티커, 아크릴 참, 필름 프레임을 펼쳐 놓은 패키지 시스템'
                ),
                caption: bi('The package system, flat.', '패키지 전체를 펼쳐서.'),
                ratio: 'land'
            }
        ],
        video: {
            src: '/media/lovefactory-teaser.mp4',
            poster: '/images/lovefactory/keyvisual.webp',
            caption: bi('Teaser clip, 5 seconds.', '티저 클립, 5초.')
        },
        audio: {
            src: '/media/lovefactory-theme-30s.mp3',
            label: bi('Play the theme — 0:30', '테마 듣기 — 0:30')
        }
    },
    {
        slug: 'emu-war',
        index: '04',
        title: bi('The Great Emu War (1932)', 'The Great Emu War (1932)'),
        roleLine: bi('AI history short · episode 01 · 60 seconds', 'AI 역사 숏폼 · 에피소드 01 · 60초'),
        year: '2026',
        summary: bi(
            'In 1932 Australia sent soldiers with machine guns against twenty thousand emus. The emus won. Sixty seconds, drawn flat.',
            '1932년, 호주는 기관총을 든 군인을 2만 마리 에뮤에게 보냈습니다. 에뮤가 이겼습니다. 60초, 납작한 그림으로.'
        ),
        facts: [
            bi('Concept · Style lock · Generation · Edit', '기획 · 스타일 설계 · 생성 · 편집'),
            bi('Made with AI', 'AI 제작')
        ],
        cover: '/images/emu/still-3.webp',
        coverAlt: bi(
            'Flat 2D cartoon of two soldiers with a machine gun facing three emus on a red-dirt plain',
            '붉은 흙 평원에서 기관총을 든 두 군인과 마주한 세 마리 에뮤를 그린 플랫 2D 그림'
        ),
        coverRatio: 'tall',
        lead: bi(
            'Episode one of a history channel that tells true stories that sound made up. The absurdity is in the facts, so the drawing stays flat and the voice stays calm.',
            '있을 수 없는 일처럼 들리지만 실제로 있었던 일만 다루는 역사 숏폼의 첫 에피소드입니다. 웃긴 건 사실 쪽이니까, 그림은 납작하게 두고 목소리는 담담하게 했습니다.'
        ),
        meta: [
            { label: bi('Year', '연도'), value: bi('2026', '2026') },
            {
                label: bi('Form', '형태'),
                value: bi('Vertical short-form, 60s — episode 01 of a series', '세로형 숏폼 60초 — 시리즈 에피소드 01')
            },
            {
                label: bi('Role', '역할'),
                value: bi('Concept · Style lock · Generation · Edit', '기획 · 스타일 설계 · 생성 · 편집')
            },
            {
                label: bi('Output', '결과물'),
                value: bi('6 scenes, character sheets, original score', '6개 장면 · 캐릭터 시트 · 오리지널 스코어')
            }
        ],
        blocks: [
            {
                label: bi('Why', '왜'),
                lines: [
                    bi(
                        'The premise of the series: true events that sound invented. 1932 Australia really did deploy soldiers with Lewis guns against emus, and really did lose.',
                        '실제로 있었던 일이 가장 웃기다는 걸 보여주는 시리즈를 만들고 있었습니다. 1화로 이 사건을 골랐습니다. 호주는 정말로 기관총을 들고 나갔고, 정말로 졌습니다.'
                    )
                ]
            },
            {
                label: bi('How', '어떻게'),
                lines: [
                    bi(
                        'I locked the look first — a flat 2D palette, one line weight, a fixed set of characters — then built six scenes inside that lock.',
                        '플랫한 2D 팔레트, 선 굵기 하나, 정해진 캐릭터로 룩을 먼저 고정하고, 그 규칙 안에서 여섯 장면을 만들었습니다.'
                    ),
                    bi(
                        'So it reads as one film rather than six separate generations. The score was generated and cut to the edit.',
                        '여섯 번 따로 생성한 게 아니라 한 편처럼 이어지도록. 스코어는 생성한 뒤 편집에 맞춰 잘랐습니다.'
                    ),
                    bi(
                        'The joke only works if nobody winks: the narrator never once says the word “absurd”.',
                        '아무도 웃음을 짓지 않아야 이 농담이 삽니다. 내레이션은 끝까지 “황당하다”고 말하지 않습니다.'
                    )
                ]
            },
            {
                label: bi('Made with AI', 'AI가 한 일'),
                lines: [
                    bi(
                        'Images, animation and score were generated with AI. Style lock, direction, edit and subtitles by hand.',
                        '이미지와 애니메이션, 스코어는 AI로 생성했습니다. 스타일 설계와 연출, 편집, 자막은 직접 했습니다.'
                    )
                ]
            }
        ],
        plates: [
            {
                src: '/images/emu/still-3.webp',
                alt: bi(
                    'Two soldiers aiming a machine gun at emus on a red plain',
                    '붉은 평원에서 에뮤를 향해 기관총을 겨눈 두 군인'
                ),
                caption: bi('Scene 03 — the first engagement.', '장면 03 — 첫 교전.'),
                ratio: 'tall'
            },
            {
                src: '/images/emu/still-1.webp',
                alt: bi(
                    'A soldier standing in a wheat field beside a machine gun, an emu in the distance',
                    '밀밭에 선 군인과 기관총, 멀리 있는 에뮤'
                ),
                caption: bi('Scene 01.', '장면 01.')
            },
            {
                src: '/images/emu/still-5.webp',
                alt: bi(
                    'Two emus walking away across the plain as a soldier watches',
                    '군인이 지켜보는 가운데 평원을 가로질러 걸어가는 두 마리 에뮤'
                ),
                caption: bi('Scene 05 — the withdrawal.', '장면 05 — 철수.')
            },
            {
                src: '/images/emu/contact-sheet.webp',
                alt: bi(
                    'Contact sheet of six generated scenes with facing emu and soldier portraits',
                    '여섯 장면과 에뮤·군인 초상이 함께 놓인 콘택트 시트'
                ),
                caption: bi(
                    'Contact sheet — the six scenes and the character sheets they were drawn from.',
                    '콘택트 시트 — 여섯 장면과 그걸 그린 캐릭터 시트.'
                )
            }
        ],
        video: {
            src: '/media/emu-war-60s.mp4',
            poster: '/images/emu/still-3.webp',
            vertical: true,
            caption: bi('The film, 60 seconds, vertical.', '60초, 세로 영상.')
        }
    },
    {
        slug: 'the-dance',
        index: '05',
        title: bi('The Dance', 'The Dance'),
        roleLine: bi('Feature documentary · archive research · 2026.01—10', '장편 다큐멘터리 아카이브 · 2026.01—10'),
        year: '2026',
        summary: bi(
            'Finding the footage a documentary will be built from, and keeping the sheet that lets the edit find it again.',
            '다큐멘터리가 딛고 설 영상을 찾고, 편집팀이 그 영상을 다시 꺼내 쓸 수 있게 정리합니다.'
        ),
        facts: [
            bi('Archive research · database · shoot tracking', '아카이브 리서치 · DB 구축 · 촬영 트래킹'),
            bi('60%', '60%')
        ],
        cover: '/images/dance/sheet.webp',
        coverAlt: bi(
            'A production research spreadsheet: timecodes, source links, what is said and what is seen, row after row',
            '타임코드와 출처 링크, 발화와 화면 내용이 행마다 이어진 제작용 리서치 스프레드시트'
        ),
        coverRatio: 'sheet',
        noHero: true,
        lead: bi(
            'A feature documentary in production, directed by Prof. Rachel Myers. My part is the archive: what exists, where it lives, whether we can use it, and where in the film it belongs.',
            '제작 중인 장편 다큐멘터리입니다. Rachel Myers 교수가 연출하고, 제 몫은 아카이브입니다. 무엇이 있는지, 어디에 있는지, 쓸 수 있는지, 영상 어디에 놓일지.'
        ),
        meta: [
            { label: bi('Period', '기간'), value: bi('2026.01 — 2026.10', '2026.01 — 2026.10') },
            { label: bi('Form', '형태'), value: bi('Feature documentary, in production', '장편 다큐멘터리, 제작 중') },
            {
                label: bi('Role', '역할'),
                value: bi(
                    'Archive research · database · shoot tracking',
                    '아카이브 리서치 · DB 구축 · 촬영 데이터 트래킹'
                )
            },
            { label: bi('Contribution', '기여'), value: bi('60%', '60%') }
        ],
        blocks: [
            {
                label: bi('What I do', '하는 일'),
                lines: [
                    bi(
                        'I visit media libraries in New York to screen material and check rights and condition.',
                        '뉴욕 미디어 라이브러리를 직접 돌며 자료를 보고, 권리와 상태를 확인합니다.'
                    ),
                    bi(
                        'I capture and catalogue what we keep: one sheet per subject, with timecode, source, what is said and what is seen.',
                        '남길 것만 캡처해 인물마다 시트 한 장으로 정리합니다. 타임코드, 출처, 무슨 말이 나오고 화면에 무엇이 보이는지.'
                    ),
                    bi(
                        'I track what we shoot, and judge what to chase next.',
                        '촬영분도 트래킹하고, 다음에 무엇을 더 찾아야 할지 판단합니다.'
                    )
                ]
            },
            {
                label: bi('Why it matters', '왜 중요한가'),
                lines: [
                    bi(
                        'The edit has to pull a clip without asking me. That is the whole test of the sheet.',
                        '편집팀이 저에게 묻지 않고 클립을 바로 꺼내 쓸 수 있어야 합니다. 시트는 그걸로 판가름납니다.'
                    ),
                    bi(
                        'Deciding which of forty fragments carries the film is a directing question wearing a spreadsheet.',
                        '마흔 개의 파편 중 어느 것이 영화를 끌고 가는지 고르는 일은, 스프레드시트를 쓴 연출이었습니다.'
                    )
                ]
            }
        ],
        plates: [
            {
                src: '/images/dance/sheet.webp',
                alt: bi(
                    'A close view of the research sheet: interviewees, timecodes, source links and description columns',
                    '인터뷰 대상과 타임코드, 출처 링크, 설명 칸이 이어지는 리서치 시트의 확대 화면'
                ),
                caption: bi(
                    'One page of the working sheet — timecode, source, what is said, what is seen.',
                    '작업용 시트 한 장 — 타임코드, 출처, 무슨 말이 나오고 무엇이 보이는지.'
                ),
                ratio: 'sheet'
            }
        ]
    }
];

export const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug);

/* ------------------------------------------------------------------ about */

export const about = {
    label: bi('( About )', '( 소개 )'),
    statement: bi('I studied theatre. I tell stories with a camera.', '연극을 전공하고 카메라로 이야기합니다.'),
    portraitAlt: bi(
        'Joyce Hayon Kim, photographed outside a shuttered shopfront in Seoul',
        '서울의 닫힌 상점 앞에서 촬영한 김하연'
    ),
    paragraphs: [
        bi(
            'I’m Joyce — 김하연 — finishing a BFA in Theatre Studies at NYU Tisch in December 2026, and spending this fall at Yonsei University studying media and communication. I grew up between Seoul and Oregon, so moving a story from one language into the other is the part of the work I’m least afraid of.',
            '뉴욕대 티시에서 연극학을 전공하고 2026년 12월에 졸업합니다. 지금은 연세대에서 언론영상을 공부하고 있습니다. 서울과 미국 오리건을 오가며 자라서, 한국어와 영어 사이에서 이야기를 옮기는 일이 익숙합니다.'
        ),
        bi(
            'Most of what I make is short: a minute on a National Theater of Korea performance, a studio-day episode for my department’s TikTok, sixty seconds on a war Australia lost to birds. I plan, shoot, edit and subtitle those alone, which means I know what a cut costs before I promise it.',
            '주로 만드는 건 1분 안팎의 짧은 영상입니다. 국립극장 공연 리뷰와 백스테이지 투어, 학과 공식 틱톡의 〈Life After 9–5: Studio Day〉, 60초 역사 숏폼까지 모두 기획부터 촬영, 편집, 자막까지 혼자 했습니다.'
        ),
        bi(
            'The other half is archival. For a feature documentary I go into New York’s media libraries, screen material, check what can be used, and keep the sheet the edit depends on. It taught me that the story is usually decided at the sourcing stage, not in the edit.',
            '나머지 절반은 아카이브입니다. 장편 다큐멘터리를 위해 뉴욕 도서관을 돌며 자료를 고르고, 편집팀이 쓰는 리서치 시트를 관리합니다. 이야기는 편집실이 아니라 자료를 고르는 자리에서 정해진다는 걸 그때 배웠습니다.'
        ),
        bi(
            'I’d like to keep working where those two meet: content that an institution or an artist puts their name on, carried from the first idea to the subtitle file by one person who knows where every piece came from.',
            '앞으로도 그 둘이 만나는 자리에서 일하고 싶습니다. 기관이나 아티스트가 이름을 걸고 내보내는 콘텐츠를 처음부터 끝까지 맡는 일.'
        )
    ],
    education: [
        {
            year: '2022 — 2026.12',
            title: bi('New York University, Tisch School of the Arts', '뉴욕대학교 티시 예술대학'),
            body: bi(
                'BFA, Theatre Studies (Honors) — expected December 2026',
                '연극학 BFA (Honors) — 2026년 12월 졸업 예정'
            )
        },
        {
            year: '2026.09 —',
            title: bi('Yonsei University — exchange', '연세대학교 — 교환학생'),
            body: bi('Media and Communication, GLOBEX track', '언론영상 트랙 (GLOBEX)')
        },
        {
            year: '2022.06',
            title: bi('South Eugene High School', '사우스 유진 고등학교'),
            body: bi(
                'GPA 3.98 · National Honor Society · Rotary Interact',
                'GPA 3.98 · National Honor Society · Rotary Interact'
            )
        }
    ],
    tools: 'CapCut · Final Cut Pro · Photoshop · Illustrator · Canva · Figma · Max/MSP',
    languages: bi('Korean (native) · English (native level)', '한국어 (원어민) · 영어 (원어민 수준)')
};

/* ------------------------------------------------------------- experience */

export type Entry = {
    date: string;
    role: Bi;
    org: Bi;
    note?: Bi;
    detail: Bi;
    /** outbound work links — one line under the role, in the reader's language */
    links?: Link[];
};

export const experience: { group: Bi; entries: Entry[] }[] = [
    {
        group: bi('Production & research', '제작 · 리서치'),
        entries: [
            {
                date: '2026.01 — 10',
                role: bi('Archival Assistant', '아카이브 어시스턴트'),
                org: bi(
                    '“The Dance” — feature documentary, Prof. Rachel Myers · New York / Seoul',
                    '〈The Dance〉 — 장편 다큐멘터리, Rachel Myers 교수 · 뉴욕 / 서울'
                ),
                note: bi('60%', '60%'),
                detail: bi(
                    'Sources and captures archival footage across formats and eras, screens material in New York media libraries and checks rights and condition, and maintains the structured research database the production works from.',
                    '여러 포맷, 여러 시대의 아카이브 영상을 찾아 캡처합니다. 뉴욕 미디어 라이브러리에서 자료를 확인하고 권리와 상태를 봅니다. 제작팀이 실제로 쓰는 리서치 데이터베이스를 관리합니다.'
                )
            },
            {
                date: '2026.08',
                role: bi('Co-creator', '공동 제작'),
                org: bi(
                    '“Walking into Nostalgia” — immersive media performance, with Milla, Winnie & Holly · New York',
                    '〈Walking into Nostalgia〉 — 몰입형 미디어 퍼포먼스, Milla·Winnie·Holly와 공동 제작 · 뉴욕'
                ),
                note: bi('Max/MSP 100%', 'Max/MSP 100%'),
                detail: bi(
                    'Co-created an immersive performance combining aerial contortion, operatic voice and archival film from four cultural traditions; designed the sound and coded the live interaction in Max/MSP.',
                    '공중 곡예와 오페라, 네 문화권의 아카이브 필름을 겹친 몰입형 공연. 공동 기획·제작과 사운드, Max/MSP 라이브 인터랙션 코딩을 맡았습니다.'
                )
            },
            {
                date: '2025.08 — 12',
                role: bi('Assistant Director & Interpreter', '조연출 · 통역'),
                org: bi('Musical “Blue Blind” · New York', '뮤지컬 〈Blue Blind〉 · 뉴욕'),
                note: bi('20%', '20%'),
                detail: bi(
                    'Supported blocking, table work and script notes; coordinated rehearsal schedules, production reports and communication between cast, creative and technical departments; tracked props and run-of-show.',
                    '블로킹과 테이블 리딩, 대본 노트로 연출을 보조했습니다. 리허설 일정과 프로덕션 리포트, 배우·크리에이티브·기술 파트 사이의 말을 옮겼고, 소품과 큐시트를 챙겼습니다.'
                )
            },
            {
                date: '2025',
                role: bi('Documentary — planning, production, camera, sound', '다큐멘터리 — 기획 · 제작 · 촬영 · 녹음'),
                org: bi(
                    '“A Portrait of Judson Memorial Church” — NYU Tisch group project · New York',
                    '〈A Portrait of Judson Memorial Church〉 — NYU 티시 그룹 프로젝트 · 뉴욕'
                ),
                note: bi('65%', '65%'),
                detail: bi(
                    'Wrote the research dossier and interview questions, recorded the archivist interview and B-roll, and assembled the cut with the church’s archival footage.',
                    '리서치 자료집과 인터뷰 질문지를 썼습니다. 아키비스트 인터뷰와 B-롤을 직접 촬영·녹음했고, 교회 아카이브 영상까지 모아 편집을 마쳤습니다.'
                )
            }
        ]
    },
    {
        group: bi('Editorial & social', '에디토리얼 · 소셜'),
        entries: [
            {
                date: '2026.08 — 12',
                role: bi('Video reporter, 4th Youth Press Corps', '청년기자단 4기 · 영상 트랙'),
                org: bi('National Theater of Korea (N-TALK) · Seoul', '국립극장 N톡 · 서울'),
                note: bi('100% solo', '1인 100%'),
                links: [
                    {
                        label: bi('Watch on YouTube Shorts', '유튜브 숏츠로 보기'),
                        href: 'https://youtube.com/shorts/5Pod8u-uurM?si=ZH_66OQFD_jqwFtk'
                    }
                ],
                detail: bi(
                    'Selected as an official youth reporter: plans, shoots and edits one-minute films on performances and spaces — including a review and a backstage tour of “Sinawi: Double Bill”, both published on the theater’s official website.',
                    '청년기자단 영상 트랙에 선발돼, 공연과 공간을 1분 안팎으로 소개하는 영상을 혼자 기획·촬영·편집합니다. 〈시나위: 더블빌〉 리뷰와 백스테이지 투어 두 편이 국립극장 공식 홈페이지에 실렸습니다.'
                )
            },
            {
                date: '2024.09 — 2025.09',
                role: bi('Social Media Assistant', '소셜미디어 어시스턴트'),
                org: bi('NYU Tisch Drama · New York', 'NYU 티시 드라마 · 뉴욕'),
                links: [
                    {
                        label: bi('Watch on TikTok', '틱톡으로 보기'),
                        href: 'https://www.tiktok.com/@meettischdrama/video/7434991564125900075'
                    }
                ],
                detail: bi(
                    'Produced short-form video for the department’s official TikTok (@meettischdrama) from concept through shoot and edit, appearing on camera as “Arts Rep Joyce”, and worked with communications staff to keep the channel’s voice consistent.',
                    '학과 공식 틱톡(@meettischdrama)의 숏폼을 기획·촬영·편집하고 ‘Arts Rep Joyce’로 직접 나왔습니다. 커뮤니케이션팀과 채널의 톤을 맞췄습니다.'
                )
            },
            {
                date: '2026.08',
                role: bi('Volunteer, Industry Team', '자원활동가 · 인더스트리팀'),
                org: bi(
                    'EIDF2026 — EBS International Documentary Festival · Seoul',
                    'EIDF2026 — EBS국제다큐영화제 · 서울'
                ),
                detail: bi(
                    'Supported on-site operations for the industry programme, including the K-DOCS pitching event, and wrote the minutes of the jury meeting.',
                    'K-DOCS 피칭을 비롯한 인더스트리 프로그램 현장을 도왔고, 심사위원 회의 회의록을 썼습니다.'
                )
            }
        ]
    },
    {
        group: bi('Design & teaching', '디자인 · 교육'),
        entries: [
            {
                date: '2025.06 — 09',
                role: bi('English Instructor', '영어 강사'),
                org: bi('Sehan Academy · Seoul', '세한아카데미 · 서울'),
                detail: bi(
                    'Taught argumentative writing to international high-school students and gave detailed editorial feedback on their drafts.',
                    '해외 고등학생에게 논증적 글쓰기를 가르치고, 초안마다 자세히 첨삭했습니다.'
                )
            },
            {
                date: '2023.04 — 10',
                role: bi('English Instructor', '영어 강사'),
                org: bi('Trophy 9 English Academy · Gyeonggi', 'Trophy 9 English Academy · 경기'),
                detail: bi(
                    'Developed English curricula for elementary students and tracked their progress.',
                    '초등학생 영어 커리큘럼을 만들고 학습 진도를 관리했습니다.'
                )
            },
            {
                date: '2022 — 2023',
                role: bi('Secretary of Design', '디자인 담당'),
                org: bi('Project Baby Love · Eugene, OR', 'Project Baby Love · 미국 오리건'),
                detail: bi(
                    'Designed social media assets, catalogues and magazines in Photoshop; kept branding consistent across print and digital, and trained new staff.',
                    'Photoshop으로 SNS 콘텐츠와 카탈로그, 매거진을 디자인했습니다. 인쇄와 디지털의 브랜딩을 맞췄고, 새 스태프를 가르쳤습니다.'
                )
            }
        ]
    }
];
