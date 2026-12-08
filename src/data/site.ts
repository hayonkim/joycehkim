export type ProjectCard = {
    slug: string;
    index: string;
    title: string;
    ko: string;
    tags: string[];
    desc: string;
    cover?: string;
    coverAlt?: string;
    year: string;
    plain?: boolean;
};

export const projects: ProjectCard[] = [
    {
        slug: 'love-factory',
        index: '01',
        title: 'Love Factory',
        ko: '가상 팬덤 MD 패키지 — 기획 · 아트디렉팅',
        tags: ['AI Content', 'Packaging', 'Art Direction'],
        desc: "A fandom's world, made holdable. A first-package MD line for a hypothetical 2026 rookie — key visual, package system, three city editions, a teaser and a theme.",
        cover: '/images/lovefactory/keyvisual.webp',
        coverAlt: 'A grey linen-wrapped package box with embossed LOVE FACTORY lettering, photographed on a dark surface',
        year: '2026',
    },
    {
        slug: 'emu-war',
        index: '02',
        title: 'The Great Emu War (1932)',
        ko: 'AI 역사 숏폼 채널 — 에피소드 01',
        tags: ['AI Film', 'Short-form', 'History'],
        desc: 'A 60-second vertical short on a true and absurd history, drawn flat: style lock, character sheets, six generated scenes, an original score.',
        cover: '/images/emu/still-3.webp',
        coverAlt: 'Flat 2D cartoon of a soldier and a gunner facing a large emu on a red-dirt plain',
        year: '2026',
    },
    {
        slug: 'judson-church',
        index: '03',
        title: 'A Portrait of Judson Memorial Church',
        ko: '다큐멘터리 단편 — 기획 · 제작 · 촬영 · 녹음 (기여도 65%)',
        tags: ['Documentary', 'Archive', 'Production'],
        desc: "The Greenwich Village church that kept the sacred and the secular in the same room — told through its archivist, found footage and our own camera.",
        cover: '/images/judson/broll.webp',
        coverAlt: 'The brick facade of Judson Memorial Church on Washington Square South, with a pride banner in a ground-floor window',
        year: '2025',
    },
    {
        slug: 'the-dance',
        index: '04',
        title: 'The Dance',
        ko: '장편 다큐멘터리 아카이브 리서치',
        tags: ['Archive Research', 'Database', 'Documentary'],
        desc: 'Sourcing, verifying and cataloguing archival footage for a New York documentary — across formats, eras, and the libraries that hold them.',
        year: '2026 —',
        plain: true,
    },
];

export const capabilities = [
    {
        title: 'Brand & Content Planning',
        ko: '브랜드 · 콘텐츠 기획',
        body: 'Turning a world into a line-up: concept statements, content calendars, channel roles, and the rules that keep a series consistent from episode to episode.',
        items: ['Concept', 'Series', 'Channel'],
    },
    {
        title: 'Creative Production',
        ko: '크리에이티브 프로덕션',
        body: 'Shooting and editing short-form, coordinating crews, schedules and run-of-show, and carrying a piece from treatment to delivery.',
        items: ['Shoot', 'Edit', 'Coordination'],
    },
    {
        title: 'Archive & Research',
        ko: '아카이브 리서치',
        body: 'Finding, verifying and cataloguing footage across formats and eras — and building the database a production can actually work from.',
        items: ['Research', 'Database', 'Rights'],
    },
    {
        title: 'AI Workflow',
        ko: 'AI 제작 워크플로',
        body: 'Image, video and music generation with a locked visual language: reference-driven consistency, documented prompts, and honest labelling of what is generated.',
        items: ['Prompting', 'Consistency', 'Ethics'],
    },
];

export type ExperienceItem = {
    date: string;
    role: string;
    org: string;
    detail: string;
};

export const experience: { group: string; groupKo: string; items: ExperienceItem[] }[] = [
    {
        group: 'Production & Research',
        groupKo: '제작 · 리서치',
        items: [
            {
                date: '2026 —',
                role: 'Archival Assistant',
                org: '“The Dance” — feature documentary, Prof. Rachel Myers · New York',
                detail: 'Sources and captures archival footage across formats and eras, visits media libraries and archives to review and verify material, and maintains the structured research database the production works from.',
            },
            {
                date: '2026',
                role: 'Co-creator',
                org: 'Immersive media performance — with Milla, Winnie, Holly · New York',
                detail: 'Built an interactive performance, <Walking into Nostalgia>, on Max/MSP combining aerial contortion, operatic voice and archival film from four cultural traditions.',
            },
            {
                date: '2025.08 — 12',
                role: 'Assistant Director',
                org: '“Blue Blind” · New York',
                detail: 'Coordinates rehearsal schedules, production reports and communication across cast and creative departments; supports blocking, table work and rehearsal-room management; tracks props and run-of-show needs through live production.',
            },
            {
                date: '2025',
                role: 'Documentary — Planning, Production, Camera, Sound (65%)',
                org: '“A Portrait of Judson Memorial Church” · NYU Tisch group project',
                detail: 'Co-planned and produced a short documentary on Judson Memorial Church; wrote the research dossier and interview questions, recorded the archivist interview and B-roll, and assembled the cut with found footage.',
            },
        ],
    },
    {
        group: 'Editorial & Social',
        groupKo: '에디토리얼 · 소셜',
        items: [
            {
                date: '2026.08 — 12',
                role: 'Youth Press Corps, 4th class — video track',
                org: 'National Theater of Korea (N-TALK) · Seoul',
                detail: 'Selected as an official youth reporter: covers performances, festivals and exhibitions, producing one-minute short-form video and editorial content for YouTube Shorts and the theater’s own channels.',
            },
            {
                date: '2024 — 2026',
                role: 'Social Media Assistant',
                org: 'NYU Tisch Drama · New York',
                detail: 'Produces short-form video for the department’s official TikTok (@meettischdrama) from concept through shoot and edit — appearing on camera as “Arts Rep Joyce” — and works with communications staff to keep branding consistent across channels.',
            },
            {
                date: '2026.08',
                role: 'Volunteer, Industry Team',
                org: 'EIDF2026 — EBS International Documentary Festival · Seoul',
                detail: 'Supported on-site operations for the industry programme, including the K-DOCS pitching event connecting in-production documentary makers with festival and industry professionals.',
            },
        ],
    },
    {
        group: 'Design & Teaching',
        groupKo: '디자인 · 교육',
        items: [
            {
                date: '2025.06 — 09',
                role: 'English Instructor',
                org: 'Sehan Academy · Seoul',
                detail: 'Taught argumentative writing to international high-school students and gave detailed editorial feedback on drafts.',
            },
            {
                date: '2023.04 — 10',
                role: 'English Instructor',
                org: 'Trophy 9 English Academy · Gyeonggi',
                detail: 'Developed English curricula for elementary students and tracked their progress.',
            },
            {
                date: '2022.05 — 2024.08',
                role: 'Secretary of Design',
                org: 'Project Baby Love · Eugene, OR',
                detail: 'Designed social media assets, catalogues and magazines in Adobe Photoshop; kept branding consistent across print and digital, and trained new staff.',
            },
        ],
    },
];

export const site = {
    name: 'Joyce Hayon Kim',
    nameKo: '김하연',
    email: 'hk3973@nyu.edu',
    url: 'https://joycehayonkim.netlify.app',
    location: 'Seoul / New York',
};
