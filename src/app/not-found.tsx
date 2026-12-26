import Link from "next/link";

export default function NotFound() {
  return (
    <section className="band page-head missing">
      <p className="wire">
        <span>GET</span> <strong data-bad>404 Not Found</strong>
      </p>
      <h1 className="display">There&apos;s nothing at this address</h1>
      <p className="lede">The page may have moved, or the link may be wrong.</p>
      <div className="actions">
        <Link href="/" className="btn btn-main">
          Go home
        </Link>
        <Link href="/projects" className="btn">
          See my work
        </Link>
      </div>
    </section>
  );
}
