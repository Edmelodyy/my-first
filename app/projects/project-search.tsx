"use client";

import { useState } from "react";
import Link from "next/link";
import type { Project } from "@/lib/projects";

export default function ProjectSearch({
  projects,
}: {
  projects: Project[];
}) {
  const [search, setSearch] = useState("");

  const filteredProjects = projects.filter((project) => {
    const searchText = search.toLowerCase().trim();

    return (
      project.name.toLowerCase().includes(searchText) ||
      project.description.toLowerCase().includes(searchText)
    );
  });

  return (
    <div>
      <input
        type="text"
        placeholder="Search projects..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full border border-gray-300 rounded-lg p-3 mb-6 text-black"
      />

      <div className="space-y-4">
        {filteredProjects.length > 0 ? (
          filteredProjects.map((project) => (
            <div
              key={project.slug}
              className="border rounded-lg p-4"
            >
              <h2 className="text-xl font-bold">
                {project.name}
              </h2>

              <p className="my-2">
                {project.description}
              </p>

              <Link
                href={`/projects/${project.slug}`}
                className="text-blue-600 underline"
              >
                View Project →
              </Link>
            </div>
          ))
        ) : (
          <p className="text-gray-500">
            No projects found.
          </p>
        )}
      </div>
    </div>
  );
}