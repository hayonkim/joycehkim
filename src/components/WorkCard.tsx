import Link from 'next/link';
import { ProjectCard } from '@/data/site';

export default function WorkCard({ project }: { project: ProjectCard }) {
    return (
        <article className="work-card">
            <span className="index">{project.index}</span>

            {project.plain ? (
                <div className="work-media portrait" aria-hidden="true" style={{ display: 'grid', placeItems: 'center', background: '#F3F0EA', aspectRatio: '4 / 5' }}>
                    <span
                        style={{
                            fontFamily: 'Instrument Serif, serif',
                            fontStyle: 'italic',
                            fontSize: 'clamp(28px, 3vw, 44px)',
                            color: '#141414',
                            lineHeight: 1.1,
                            textAlign: 'center',
                            padding: '0 12%',
                        }}
                    >
                        archive,
                        <br />
                        verified.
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
