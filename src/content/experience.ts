import type { ExperienceItem } from "./types";

/** Newest first. Only add responsibilities that are documented. */
export const experience: ExperienceItem[] = [
  {
    company: "iFlair",
    role: "WordPress Backend Developer",
    start: "2026-05-06",
    end: null,
    highlights: [],
    stack: [],
  },
  {
    company: "Equest Solutions",
    role: "Junior WordPress Developer",
    start: "2025-07",
    end: "2026-03",
    highlights: [],
    stack: [],
  },
  {
    company: "Atlas Softweb Pvt. Ltd.",
    role: "Junior PHP / WordPress Developer",
    start: "2024-08",
    end: "2025-06",
    location: "Ahmedabad, India",
    highlights: [
      "Developed and optimised backend functionality in PHP for client websites.",
      "Built and customised WordPress themes from scratch to client specifications.",
      "Implemented new features and fixed bugs while keeping integrations with WordPress core and plugins stable.",
    ],
    stack: ["PHP", "WordPress", "MySQL"],
  },
  {
    company: "Ordex Technology Solution Inc.",
    role: "Backend Development Intern",
    start: "2024-01-20",
    end: "2024-07-01",
    location: "Ahmedabad, India",
    employmentType: "Internship",
    highlights: [
      "Hands-on backend development with PHP, MySQL, Laravel and WordPress.",
      "Assisted in developing and maintaining projects built on the Laravel framework.",
      "Worked with senior developers on database design and data flow.",
    ],
    stack: ["PHP", "Laravel", "MySQL", "WordPress"],
  },
];
