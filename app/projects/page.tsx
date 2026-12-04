
import Link from "next/link";
import { projects } from "@/lib/projects";

export default function ProjectsPage() {
  return (
    <main>
      <h1>My Projects</h1>
      <p>Explore my personal and academic projects.</p>

      {projects.map((project) => (
        <div key={project.slug}>
          <h2>{project.name}</h2>
          <p>{project.description}</p>

          <Link href={`/projects/${project.slug}`}>
            View Project →
          </Link>
          <hr />
        </div>
      ))}

      <Link href="/">Back to Home</Link>
    </main>
  );
}
