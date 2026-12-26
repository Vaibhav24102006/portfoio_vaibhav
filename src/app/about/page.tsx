import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Timeline from "@/components/site/Timeline";
import { SkillMap, TrainingList } from "@/components/site/parts";
import { LINKS } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "Education, internships, training and research interests of Vaibhav Jain.",
};

export default function AboutPage() {
  return (
    <>
      <section className="band about-head">
        <div>
          <h1 className="display">About me</h1>
          <p className="lede">
            I spend most of my time understanding how systems break, how people exploit them, and how they can be made more
            resilient.
          </p>
          <p>
            I&apos;m a cybersecurity undergraduate from Agra. When an idea interests me, I usually end up building a
            prototype. Linux is where I break things, fix them, and occasionally break them again. Away from the screen
            I&apos;m at the gym.
          </p>
          <div className="actions">
            <Link href="/contact" className="btn btn-main">
              Contact me
            </Link>
            <a href={LINKS.resume} target="_blank" rel="noopener noreferrer" className="btn">
              Read my resume
            </a>
          </div>
        </div>
        <Image
          src="/portrait.webp"
          width={960}
          height={1200}
          alt="Vaibhav Jain"
          loading="eager"
          fetchPriority="high"
          sizes="(max-width: 900px) 70vw, 34vw"
        />
      </section>

      <section className="band paper split">
        <div>
          <h2 className="heading">Education</h2>
          <p className="big-line">Bachelor of Computer Applications, Cyber Security</p>
          <p>Poornima University, Jaipur</p>
          <p>2024 to 2027 (expected). CGPA 8.5</p>
        </div>
        <div>
          <h2 className="heading">What I&apos;m working toward</h2>
          <p className="big-line">A junior role in application security or web penetration testing</p>
          <p>
            Until then I&apos;m going deeper into authorization bugs, OAuth sign-in flows, and isolation between customers in
            shared systems. I&apos;m also testing how far a local AI model can help when every claim needs proof. There&apos;s
            more on that in <Link href="/cosmos">Cosmos</Link>.
          </p>
        </div>
      </section>

      <section className="band">
        <h2 className="heading">Internships, summer 2026</h2>
        <Timeline />
      </section>

      <section className="band paper">
        <h2 className="heading">Certificate and training</h2>
        <TrainingList />
      </section>

      <section className="band">
        <h2 className="heading">What I use, and where I&apos;ve used it</h2>
        <SkillMap />
      </section>
    </>
  );
}
