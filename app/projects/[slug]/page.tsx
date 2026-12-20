import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import BrandingDemo from "../../components/BrandingDemo";
import Footer from "../../components/Footer";
import Gallery from "../../components/Gallery";
import Header from "../../components/Header";
import PayoutFlow from "../../components/PayoutFlow";
import { getProject, projects } from "../../data/projects";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    openGraph: { images: [project.cover] },
  };
}

async function ProjectContent({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length];

  return (
    <main className="container project-page">
      <Link href="/#work" className="back">
        ← All work
      </Link>

      <header className="project-hero">
        <p className="label">{project.type}</p>
        <h1>{project.title}</h1>
        <p className="lead">{project.summary}</p>

        <dl className="project-meta">
          <div>
            <dt>My role</dt>
            <dd>{project.role}</dd>
          </div>
          <div>
            <dt>Company</dt>
            <dd>Trexo Fintech</dd>
          </div>
          <div>
            <dt>Built with</dt>
            <dd>{project.stack.join(", ")}</dd>
          </div>
        </dl>

        {project.liveUrl && (
          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="button live-link">
            Visit live site ↗
          </a>
        )}
      </header>

      <div className="project-cover">
        <Image src={project.cover} alt={`${project.title} screenshot`} width={1800} height={1030} priority sizes="100vw" />
      </div>

      <div className="project-columns">
        <section>
          <h2>The project</h2>
          {project.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </section>

        <section>
          <h2>What I did</h2>
          <ul className="checklist">
            {project.whatIDid.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      </div>

      {project.slug === "trexo-edge" && (
        <section className="project-flow">
          <h2>How a payout moves through it</h2>
          <p className="muted">
            I&apos;ve worked on most of these steps, from the screen that starts the payout to the
            callback and webhook at the end.
          </p>
          <PayoutFlow />
        </section>
      )}

      {project.slug === "white-label" && <BrandingDemo />}

      <Gallery screenshots={project.screenshots} />

      <section className="learnings">
        <h2>Things I learned along the way</h2>
        <div className="learning-grid">
          {project.learnings.map((item) => (
            <article key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <Link href={`/projects/${next.slug}`} className="next-project">
        <span>Next project</span>
        <strong>{next.title} →</strong>
      </Link>
    </main>
  );
}

export default function ProjectPage({ params }: Props) {
  return (
    <>
      <Header />
      <Suspense fallback={<main className="container project-page">Loading…</main>}>
        <ProjectContent params={params} />
      </Suspense>
      <Footer />
    </>
  );
}
