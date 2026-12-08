import Link from 'next/link';
import { ProjectCard } from '@/data/site';

export default function WorkCard({ project }: { project: ProjectCard }) {
    return (
        <article className="work-card">
            <span className="index">{project.index}</span>

            {project.plain ? (
                <div
                    className="work-media portrait"
                    aria-hidden="true"
                    style={{
                        display: 'grid',
                        alignContent: 'space-between',
                        background: '#F3F0EA',
                        aspectRatio: '4 / 5',
                        padding: '22px',
                        color: '#141414',
                    }}
                >
                    <span
                        style={{
                            fontFamily: 'JetBrains Mono, monospace',
                            fontSize: 9,
                            letterSpacing: '0.18em',
                            textTransform: 'uppercase',
                            color: '#6b675f',
                            display: 'flex',
                            justifyContent: 'space-between',
                            borderBottom: '1px solid #d6d0c4',
                            paddingBottom: 10,
                        }}
                    >
                        <span>Archive log</span>
                        <span>2026 —</span>
                    </span>
                    <span
                        style={{
                            fontFamily: 'Instrument Serif, serif',
                            fontStyle: 'italic',
                            fontSize: 'clamp(30px, 3.2vw, 46px)',
                            lineHeight: 1.05,
                            letterSpacing: '-0.01em',
                        }}
                    >
                        a shot that cannot be found again
                        <span style={{ color: '#8a857c' }}> is a shot that does not exist.</span>
                    </span>
                    <span
                        style={{
                            fontFamily: 'JetBrains Mono, monospace',
                            fontSize: 9,
                            letterSpacing: '0.16em',
                            textTransform: 'uppercase',
                            color: '#6b675f',
                            borderTop: '1px solid #d6d0c4',
                            paddingTop: 10,
                        }}
                    >
                        Research · Database · Rights
                    </span>
                </div>
            ) : (
                <div className="work-media">
                    <img src={project.cover} alt={project.coverAlt || project.title} loading="lazy" />
                </div>
            )}

            <div className="work-body">
                <div className="work-tags">
                    {project.tags.map((tag) => (
                        <span className="tag" key={tag}>
                            {tag}
                        </span>
                    ))}
                    <span className="tag">{project.year}</span>
                </div>
                <h3>
                    <Link href={`/work/${project.slug}`}>{project.title}</Link>
                </h3>
                <p className="work-ko ko">{project.ko}</p>
                <p className="work-desc">{project.desc}</p>
                <div className="work-foot">
                    <span className="mono">Case study</span>
                    <Link href={`/work/${project.slug}`} className="arrow" aria-label={`Open ${project.title}`}>
                        ↗
                    </Link>
                </div>
            </div>
        </article>
    );
}
