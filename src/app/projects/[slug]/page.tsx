import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Gallery from "@/components/site/Gallery";
import { Flow, ProjectVisual } from "@/components/site/parts";
import { getProject, PROJECTS } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const project = getProject((await params).slug);
  return project ? { title: project.title, description: project.summary } : {};
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const project = getProject((await params).slug);
  if (!project) notFound();
  const next = PROJECTS[(PROJECTS.indexOf(project) + 1) % PROJECTS.length];

  return (
    <article>
      <section className="band project-head">
        <Link href="/projects" className="back">
          All work
        </Link>
        <h1 className="display">{project.title}</h1>
        <p className="lede">{project.summary}</p>
        <dl className="meta">
          <div>
            <dt>Type</dt>
            <dd>{project.category}</dd>
          </div>
          <div>
            <dt>Status</dt>
            <dd>{project.status}</dd>
          </div>
          <div>
            <dt>Built with</dt>
            <dd>{project.stack.join(", ")}</dd>
          </div>
          {project.source && (
            <div>
              <dt>Source</dt>
              <dd>
                <a href={project.source} target="_blank" rel="noopener noreferrer">
                  View on GitHub
                </a>
              </dd>
            </div>
          )}
        </dl>
        {project.shots.length > 0 && <ProjectVisual project={project} eager sizes="(max-width: 1100px) 94vw, 1100px" />}
      </section>

      <section className="band paper project-body">
        <div className="prose">
          {project.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        {project.contribution && (
          <div className="contribution">
            <h2>What I did</h2>
            <p>{project.contribution}</p>
          </div>
        )}
      </section>

      {project.flow && (
        <section className="band">
          <h2 className="heading">How it works</h2>
          <Flow steps={project.flow} />
        </section>
      )}

      {(project.facts || project.limits) && (
        <section className="band paper split">
          {project.facts && (
            <div>
              <h2 className="heading">{project.facts.title}</h2>
              <table className="facts">
                <tbody>
                  {project.facts.rows.map(([k, v]) => (
                    <tr key={k}>
                      <th scope="row">{k}</th>
                      <td>{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {project.facts.note && <p>{project.facts.note}</p>}
            </div>
          )}
          {project.limits && (
            <div>
              <h2 className="heading">Known limits</h2>
              <ul className="plain">
                {project.limits.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </div>
          )}
        </section>
      )}

      {project.shots.length > 1 && (
        <section className="band">
          <h2 className="heading">Screens</h2>
          <Gallery shots={project.shots} />
        </section>
      )}

      <section className="band next">
        <p className="note">{project.shotNote}</p>
        <Link href={`/projects/${next.slug}`}>
          <span>Next project</span>
          <strong>{next.title}</strong>
        </Link>
      </section>
    </article>
  );
}
