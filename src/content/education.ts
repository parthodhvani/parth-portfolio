import type { Certification, Education, Leadership } from "./types";

export const education: Education = {
  institution: "Government Engineering College, Patan",
  university: null,
  degree: "B.E. in Computer Science and Engineering",
  start: 2020,
  end: 2024,
  grade: "CGPA 7.50",
  location: "Patan, Gujarat",
};

export const leadership: Leadership = {
  role: "Training and Placement Coordinator",
  organisation: "Government Engineering College, Patan",
  start: 2023,
  end: 2024,
  highlights: [
    "Coordinated career development activities for students.",
    "Managed relationships with industry partners and academic departments.",
    "Organised workshops, seminars and training sessions.",
  ],
};

export const certifications: Certification[] = [
  {
    title: "Web Development Course",
    issuer: "Udemy",
    detail: "Course by Anglavu.",
  },
  {
    title: "Hackathon volunteer",
    issuer: "GEC Patan",
    detail: "Volunteered at the college hackathon.",
    year: 2024,
  },
  {
    title: "HTML, CSS and JavaScript internship course",
    issuer: "Online",
    detail: "One-month course.",
  },
];
