import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/lib/projects";
import FavoriteButton from "./favorite-button";

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;

  if (slug === "broken") {
    throw new Error("Something went wrong with this project.");
  }

  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  await new Promise((resolve) => setTimeout(resolve, 2000));

  return (
    <main className="p-8 bg-white text-black">
      <h1 className="mb-4 text-3xl font-bold">
        {project.name}
      </h1>

      <p className="mb-6">
        {project.description}
      </p>

      <FavoriteButton />

      <div className="mt-6">
        <Link href="/projects" className="text-blue-500 underline">
          Back to Projects
        </Link>
      </div>
    </main>
  );
}

