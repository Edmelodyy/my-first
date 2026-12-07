
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/lib/projects";
import FavoriteButton from "./favorite-button";

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;

  // Demo error: intentionally trigger the error screen.
  if (slug === "broken") {
    throw new Error("Something went wrong while loading this project.");
  }

  const project = projects.find(
    (item) => item.slug === slug
  );

  if (!project) {
    notFound();
  }

  // Demo delay: wait 2 seconds to show loading.tsx.
  await new Promise((resolve) => setTimeout(resolve, 2000));

  return (
    <main>
      <h1>{project.name}</h1>

      <p>{project.description}</p>

      <FavoriteButton />

      <br />
      <br />

      <Link href="/projects">
        ← Back to Projects
      </Link>
    </main>
  );
}
