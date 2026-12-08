export type Bi = { en: string; ko: string };
export const bi = (en: string, ko: string): Bi => ({ en, ko });

export const site = {
    name: 'Joyce Hayon Kim',
    nameKo: '김하연',
    role: bi('Video · Social · Archive research', '영상 · 소셜 · 아카이브 리서치'),
    email: 'hk3973@nyu.edu',
    instagram: '@joyceehkimm_',
    instagramUrl: 'https://www.instagram.com/joyceehkimm_/',
    linkedin: 'https://www.linkedin.com/in/joycehayonkim/',
    url: 'https://joycehayonkim.netlify.app',
    place: bi('Seoul / New York', '서울 / 뉴욕')
};

export const nav = [
    { href: '/#work', label: bi('Selected work', '주요 작업') },
    { href: '/about', label: bi('About', '소개') },
    { href: '/experience', label: bi('Experience', '경력') }
];

export const hero = {
    statement: [
        bi(
            'I make video about performance — the part that happens backstage as much as on it.',
            '공연에 관한 영상을 만듭니다. 무대 위만큼 무대 뒤의 이야기도 함께 다룹니다.'
        ),
        bi(
            'Shooting, editing and archive research, in Korean and English, from Seoul and New York.',
            '촬영 · 편집 · 아카이브 리서치를 한국어와 영어로, 서울과 뉴욕에서.'
        )
    ],
    label: bi('( Seoul · New York )', '( 서울 · 뉴욕 )')
};

export type Meta = { label: Bi; value: Bi };
export type Plate = { src: string; alt: Bi; caption?: Bi; ratio?: 'wide' | 'land' | 'square' | 'tall' | 'sheet' };
export type Section = { label: Bi; body: Bi[] };

export type Project = {
    slug: string;
    index: string;
    title: Bi;
    /** secondary line in the list caption: role, collaborators, year */
    roleLine: Bi;
    year: string;
    summary: Bi;
    cover: string;
    coverAlt: Bi;
    coverRatio: 'land' | 'wide' | 'video' | 'sheet' | 'tall';
    lead: Bi;
    meta: Meta[];
    sections: Section[];
    plates: Plate[];
    video?: { src: string; poster: string; caption: Bi; vertical?: boolean };
    audio?: { src: string; label: Bi };
    link?: { label: Bi; href: string };
    ai?: Bi;
};

