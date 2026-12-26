import type { Metadata } from "next";
import Link from "next/link";
import CosmosScene from "@/components/site/CosmosScene";

export const metadata: Metadata = {
  title: "Cosmos",
  description: "Three questions in application security that Vaibhav Jain keeps coming back to.",
};

const CHAPTERS = [
  {
    id: "horizon",
    name: "Horizon",
    question: "Where does your data end and mine begin?",
    text: "Thousands of companies can share one app and one database. The line between them is only a check in the code, repeated on every request. I look for the request where it's missing.",
    link: { href: "/#research", label: "How I test for it" },
  },
  {
    id: "cosmos",
    name: "Cosmos",
    question: "How does one app trust another about who you are?",
    text: "Signing in with another account sends you through several systems, each trusting the last. A loose redirect or a swapped token anywhere on that path can hand over an account.",
    link: { href: "/#research", label: "What I look for" },
  },
  {
    id: "infinity",
    name: "Infinity",
    question: "What if a machine did the searching, but had to prove it?",
    text: "There are more paths through an app than one person can test. A local AI model can suggest where to look. I'm building a harness that throws out every suggestion it can't back with evidence.",
    link: { href: "/projects/research-harness", label: "See the research harness" },
  },
];

export default function CosmosPage() {
  return (
    <div className="cosmos">
      <CosmosScene />
      <nav className="cosmos-nav" aria-label="Chapters">
        {CHAPTERS.map((c) => (
          <a key={c.id} href={`#${c.id}`}>
            {c.name}
          </a>
        ))}
      </nav>
      <h1 className="sr-only">Cosmos: three questions I keep coming back to</h1>
      {CHAPTERS.map((c) => (
        <section key={c.id} id={c.id} className="chapter">
          <h2>
            <span>{c.name}</span>
            {c.question}
          </h2>
          <p>{c.text}</p>
          <Link href={c.link.href}>{c.link.label}</Link>
        </section>
      ))}
    </div>
  );
}
