import type { Metadata } from "next";
import CopyEmail from "@/components/site/CopyEmail";
import { ContactLinks } from "@/components/site/parts";
import { LINKS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Email, LinkedIn, GitHub and resume for Vaibhav Jain.",
};

export default function ContactPage() {
  return (
    <section className="band contact-page">
      <h1 className="display">Get in touch</h1>
      <p className="lede">
        I&apos;m looking for junior roles in application security and web penetration testing. Email is the best way to
        reach me.
      </p>
      <a className="email-big" href={`mailto:${LINKS.email}`}>
        {LINKS.email.split("@")[0]}
        <wbr />@{LINKS.email.split("@")[1]}
      </a>
      <div className="actions">
        <a className="btn btn-main" href={`mailto:${LINKS.email}`}>
          Write an email
        </a>
        <CopyEmail />
      </div>
      <ContactLinks />
    </section>
  );
}
