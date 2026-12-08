import { GetStaticPaths, GetStaticProps } from 'next';
import Link from 'next/link';
import AudioPlayer from '@/components/AudioPlayer';
import Layout from '@/components/Layout';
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
    const heroPlate = project.plates.find((pl) => pl.src === project.cover);
    const plates = project.plates.filter((pl) => pl.src !== project.cover);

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
                    <p className="alt-line">
                        <B v={project.title} />
                    </p>
                    <p className="case-lead">
                        <B v={project.lead} />
                    </p>
                </header>

                <div className="case-hero">
                    <div className={`work-media ${heroClass(project.coverRatio)}`}>
                        <img src={project.cover} alt={project.coverAlt.en} />
                    </div>
                </div>
                {heroPlate?.caption ? (
                    <div className="plate-cap" style={{ margin: '0 auto' }}>
                        <span className="plate-num">{project.index}</span>
                        <p>
                            <B v={heroPlate.caption} />
                        </p>
                    </div>
                ) : null}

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

                {project.link ? (
                    <div className="case-link">
                        <a
                            className="text-link"
                            href={project.link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <B v={project.link.label} /> ↗
                        </a>
                    </div>
                ) : null}

                <div className="case-body">
                    {project.sections.map((s) => (
                        <section className="section" key={s.label.en}>
                            <h2 className="section-label">
                                <B v={s.label} />
                            </h2>
                            <div className="section-body">
                                {s.body.map((para) => (
                                    <p key={para.en}>
                                        <B v={para} />
                                    </p>
                                ))}
                            </div>
                        </section>
                    ))}

                    {plates.length > 0 ? (
                        <div className="plates">
                            {plates.map((pl, i) => (
                                <figure className={`plate ${pl.ratio ? `is-${pl.ratio}` : ''}`} key={pl.src}>
                                    <div className="work-media">
                                        <img src={pl.src} alt={pl.alt.en} loading="lazy" />
                                    </div>
                                    <figcaption className="plate-cap">
                                        <span className="plate-num mono">
                                            {String(i + 1).padStart(2, '0')}
                                        </span>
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
                            <B v={next.roleLine} /> · {next.year}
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
