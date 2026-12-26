import Link from "next/link";
import AccessMatrix from "@/components/site/AccessMatrix";
import Lab from "@/components/site/Lab";
import Timeline from "@/components/site/Timeline";
import { ContactLinks, ProjectVisual, SkillMap } from "@/components/site/parts";
import { getProject, LINKS, PROJECTS, RESEARCH } from "@/lib/site";

const FEATURED = ["anglebot", "forensicflow", "research-harness"].map((slug) => getProject(slug)!);

export default function Home() {
  return (
    <>
      <section className="hero">
        <h1>
          <span>Vaibhav</span> <span>Jain</span>
        </h1>
        <div className="hero-grid">
          <div className="hero-text">
            <p className="role">Application Security / Web Security Research</p>
            <p className="lede">
              I look for the places where a web app forgets to check who&apos;s asking. I&apos;m studying cybersecurity in
              Jaipur, I report bugs through responsible disclosure, and I build security tools in Python.
            </p>
            <div className="actions">
              <Link href="/projects" className="btn btn-main">
                View projects
              </Link>
              <a href={LINKS.resume} download="Vaibhav_Jain_Resume.pdf" className="btn">
                Download resume
              </a>
            </div>
            <p className="social">
              <a href={LINKS.github} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
              <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
            </p>
          </div>
          <AccessMatrix />
        </div>
      </section>

      <section className="band paper" aria-labelledby="work">
        <div className="band-head">
          <h2 id="work" className="heading">
            Selected work
          </h2>
          <Link href="/projects">All {PROJECTS.length} projects</Link>
        </div>
        <div className="featured">
          {FEATURED.map((p) => (
            <article key={p.slug} className="card">
              <ProjectVisual project={p} sizes="(max-width: 900px) 92vw, 60vw" />
              <div>
                <h3>
                  <Link href={`/projects/${p.slug}`} className="stretch">
                    {p.title}
                  </Link>
                </h3>
                <p>{p.summary}</p>
                <p className="sub">
                  {p.status}. {p.stack.join(", ")}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="band research" aria-labelledby="research">
        <div>
          <h2 id="research" className="heading">
            Security research
          </h2>
          <p className="lede">
            Since 2026 I&apos;ve submitted more than 10 findings through responsible-disclosure programs, all on targets I was
            authorized to test. At least one has been accepted or confirmed.
          </p>
          <p>Details stay private. These are the questions I ask.</p>
        </div>
        <dl className="questions">
          {RESEARCH.map((r) => (
            <div key={r.name}>
              <dt>{r.name}</dt>
              <dd>{r.question}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="band paper" aria-labelledby="experience">
        <h2 id="experience" className="heading">
          Internships, summer 2026
        </h2>
        <Timeline />
      </section>

      <section className="band" id="skills" aria-labelledby="skills-title">
        <h2 id="skills-title" className="heading">
          What I use, and where I&apos;ve used it
        </h2>
        <SkillMap />
      </section>

      <section className="band lab-band" id="lab" aria-labelledby="lab-title">
        <div className="band-head">
          <h2 id="lab-title" className="heading">
            The lab
          </h2>
          <p>A 3D room I built for this site. Pick a place to look around.</p>
        </div>
        <Lab />
      </section>

      <section className="band contact-band" aria-labelledby="contact">
        <h2 id="contact" className="display">
          Hiring for application security?
        </h2>
        <p className="lede">I&apos;m looking for junior roles in application security and web penetration testing.</p>
        <a className="btn btn-main" href={`mailto:${LINKS.email}`}>
          Email me
        </a>
        <ContactLinks />
      </section>
    </>
  );
}