export const projects: Project[] = [
    {
        slug: 'walking-into-nostalgia',
        index: '01',
        title: bi('Walking into Nostalgia', '노스탤지어 속으로 걷다'),
        roleLine: bi('Co-creator, with Milla, Winnie & Holly', 'Milla · Winnie · Holly와 공동 제작'),
        year: '2026',
        summary: bi(
            'A performance you walk into: aerial contortion overhead, an operatic voice, and archival film from four traditions answering both, live.',
            '걸어 들어가는 공연. 머리 위의 공중 곡예, 오페라의 목소리, 네 문화권의 아카이브 필름이 실시간으로 서로에게 응답합니다.'
        ),
        cover: '/images/nostalgia/stage.webp',
        coverAlt: bi(
            'A performer on an aerial hoop in front of a projected archival image, another performer standing below in the same room',
            '투사된 아카이브 영상 앞에서 공중 후프에 올라간 연기자와 그 아래 서 있는 또 다른 연기자'
        ),
        coverRatio: 'wide',
        lead: bi(
            'An immersive media performance made in New York in August 2026 with Milla, Winnie and Holly. Aerial work, an operatic voice and archival film from four cultural traditions shared one room and answered each other live.',
            '2026년 8월 뉴욕에서 Milla·Winnie·Holly와 함께 만든 몰입형 미디어 퍼포먼스. 공중 곡예, 오페라의 목소리, 네 문화권의 아카이브 필름이 한 공간에서 서로에게 실시간으로 응답했습니다.'
        ),
        meta: [
            { label: bi('Year', '연도'), value: bi('2026.08', '2026.08') },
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
        sections: [
            {
                label: bi('( What it is )', '( 무엇인가 )'),
                body: [
                    bi(
                        'The concept reads nostalgia not as private longing but as something collective and spatial: migration, inheritance, and the footage a culture keeps of itself. Archive films from four traditions were projected onto the set, and the performers moved inside them rather than in front of them.',
                        '이 작업은 노스탤지어를 개인의 그리움이 아니라 이주와 문화유산을 아우르는 집단적·공간적 경험으로 다시 읽습니다. 네 문화권의 아카이브 필름을 세트에 투사하고, 연기자들은 그 앞이 아니라 그 안에서 움직였습니다.'
                    ),
                    bi(
                        'Four people made it together — Milla, Winnie, Holly and me — with each of us holding a different material: the body, the voice, the image, the system that made them talk.',
                        '네 사람이 함께 만들었습니다. Milla·Winnie·Holly와 저는 각각 몸, 목소리, 이미지, 그리고 그것들이 서로 대화하게 만드는 시스템을 맡았습니다.'
                    )
                ]
            },
            {
                label: bi('( What I did )', '( 맡은 일 )'),
                body: [
                    bi(
                        'I co-created the piece and took the sound and the interaction design. In Max/MSP I mapped live movement and voice to the projected footage so the archive responded to the performers instead of running beside them.',
                        '공동 제작자로 사운드와 상호작용 설계를 맡았습니다. Max/MSP에서 라이브 움직임과 목소리를 투사 영상에 매핑해, 아카이브가 공연 옆에서 재생되는 대신 공연에 반응하도록 만들었습니다.'
                    ),
                    bi(
                        'I learned Max/MSP for this piece, sitting with a Stony Brook professor until the patch did what the room needed. Most of the work was in the failures: a gesture that read as noise, a clip that arrived a beat late, and the delay that finally made it feel like memory.',
                        'Max/MSP는 이 작업을 위해 스토니브룩대 교수님을 찾아가 배웠습니다. 패치가 공간에 필요한 일을 할 때까지 붙잡고 있었고, 대부분의 시간은 실패에 관한 것이었습니다. 잡음으로 읽히던 제스처, 한 박자 늦게 도착하던 클립, 그리고 마침내 그것을 기억처럼 느껴지게 만든 딜레이.'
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
                caption: bi('The performance in August 2026.', '2026년 8월의 공연.'),
                ratio: 'wide'
            },
            {
                src: '/images/nostalgia/projection.webp',
                alt: bi(
                    'A performer lit by overlapping projections on a scrim, archive footage spilling across the fabric',
                    '스크림 위로 겹친 투사광을 받은 연기자와 천 위로 번지는 아카이브 영상'
                ),
                caption: bi('Archive film mapped onto the set, not beside it.', '세트 옆이 아니라 세트 위에 매핑된 아카이브 영상.'),
                ratio: 'land'
            }
        ]
    },
    {
        slug: 'judson-church',
        index: '02',
        title: bi('A Portrait of Judson Memorial Church', '저드슨 메모리얼 교회 초상'),
        roleLine: bi('Documentary short — planning, production, camera, sound', '다큐멘터리 단편 — 기획 · 제작 · 촬영 · 녹음'),
        year: '2025',
        summary: bi(
            'The Greenwich Village church that kept the sacred and the secular in one room — told through its archivist, its own archive, and our camera.',
            '성스러운 것과 세속적인 것을 한 방에 둔 그리니치빌리지의 교회. 아키비스트의 인터뷰, 교회가 보관해 온 기록, 그리고 우리의 카메라로 그렸습니다.'
        ),
        cover: '/images/judson/poster.webp',
        coverAlt: bi(
            'Documentary title card over a stained-glass rose window lit violet and gold',
            '보라와 금빛으로 빛나는 스테인드글라스 장미창 위의 다큐멘터리 타이틀'
        ),
        coverRatio: 'video',
        lead: bi(
            'Judson Memorial Church has stood on Washington Square since 1890 and has spent most of that time in the middle of the argument — art, protest, care, dance. Our short goes looking for the room where that happens, guided by the church’s archivist.',
            '저드슨 메모리얼 교회는 1890년부터 워싱턴 스퀘어에 서 있었고, 그 시간의 대부분을 논쟁의 한가운데에서 보냈습니다. 예술, 시위, 돌봄, 춤. 이 단편은 그 일이 벌어지는 방을 교회의 아키비스트와 함께 찾아갑니다.'
        ),
        meta: [
            { label: bi('Year', '연도'), value: bi('2025', '2025') },
            { label: bi('Form', '형태'), value: bi('Documentary short — NYU Tisch group project', '다큐멘터리 단편 — NYU 티시 그룹 프로젝트') },
            {
                label: bi('Role', '역할'),
                value: bi('Planning · Production · Camera · Sound', '기획 · 제작 · 촬영 · 녹음')
            },
            { label: bi('Contribution', '기여'), value: bi('65%', '65%') }
        ],
        sections: [
            {
                label: bi('( What it is )', '( 무엇인가 )'),
                body: [
                    bi(
                        'A short documentary about a church that has never been only a church: Judson has hosted dance, theatre, AIDS ministry and decades of protest, and it keeps all of it in its own archive. The film is built from that material and from the person who looks after it.',
                        '한때 교회였을 뿐인 적이 없는 교회에 관한 단편입니다. 저드슨은 춤과 연극, 에이즈 사역, 수십 년의 시위를 품어 왔고 그 전부를 자기 아카이브에 보관하고 있습니다. 이 영상은 그 자료와, 그 자료를 지키는 사람으로 만들어졌습니다.'
                    )
                ]
            },
            {
                label: bi('( What I did )', '( 맡은 일 )'),
                body: [
                    bi(
                        'With the group I wrote the research dossier and the interview questions, recorded the archivist interview and the B-roll, and assembled the cut with footage from the church’s own archive. Sixty-five percent of the piece: planning, production, camera, sound.',
                        '그룹과 함께 리서치 자료집과 인터뷰 질문지를 썼고, 아키비스트 인터뷰와 B-롤을 촬영·녹음했으며, 교회 아카이브의 자료와 함께 편집을 맡았습니다. 기획·제작·촬영·녹음까지 65%를 담당했습니다.'
                    ),
                    bi(
                        'What the archive taught me: a church that documents itself this carefully is making an argument about what it is. The edit is only the last place that argument becomes visible.',
                        '아카이브가 가르쳐 준 것: 이렇게 꼼꼼하게 자신을 기록해 온 교회는 자신이 무엇인지에 대해 계속 주장하고 있다는 것입니다. 편집은 그 주장이 마지막으로 눈에 보이게 되는 자리일 뿐이었습니다.'
                    )
                ]
            }
        ],
        plates: [
            {
                src: '/images/judson/poster.webp',
                alt: bi('Documentary title card over a stained-glass window', '스테인드글라스 위의 다큐멘터리 타이틀'),
                caption: bi('Title card, cut from the church’s own imagery.', '교회의 이미지로 만든 타이틀 카드.'),
                ratio: 'wide'
            },
            {
                src: '/images/judson/broll.webp',
                alt: bi(
                    'The brick facade of Judson Memorial Church on Washington Square South, a pride banner in a ground-floor window',
                    '워싱턴 스퀘어 사우스에 있는 저드슨 메모리얼 교회의 벽돌 파사드와 1층 창가의 무지개 깃발'
                ),
                caption: bi('Washington Square South — the facade the film keeps returning to.', '워싱턴 스퀘어 사우스. 영상이 계속 돌아오는 파사드.'),
                ratio: 'land'
            }
        ],
        link: {
            label: bi('Watch the short on Google Drive', '구글 드라이브에서 영상 보기'),
            href: 'https://drive.google.com/file/d/1wx5cIG6v5fv1WNEWQfQlZHW1Umd0gULH/view'
        }
    },
    {
        slug: 'love-factory',
        index: '03',
        title: bi('LOVE FACTORY', '러브 팩토리'),
        roleLine: bi('Spec MD package — concept, art direction, AI image & music', '가상 MD 패키지 — 기획 · 아트디렉팅 · AI 이미지·음악'),
        year: '2026',
        summary: bi(
            'A first merchandise line for a hypothetical 2026 rookie: one key visual, a package system, three city editions, a teaser and a theme.',
            '가상의 2026년 신인을 위한 첫 MD 라인. 키비주얼 하나에서 패키지 시스템, 세 도시 에디션, 티저와 테마곡까지.'
        ),
        cover: '/images/lovefactory/keyvisual.webp',
        coverAlt: bi(
            'A grey linen-wrapped package box with an embossed LOVE FACTORY mark, photographed on a dark surface',
            '어두운 배경 위, LOVE FACTORY가 음각된 회색 리넨 패키지 박스'
        ),
        coverRatio: 'land',
        lead: bi(
            'A spec project, not a client one: I invented a rookie and gave them the thing every fandom wants on day one — a first package that looks like the label designed it.',
            '의뢰받은 작업이 아니라 직접 기획한 스펙 프로젝트입니다. 신인을 한 명 만들어 내고, 팬덤이 데뷔 첫날부터 원하는 것을 만들어 줬습니다. 레이블이 직접 디자인한 것처럼 보이는 첫 패키지.'
        ),
        meta: [
            { label: bi('Year', '연도'), value: bi('2026', '2026') },
            { label: bi('Form', '형태'), value: bi('Fandom MD package — fictional artist, AI-assisted', '팬덤 MD 패키지 — 가상 아티스트 · AI 제작') },
            { label: bi('Role', '역할'), value: bi('Concept · Art direction · Image & music generation', '기획 · 아트디렉팅 · 이미지·음악 생성') },
            {
                label: bi('Output', '결과물'),
                value: bi('Key visual, 3 editions, teaser, 30s theme', '키비주얼 · 3개 에디션 · 티저 · 30초 테마')
            }
        ],
        sections: [
            {
                label: bi('( What it is )', '( 무엇인가 )'),
                body: [
                    bi(
                        'Grey linen box, embossed mark, film keyring, photocard set, a Seoul edition and a Bangkok edition — the grammar of a first package, made whole so it could be judged as one object rather than a mood board.',
                        '회색 리넨 박스, 음각 로고, 필름 키링, 포토카드 세트, 서울 에디션과 방콕 에디션. 무드보드가 아니라 하나의 물건으로 판단될 수 있도록, 첫 패키지의 문법을 끝까지 완성했습니다.'
                    )
                ]
            },
            {
                label: bi('( How it was made )', '( 어떻게 만들었나 )'),
                body: [
                    bi(
                        'The rule was one visual language and no wandering. A single key visual decided the palette, the type and the props, and every piece was cut from it. The set stays believable because it stays boring in the right places: the same emboss, the same paper, the same three greys.',
                        '규칙은 하나였습니다. 하나의 시각 언어, 흔들리지 않기. 키비주얼 하나가 팔레트와 서체, 소품을 결정했고 모든 결과물은 거기서 잘라 나왔습니다. 세트가 그럴듯해 보이는 이유는 맞아야 할 곳에서 적당히 지루하기 때문입니다. 같은 음각, 같은 종이, 같은 세 가지 회색.'
                    )
                ]
            },
            {
                label: bi('( What is generated )', '( 무엇이 생성되었나 )'),
                body: [
                    bi(
                        'All images, the theme and the teaser were generated with AI, then art-directed, retouched and assembled by hand. Nothing here uses a real artist, a real label or a real logo.',
                        '모든 이미지와 테마, 티저는 AI로 생성한 뒤 직접 아트디렉팅하고 보정해 조립했습니다. 실제 아티스트나 레이블, 로고는 쓰지 않았습니다.'
                    )
                ]
            }
        ],
        plates: [
            {
                src: '/images/lovefactory/keyvisual.webp',
                alt: bi('Grey linen package box with embossed LOVE FACTORY lettering on a dark surface', '어두운 배경 위, LOVE FACTORY가 음각된 회색 리넨 박스'),
                caption: bi('Key visual — the object the whole set is cut from.', '키비주얼. 세트 전체가 여기서 잘려 나옵니다.'),
                ratio: 'land'
            },
            {
                src: '/images/lovefactory/keyvisual-light.webp',
                alt: bi('The same package opened on a pale green surface, a necklace and a photo frame inside', '연한 초록 배경에서 열린 같은 패키지와 그 안의 목걸이, 포토 프레임'),
                caption: bi('The same box, opened.', '같은 박스, 열린 모습.'),
                ratio: 'land'
            },
            {
                src: '/images/lovefactory/seoul.webp',
                alt: bi('Seoul edition: a fold-out card with a city skyline drawing, a keyring and a ticket stub', '서울 에디션. 도시 스카이라인을 그린 접지 카드와 키링, 티켓'),
                caption: bi('Seoul edition.', '서울 에디션.'),
                ratio: 'land'
            },
            {
                src: '/images/lovefactory/bangkok.webp',
                alt: bi('Bangkok edition: a fold-out card with a temple skyline, two charms and a ticket stub', '방콕 에디션. 사원 스카이라인을 그린 접지 카드와 참 두 개, 티켓'),
                caption: bi('Bangkok edition.', '방콕 에디션.'),
                ratio: 'land'
            },
            {
                src: '/images/lovefactory/layout.webp',
                alt: bi('Flat-lay of the full package system: box, photocards, keyring, stickers, acrylic charms and film frames', '박스와 포토카드, 키링, 스티커, 아크릴 참, 필름 프레임을 펼쳐 놓은 패키지 시스템'),
                caption: bi('The package system, flat.', '패키지 시스템 전체.'),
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
        },
        ai: bi(
            'Made with AI — key visual, packaging renders, teaser and theme generated; concept, art direction and assembly by hand.',
            'AI로 제작 — 키비주얼·패키지 렌더·티저·테마는 생성, 기획·아트디렉팅·조립은 직접.'
        )
    },
    {
        slug: 'emu-war',
        index: '04',
        title: bi('The Great Emu War (1932)', '위대한 에뮤 전쟁 (1932)'),
        roleLine: bi('AI history short — episode 01, 60 seconds', 'AI 역사 숏폼 — 에피소드 01, 60초'),
        year: '2026',
        summary: bi(
            'In 1932 Australia sent soldiers with machine guns against twenty thousand emus. The emus won. Sixty seconds, drawn flat.',
            '1932년, 호주는 기관총을 든 군인들을 2만 마리의 에뮤에게 보냈습니다. 에뮤가 이겼습니다. 60초, 납작한 그림으로.'
        ),
        cover: '/images/emu/still-3.webp',
        coverAlt: bi(
            'Flat 2D cartoon of two soldiers with a machine gun facing three emus on a red-dirt plain',
            '붉은 흙 평원에서 기관총을 든 두 군인과 마주한 세 마리 에뮤를 그린 플랫 2D 그림'
        ),
        coverRatio: 'tall',
        lead: bi(
            'Episode one of a history channel that tells true stories that sound made up. The absurdity is in the facts, so the drawing stays flat and the voice stays calm.',
            '있을 수 없는 것처럼 들리지만 실제로 일어난 일을 다루는 역사 채널의 첫 에피소드. 우스움은 사실 쪽에 있으므로 그림은 납작하게, 목소리는 담담하게 두었습니다.'
        ),
        meta: [
            { label: bi('Year', '연도'), value: bi('2026', '2026') },
            { label: bi('Form', '형태'), value: bi('Vertical short-form, 60s — episode 01 of a series', '세로형 숏폼 60초 — 시리즈 에피소드 01') },
            { label: bi('Role', '역할'), value: bi('Concept · Style lock · Generation · Edit', '기획 · 스타일 설계 · 생성 · 편집') },
            { label: bi('Output', '결과물'), value: bi('6 scenes, character sheets, original score', '6개 장면 · 캐릭터 시트 · 오리지널 스코어') }
        ],
        sections: [
            {
                label: bi('( What it is )', '( 무엇인가 )'),
                body: [
                    bi(
                        'Australia really did deploy soldiers with Lewis guns against emus in 1932, and really did lose. A sixty-second vertical film tells it in the register of a nature documentary that has given up.',
                        '호주는 1932년 실제로 루이스 기관총을 든 병력을 에뮤에게 투입했고, 실제로 졌습니다. 60초 세로 영상은 체념한 자연 다큐멘터리의 어조로 그 일을 전합니다.'
                    )
                ]
            },
            {
                label: bi('( How it was made )', '( 어떻게 만들었나 )'),
                body: [
                    bi(
                        'I locked the look first — a flat 2D palette, one line weight, a fixed set of characters — then built six scenes to that lock so the film reads as one piece rather than six separate generations. The score was generated and cut to the edit.',
                        '먼저 룩을 고정했습니다. 플랫한 2D 팔레트, 하나의 선 굵기, 정해진 캐릭터 세트. 그 다음 여섯 장면을 그 규칙 안에서 만들어, 영상이 여섯 번의 따로 생성이 아니라 한 편으로 읽히게 했습니다. 스코어는 생성한 뒤 편집에 맞춰 잘랐습니다.'
                    ),
                    bi(
                        'The joke only works if nobody winks. So the soldiers keep their stiff little faces, the emus keep winning, and the narrator never once says the word “absurd”.',
                        '아무도 윙크하지 않아야 이 농담이 성립합니다. 그래서 군인들은 굳은 얼굴을 유지하고, 에뮤는 계속 이기고, 내레이션은 끝까지 “황당하다”고 말하지 않습니다.'
                    )
                ]
            }
        ],
        plates: [
            {
                src: '/images/emu/still-3.webp',
                alt: bi('Two soldiers aiming a machine gun at emus on a red plain', '붉은 평원에서 에뮤를 향해 기관총을 겨눈 두 군인'),
                caption: bi('Scene 03 — the first engagement.', '장면 03 — 첫 교전.'),
                ratio: 'tall'
            },
            {
                src: '/images/emu/still-1.webp',
                alt: bi('A soldier standing in a wheat field beside a machine gun, an emu in the distance', '밀밭에 선 군인과 기관총, 멀리 있는 에뮤'),
                caption: bi('Scene 01.', '장면 01.')
            },
            {
                src: '/images/emu/still-5.webp',
                alt: bi('Two emus walking away across the plain as a soldier watches', '군인이 지켜보는 가운데 평원을 가로질러 걸어가는 두 마리 에뮤'),
                caption: bi('Scene 05 — the withdrawal.', '장면 05 — 철수.')
            },
            {
                src: '/images/emu/contact-sheet.webp',
                alt: bi('Contact sheet of six generated scenes with facing emu and soldier portraits', '여섯 장면과 에뮤·군인 초상이 함께 놓인 콘택트 시트'),
                caption: bi('Contact sheet — the six scenes and the character sheets they were drawn from.', '콘택트 시트 — 여섯 장면과 그 근거가 된 캐릭터 시트.')
            }
        ],
        video: {
            src: '/media/emu-war-60s.mp4',
            poster: '/images/emu/still-3.webp',
            vertical: true,
            caption: bi('The film, 60 seconds, vertical.', '영상, 60초, 세로형.')
        },
        ai: bi(
            'Made with AI — images, animation and score generated; style lock, direction, edit and subtitles by hand.',
            'AI로 제작 — 이미지·애니메이션·스코어는 생성, 스타일 설계·연출·편집·자막은 직접.'
        )
    },
    {
        slug: 'the-dance',
        index: '05',
        title: bi('The Dance', '더 댄스'),
        roleLine: bi('Feature documentary — archival assistant to Prof. Rachel Myers', '장편 다큐멘터리 — Rachel Myers 교수 아카이브 어시스턴트'),
        year: '2026',
        summary: bi(
            'Finding the footage a documentary will be built from, and building the sheet that lets the edit find it again.',
            '다큐멘터리가 딛고 설 영상을 찾아내고, 편집이 그 영상을 다시 꺼내 쓸 수 있는 시트를 만듭니다.'
        ),
        cover: '/images/dance/sheet.webp',
        coverAlt: bi(
            'A production research spreadsheet: timecodes, source links, what is said and what is seen, row after row',
            '타임코드와 출처 링크, 발화와 화면 내용이 행마다 이어진 제작용 리서치 스프레드시트'
        ),
        coverRatio: 'sheet',
        lead: bi(
            'A feature documentary in production, directed by Prof. Rachel Myers. My part is the archive: what exists, where it lives, whether we can use it, and where in the film it belongs.',
            '제작 중인 장편 다큐멘터리. Rachel Myers 교수가 연출합니다. 제 몫은 아카이브입니다. 무엇이 존재하는지, 어디에 있는지, 쓸 수 있는지, 그리고 영상의 어디에 놓일지.'
        ),
        meta: [
            { label: bi('Period', '기간'), value: bi('2026.01 — 2026.10', '2026.01 — 2026.10') },
            { label: bi('Form', '형태'), value: bi('Feature documentary, in production', '장편 다큐멘터리, 제작 중') },
            { label: bi('Role', '역할'), value: bi('Archive research · database · shoot tracking', '아카이브 리서치 · DB 구축 · 촬영 데이터 트래킹') },
            { label: bi('Contribution', '기여'), value: bi('60%', '60%') }
        ],
        sections: [
            {
                label: bi('( What it is )', '( 무엇인가 )'),
                body: [
                    bi(
                        'A documentary that depends on material shot long before anyone knew it would be needed: interviews, performances, news, home footage, scattered across libraries, archives and dead links.',
                        '누군가 필요하게 될 줄 알기 훨씬 전에 찍힌 자료에 기대는 다큐멘터리입니다. 인터뷰, 공연, 뉴스, 홈비디오가 도서관과 아카이브, 끊긴 링크 사이에 흩어져 있습니다.'
                    )
                ]
            },
            {
                label: bi('( What I did )', '( 맡은 일 )'),
                body: [
                    bi(
                        'I visit media libraries in New York to screen material and check rights and condition, capture and catalogue what we keep, and maintain the research database — one sheet per subject, with timecode, source, what is said and what is seen — so the edit can pull a clip without asking me.',
                        '뉴욕의 미디어 라이브러리를 직접 방문해 자료를 보고 권리와 상태를 확인하고, 남길 자료를 캡처해 목록화하고, 리서치 데이터베이스를 관리합니다. 인물별로 한 시트씩, 타임코드와 출처, 무슨 말이 나오고 무엇이 보이는지를 기록해 두어 편집팀이 저에게 묻지 않고 클립을 꺼내 쓸 수 있게 합니다.'
                    ),
                    bi(
                        'I also track what we shoot and judge, editorially, what to chase next. That judgment is the part I did not expect: deciding which of forty fragments actually carries the film is a directing question wearing a spreadsheet.',
                        '촬영분도 트래킹하고, 다음에 무엇을 더 찾아야 할지 편집자적 관점에서 판단합니다. 이 판단이 예상하지 못했던 부분이었습니다. 마흔 개의 파편 중 어느 것이 영화를 실제로 끌고 가는지 정하는 일은, 스프레드시트를 쓴 연출 문제였습니다.'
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
                caption: bi('One page of the working sheet — timecode, source, what is said, what is seen.', '작업용 시트의 한 페이지 — 타임코드, 출처, 발화, 화면.'),
                ratio: 'sheet'
            }
        ]
    }
];

export const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug);

/* ------------------------------------------------------------------ about */

export const about = {
    label: bi('( About )', '( 소개 )'),
    statement: bi(
        'Theatre taught me how to watch. The camera gave me something to do about it.',
        '연극은 보는 법을 가르쳐 주었고, 카메라는 그걸로 할 일을 만들어 주었습니다.'
    ),
    portraitAlt: bi('Joyce Hayon Kim, photographed outside a shuttered shopfront in Seoul', '서울의 닫힌 상점 앞에서 촬영한 김하연'),
    paragraphs: [
        bi(
            'I’m Joyce — 김하연 — a video maker and content planner finishing a BFA in Theatre Studies at NYU Tisch. I grew up between Seoul and Oregon, so moving a story from one language into another is the part of the work I’m least afraid of.',
            '저는 뉴욕대 티시 연극학과에서 학사를 마무리하고 있는 영상 제작자이자 콘텐츠 기획자, 김하연입니다. 서울과 미국 오리건을 오가며 자라서, 이야기를 한 언어에서 다른 언어로 옮기는 일은 제가 가장 덜 두려워하는 부분입니다.'
        ),
        bi(
            'Most of what I make is short: a minute on a National Theater of Korea performance, a studio-day episode for my department’s TikTok, sixty seconds on a war Australia lost to birds. I plan, shoot, edit and subtitle those alone, which means I know what a cut costs before I promise it.',
            '주로 만드는 것은 짧은 영상입니다. 국립극장 공연을 다룬 1분, 학과 공식 틱톡의 스튜디오 데이 에피소드, 호주가 새에게 진 전쟁을 다룬 60초. 기획부터 촬영, 편집, 자막까지 혼자 하기 때문에, 약속하기 전에 한 컷에 드는 비용을 먼저 압니다.'
        ),
        bi(
            'The other half of my work is archival. For a feature documentary I go into libraries, screen material, check what can be used, and keep the sheet the edit depends on. It taught me that the story is usually decided at the sourcing stage, not in the edit.',
            '나머지 절반은 아카이브 작업입니다. 장편 다큐멘터리를 위해 도서관에 직접 들어가 자료를 보고, 쓸 수 있는지 확인하고, 편집이 의지하는 시트를 유지합니다. 이야기는 대개 편집이 아니라 자료를 고르는 단계에서 결정된다는 것을 배웠습니다.'
        ),
        bi(
            'I’d like to keep working where those two meet: content that an institution or an artist puts their name on, carried from the first idea to the subtitle file by one person who knows where every piece came from.',
            '앞으로도 그 두 지점이 만나는 곳에서 일하고 싶습니다. 기관이나 아티스트가 이름을 걸고 내보내는 콘텐츠를, 모든 조각이 어디서 왔는지 아는 한 사람이 첫 아이디어부터 자막 파일까지 끌고 가는 일.'
        )
    ],
    strengths: [
        {
            title: bi('End to end, alone', '혼자서 끝까지'),
            body: bi('Planning, shooting, editing and subtitling a piece without a crew — and saying so when it needs one.', '기획·촬영·편집·자막을 팀 없이 끝내고, 팀이 필요한 순간에는 그렇다고 말합니다.')
        },
        {
            title: bi('Official channels', '공식 채널'),
            body: bi('Work published on the National Theater of Korea’s site and on NYU Tisch Drama’s official TikTok.', '국립극장 공식 홈페이지와 NYU 티시 드라마 공식 틱톡에 게재된 작업.')
        },
        {
            title: bi('Korean and English', '한국어와 영어'),
            body: bi('Interviews, subtitles and live interpretation between the two — including on a musical’s production team.', '두 언어 사이의 인터뷰·자막·현장 통역. 뮤지컬 제작팀 현장 포함.')
        },
        {
            title: bi('Archive research', '아카이브 리서치'),
            body: bi('Sourcing, rights checks and a database that a production can actually work from.', '자료 조사와 권리 확인, 그리고 제작팀이 실제로 쓰는 데이터베이스.')
        }
    ],
    education: [
        {
            year: '2022 — 2026.12',
            title: bi('New York University, Tisch School of the Arts', '뉴욕대학교 티시 예술대학'),
            body: bi('BFA, Theatre Studies (Honors) — expected December 2026', '연극학 BFA (Honors) — 2026년 12월 졸업 예정')
        },
        {
            year: '2026.09 —',
            title: bi('Yonsei University — exchange', '연세대학교 — 교환학생'),
            body: bi('Media and Communication, GLOBEX track', '언론영상 트랙 (GLOBEX)')
        },
        {
            year: '2022.06',
            title: bi('South Eugene High School', '사우스 유진 고등학교'),
            body: bi('GPA 3.98 · National Honor Society · Rotary Interact', 'GPA 3.98 · National Honor Society · Rotary Interact')
        }
    ],
    tools: 'CapCut · Final Cut Pro · Premiere Pro · Photoshop · Illustrator · Canva · Figma · Max/MSP',
    languages: bi('Korean (native) · English (native level)', '한국어 (원어민) · 영어 (원어민 수준)')
};

/* ------------------------------------------------------------- experience */

export type Entry = {
    date: string;
    role: Bi;
    org: Bi;
    note?: Bi;
    detail: Bi;
};

export const experience: { group: Bi; entries: Entry[] }[] = [
    {
        group: bi('Production & research', '제작 · 리서치'),
        entries: [
            {
                date: '2026.01 — 10',
                role: bi('Archival Assistant', '아카이브 어시스턴트'),
                org: bi('“The Dance” — feature documentary, Prof. Rachel Myers · New York / Seoul', '“The Dance” — 장편 다큐멘터리, Rachel Myers 교수 · 뉴욕 / 서울'),
                note: bi('60%', '60%'),
                detail: bi(
                    'Sources and captures archival footage across formats and eras, screens material in New York media libraries and checks rights and condition, and maintains the structured research database the production works from.',
                    '여러 포맷과 시대의 아카이브 영상을 찾아 캡처하고, 뉴욕 미디어 라이브러리에서 자료를 확인하며 권리와 상태를 검토합니다. 제작팀이 실제로 쓰는 구조화된 리서치 데이터베이스를 관리합니다.'
                )
            },
            {
                date: '2026.08',
                role: bi('Co-creator', '공동 제작'),
                org: bi('“Walking into Nostalgia” — immersive media performance, with Milla, Winnie & Holly · New York', '“노스탤지어 속으로 걷다” — 몰입형 미디어 퍼포먼스, Milla·Winnie·Holly와 공동 제작 · 뉴욕'),
                note: bi('Max/MSP 100%', 'Max/MSP 100%'),
                detail: bi(
                    'Co-created an immersive performance combining aerial contortion, operatic voice and archival film from four cultural traditions; designed the sound and coded the live interaction in Max/MSP.',
                    '공중 곡예와 오페라, 네 문화권의 아카이브 필름을 결합한 몰입형 공연을 공동 기획·제작하고, 사운드 설계와 Max/MSP 라이브 상호작용 코딩을 맡았습니다.'
                )
            },
            {
                date: '2025.08 — 12',
                role: bi('Assistant Director & Interpreter', '조연출 · 통역'),
                org: bi('Musical “Blue Blind” · New York', '뮤지컬 “Blue Blind” · 뉴욕'),
                note: bi('20%', '20%'),
                detail: bi(
                    'Supported blocking, table work and script notes; coordinated rehearsal schedules, production reports and communication between cast, creative and technical departments; tracked props and run-of-show.',
                    '블로킹과 테이블 리딩, 대본 노트로 연출을 보조하고, 리허설 일정과 프로덕션 리포트, 배우·크리에이티브·기술 파트 간 커뮤니케이션을 조율했습니다. 소품과 큐시트를 관리했습니다.'
                )
            },
            {
                date: '2025',
                role: bi('Documentary — planning, production, camera, sound', '다큐멘터리 — 기획 · 제작 · 촬영 · 녹음'),
                org: bi('“A Portrait of Judson Memorial Church” — NYU Tisch group project · New York', '“저드슨 메모리얼 교회 초상” — NYU 티시 그룹 프로젝트 · 뉴욕'),
                note: bi('65%', '65%'),
                detail: bi(
                    'Wrote the research dossier and interview questions, recorded the archivist interview and B-roll, and assembled the cut with the church’s archival footage.',
                    '리서치 자료집과 인터뷰 질문지를 쓰고, 아키비스트 인터뷰와 B-롤을 촬영·녹음했으며, 교회 아카이브 영상과 함께 편집을 완성했습니다.'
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
                detail: bi(
                    'Selected as an official youth reporter: plans, shoots and edits one-minute films on performances and spaces — including a review and a backstage tour of “Sinawi: Double Bill”, both published on the theater’s official website.',
                    '공식 청년기자단 영상 트랙으로 선발되어 공연과 공간을 다루는 1분 내외 영상을 단독으로 기획·촬영·편집했습니다. “시나위: 더블빌” 리뷰와 백스테이지 투어 두 편이 국립극장 공식 홈페이지에 게재되었습니다.'
                )
            },
            {
                date: '2024.09 — 2025.09',
                role: bi('Social Media Assistant', '소셜미디어 어시스턴트'),
                org: bi('NYU Tisch Drama · New York', 'NYU 티시 드라마 · 뉴욕'),
                detail: bi(
                    'Produced short-form video for the department’s official TikTok (@meettischdrama) from concept through shoot and edit, appearing on camera as “Arts Rep Joyce”, and worked with communications staff to keep the channel’s voice consistent.',
                    '학과 공식 틱톡(@meettischdrama)의 숏폼 영상을 기획부터 촬영·편집까지 제작하고 “Arts Rep Joyce”로 출연했으며, 커뮤니케이션팀과 함께 채널의 톤을 일관되게 유지했습니다.'
                )
            },
            {
                date: '2026.08',
                role: bi('Volunteer, Industry Team', '자원활동가 · 인더스트리팀'),
                org: bi('EIDF2026 — EBS International Documentary Festival · Seoul', 'EIDF2026 — EBS국제다큐영화제 · 서울'),
                detail: bi(
                    'Supported on-site operations for the industry programme, including the K-DOCS pitching event, and wrote the minutes of the jury meeting.',
                    'K-DOCS 피칭을 포함한 인더스트리 프로그램 현장 운영을 지원하고 심사위원 회의 회의록을 작성했습니다.'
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
                    '해외 고등학생을 대상으로 논증적 글쓰기를 지도하고 초안에 대한 상세한 첨삭을 제공했습니다.'
                )
            },
            {
                date: '2023.04 — 10',
                role: bi('English Instructor', '영어 강사'),
                org: bi('Trophy 9 English Academy · Gyeonggi', 'Trophy 9 English Academy · 경기'),
                detail: bi(
                    'Developed English curricula for elementary students and tracked their progress.',
                    '초등학생 대상 영어 커리큘럼을 개발하고 학습 진도를 관리했습니다.'
                )
            },
            {
                date: '2022.05 — 2024.08',
                role: bi('Secretary of Design', '디자인 담당'),
                org: bi('Project Baby Love · Eugene, OR', '프로젝트 베이비 러브 · 미국 오리건'),
                detail: bi(
                    'Designed social media assets, catalogues and magazines in Photoshop; kept branding consistent across print and digital, and trained new staff.',
                    'Photoshop으로 SNS 콘텐츠와 카탈로그, 매거진을 디자인하고 인쇄물과 디지털 전반의 브랜딩을 일관되게 유지했으며 신규 스태프를 교육했습니다.'
                )
            }
        ]
    }
];
