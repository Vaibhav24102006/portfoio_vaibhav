import type { Metadata } from "next";
import Link from "next/link";
import { ProjectVisual } from "@/components/site/parts";
import { PROJECTS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Work",
  description: "Security tools, a cybercrime complaint prototype and web projects by Vaibhav Jain.",
};

export default function ProjectsPage() {
  return (
    <>
      <section className="band page-head work-head">
        <h1 className="display">Work</h1>
        <p className="lede">Security tools and investigation work first, then two web projects.</p>
      </section>
      <section className="band paper">
        <div className="work-list">
          {PROJECTS.map((p, i) => (
            <article key={p.slug} className="work">
              <ProjectVisual project={p} eager={i === 0} sizes="(max-width: 900px) 92vw, 58vw" />
              <div className="work-text">
                <h2>
                  <Link href={`/projects/${p.slug}`} className="stretch">
                    {p.title}
                  </Link>
                </h2>
                <p>{p.summary}</p>
                <dl>
                  <div>
                    <dt>Type</dt>
                    <dd>{p.category}</dd>
                  </div>
                  <div>
                    <dt>Status</dt>
                    <dd>{p.status}</dd>
                  </div>
                  <div>
                    <dt>Built with</dt>
                    <dd>{p.stack.join(", ")}</dd>
                  </div>
                </dl>
                <span className="more" aria-hidden="true">
                  View details
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
