import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import { LINKS, NAV, SKILL_COLUMNS, SKILLS, TRAINING, type Project, type Step } from "@/lib/site";

export function Flow({ steps, compact }: { steps: Step[]; compact?: boolean }) {
  return (
    <ol className="flow" data-compact={compact || undefined}>
      {steps.map((s) => (
        <li key={s.name} data-end={s.end}>
          <strong>{s.name}</strong>
          <span>{s.note}</span>
        </li>
      ))}
    </ol>
  );
}

/** The project's lead image, or its workflow when no real screenshot exists. */
export function ProjectVisual({ project, eager, sizes }: { project: Project; eager?: boolean; sizes: string }) {
  const shot = project.shots[0];
  if (!shot) {
    return (
      <div className="visual visual-flow">
        <Flow steps={project.flow ?? []} compact />
      </div>
    );
  }
  return (
    <ViewTransition name={`shot-${project.slug}`} share="morph" default="none">
      <div className="visual">
        <Image
          src={shot.src}
          width={shot.width}
          height={shot.height}
          alt={shot.alt}
          sizes={sizes}
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : undefined}
        />
      </div>
    </ViewTransition>
  );
}

export function SkillMap() {
  return (
    <div className="skills">
      <table>
        <thead>
          <tr>
            <th scope="col">
              <span className="sr-only">Skill</span>
            </th>
            {SKILL_COLUMNS.map((c) => (
              <th key={c} scope="col">
                <span>{c}</span>
              </th>
            ))}
          </tr>
        </thead>
        {SKILLS.map((g) => (
          <tbody key={g.group}>
            <tr className="skill-group">
              <th colSpan={7} scope="rowgroup">
                {g.group}
              </th>
            </tr>
            {g.rows.map(([name, used]) => (
              <tr key={name}>
                <th scope="row">{name}</th>
                {SKILL_COLUMNS.map((c, i) => (
                  <td key={c} data-on={used.includes(i) || undefined}>
                    {used.includes(i) && <span className="sr-only">Used</span>}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        ))}
      </table>
    </div>
  );
}

export function TrainingList() {
  return (
    <ul className="training">
      {TRAINING.map((t) => (
        <li key={t.name}>
          <span>{t.kind}</span>
          <strong>{t.name}</strong>
          <p>{t.detail}</p>
        </li>
      ))}
    </ul>
  );
}

export function ContactLinks() {
  return (
    <ul className="contact-links">
      <li>
        <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">
          LinkedIn <span>vaibhav-jain-56b0b8328</span>
        </a>
      </li>
      <li>
        <a href={LINKS.github} target="_blank" rel="noopener noreferrer">
          GitHub <span>Vaibhav24102006</span>
        </a>
      </li>
      <li>
        <a href={LINKS.resume} target="_blank" rel="noopener noreferrer">
          Resume <span>PDF, 2 pages</span>
        </a>
      </li>
    </ul>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <p>Vaibhav Jain, Agra, India</p>
      <nav aria-label="Footer">
        {NAV.map((n) => (
          <Link key={n.href} href={n.href}>
            {n.label}
          </Link>
        ))}
        <a href={`mailto:${LINKS.email}`}>Email</a>
        <a href={LINKS.github} target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
        <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">
          LinkedIn
        </a>
      </nav>
    </footer>
  );
}
