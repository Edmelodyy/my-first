
import Link from "next/link";

export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      <header>
        <h2>My Project Portfolio</h2>
        <p>Discover my web development projects.</p>

        <nav>
          <Link href="/">Home</Link>
          {" | "}
          <Link href="/projects">All Projects</Link>
        </nav>
      </header>

      <hr />

      {children}
    </div>
  );
}
