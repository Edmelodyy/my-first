
export type Project = {
  slug: string;
  name: string;
  description: string;
};

export const projects: Project[] = [
  {
    slug: "lifenest",
    name: "LifeNEST",
    description:
      "LifeNEST is a personal productivity application that helps users organize daily tasks, track habits, manage goals, and save important notes in one place.",
  },
  {
    slug: "safepath",
    name: "SafePath",
    description:
      "SafePath is a campus safety application that allows students to report incidents, monitor safety concerns, and help create a safer learning environment.",
  },
  {
    slug: "student-registration",
    name: "Student Registration System",
    description:
      "A web application that allows students to register their personal information, select their academic program, and submit registration details.",
  },
];
