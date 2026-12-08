import { GetStaticPaths, GetStaticProps } from 'next';
import Link from 'next/link';
import AudioPlayer from '@/components/AudioPlayer';
import Layout from '@/components/Layout';
import Reveal from '@/components/Reveal';
import { projects, Project } from '@/data/content';
import { B } from '@/lib/i18n';

type Props = { project: Project; next: Project };

const heroClass = (ratio: Project['coverRatio']) =>
    ratio === 'wide'
        ? 'is-wide'
        : ratio === 'tall'
          ? 'is-tall'
          : ratio === 'sheet'
            ? 'is-sheet'
            : ratio === 'video'
              ? 'is-video'
              : '';

export default function CaseStudy({ project, next }: Props) {
    const plates = project.noHero ? project.plates : project.plates.filter((pl) => pl.src !== project.cover);

    return (
        <Layout
            title={project.title.en}
            description={project.summary.en}
            image={project.cover}
            path={`/work/${project.slug}/`}
        >
            <article className="case shell page-fade">
                <header className="case-head">
                    <div className="case-kicker">
                        <span className="label mono">{project.index}</span>
                        <span className="label">
                            <B v={project.roleLine} />
                        </span>
                    </div>
                    <h1 className="case-title">
                        <B v={project.title} />
                    </h1>
                    <p className="case-lead">
                        <B v={project.lead} />
                    </p>
                </header>

                {project.noHero ? null : (
                    <div className="case-hero">
                        <div className={`work-media ${heroClass(project.coverRatio)}`}>
                            <img src={project.cover} alt={project.coverAlt.en} />
                        </div>
                    </div>
                )}

                <dl className="case-meta">
                    {project.meta.map((m) => (
                        <div key={m.label.en}>
                            <dt>
                                <B v={m.label} />
                            </dt>
                            <dd>
                                <B v={m.value} />
                            </dd>
                        </div>
                    ))}
                </dl>

                {project.links && project.links.length > 0 ? (
                    <div className="case-link">
                        {project.links.map((l) => (
                            <a
                                className="text-link"
                                key={l.href}
                                href={l.href}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <B v={l.label} /> ↗
                            </a>
                        ))}
                    </div>
                ) : null}

                <div className="case-body">
                    {project.blocks.map((b) => (
                        <Reveal key={b.label.en}>
                            <section className="block">
                                <h2 className="block-label">
                                    <B v={b.label} />
                                </h2>
                                <ul className="block-lines">
                                    {b.lines.map((line) => (
                                        <li key={line.en}>
                                            <B v={line} />
                                        </li>
                                    ))}
                                </ul>
                            </section>
                        </Reveal>
                    ))}

                    {plates.length > 0 ? (
                        <div className="plates">
                            {plates.map((pl, i) => (
                                <Reveal key={pl.src}>
                                    <figure className={`plate ${pl.ratio ? `is-${pl.ratio}` : ''}`}>
                                        <div className="work-media">
                                            <img src={pl.src} alt={pl.alt.en} loading="lazy" />
                                        </div>
                                        <figcaption className="plate-cap">
                                            <span className="plate-num mono">{String(i + 1).padStart(2, '0')}</span>
                                            {pl.caption ? (
                                                <p>
                                                    <B v={pl.caption} />
                                                </p>
                                            ) : (
                                                <p className="sr-only">
                                                    <B v={pl.alt} />
                                                </p>
                                            )}
                                        </figcaption>
                                    </figure>
                                </Reveal>
                            ))}
                        </div>
                    ) : null}

                    {project.video ? (
                        <div className="media-block">
                            <video
                                controls
                                playsInline
                                preload="metadata"
                                poster={project.video.poster}
                                src={project.video.src}
                                className={project.video.vertical ? 'is-vertical' : undefined}
                            />
                            <div className="plate-cap">
                                <p>
                                    <B v={project.video.caption} />
                                </p>
                            </div>
                        </div>
                    ) : null}

                    {project.audio ? <AudioPlayer src={project.audio.src} label={project.audio.label} /> : null}

                    {project.ai ? (
                        <p className="ai-note">
                            <b>
                                <B v={{ en: 'Note', ko: '참고' }} />
                            </b>
                            <span>
                                <B v={project.ai} />
                            </span>
                        </p>
                    ) : null}
                </div>

                <nav className="case-next" aria-label="Next project">
                    <div className="label">
                        <B v={{ en: '( Next )', ko: '( 다음 작업 )' }} />
                    </div>
                    <Link href={`/work/${next.slug}/`}>
                        <span className="label mono">{next.index}</span>
                        <span className="nx-title">
                            <B v={next.title} />
                        </span>
                        <span className="nx-role">
                            <B v={next.roleLine} />
                        </span>
                    </Link>
                </nav>
            </article>
        </Layout>
    );
}

export const getStaticPaths: GetStaticPaths = async () => ({
    paths: projects.map((p) => ({ params: { slug: p.slug } })),
    fallback: false
});

export const getStaticProps: GetStaticProps<Props> = async ({ params }) => {
    const index = projects.findIndex((p) => p.slug === params?.slug);
    if (index < 0) return { notFound: true };
    const next = projects[(index + 1) % projects.length];
    return { props: { project: projects[index], next } };
};
