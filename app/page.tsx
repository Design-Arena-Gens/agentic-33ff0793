import Link from "next/link";

const highlights = [
  {
    title: "Fast Decisions",
    body:
      "Built with a decisive workflow so you can move from idea to launch without friction."
  },
  {
    title: "Modern Stack",
    body:
      "Powered by Next.js, React, and TypeScript—ready to deploy instantly to Vercel."
  },
  {
    title: "Human Friendly",
    body:
      "Clean design and thoughtful content that welcome every visitor with a smile."
  }
];

export default function HomePage() {
  return (
    <main className="page">
      <section className="hero">
        <span className="tagline">Hey there 👋</span>
        <h1>Welcome to your autonomous starter site.</h1>
        <p>
          This interface was spun up instantly, giving you a launchpad for
          anything you want to build next. Customize it, ship it, and share it.
        </p>
        <div className="actions">
          <Link className="primary" href="https://nextjs.org/docs" target="_blank">
            Explore Next.js Docs
          </Link>
          <Link className="secondary" href="https://vercel.com/dashboard" target="_blank">
            Open Vercel Dashboard
          </Link>
        </div>
      </section>

      <section className="grid">
        {highlights.map((highlight) => (
          <article key={highlight.title}>
            <h2>{highlight.title}</h2>
            <p>{highlight.body}</p>
          </article>
        ))}
      </section>

      <footer className="footer">
        <p>
          Crafted autonomously with{" "}
          <span role="img" aria-label="sparkles">
            ✨
          </span>{" "}
          and ready for your ideas.
        </p>
      </footer>
    </main>
  );
}
