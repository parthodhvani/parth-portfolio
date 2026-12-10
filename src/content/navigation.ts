export const sectionNav = [
  { id: "about", label: "About" },
  { id: "technologies", label: "Technologies" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "capabilities", label: "Capabilities" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
] as const;

export type SectionId = (typeof sectionNav)[number]["id"];
