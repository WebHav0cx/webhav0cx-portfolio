import { profile } from "@/data/profile";
import { skillGroups } from "@/data/skills";
import { researchInterests } from "@/data/research";
import { experience } from "@/data/experience";

/** Keep titles concise; distribute relevant topics across the pages that cover them. */
export const pageSeo = {
  home: {
    title: `${profile.name} | React & Next.js Software Engineer | ${profile.alias}`,
    description: `${profile.name} (${profile.alias}), software engineer working with React, Next.js, TypeScript and Tailwind CSS. Explore frontend projects and machine learning research.`,
  },
  about: {
    title: `About ${profile.name} — Software Engineer`,
    description: `Meet ${profile.name} (${profile.alias}), a Computer Engineering graduate pursuing an MSc in Computer Science at the University of Ibadan, specialising in Software Engineering.`,
  },
  experience: {
    title: "Frontend Engineering, Networking & Security Experience",
    description: `${profile.name}’s frontend development with Vue.js, Next.js, Zustand and Zod, plus networking, web application security and IT infrastructure experience.`,
  },
  projects: {
    title: "Software Projects — Nexus & MedAtlas",
    description: `Explore ${profile.name}’s Nexus school management platform and MedAtlas healthcare identity and discovery initiative, with screenshots and live application previews.`,
  },
  research: {
    title: "Machine Learning & Software Engineering Research",
    description: `Explore ${profile.name}’s ANN and SVM research on gas-flaring pollution prediction, alongside MSc interests in software architecture, intelligent systems and formal methods.`,
  },
};

/** Confirmed tools and areas only. Technologies currently being explored are excluded. */
export const engineeringTopics = [
  ...new Set([
    "Software engineering",
    "Software development",
    "Frontend engineering",
    "Frontend development",
    "Web application development",
    "Responsive web development",
    ...skillGroups.flatMap((group) => group.items),
    ...experience.flatMap((role) => role.technologies),
  ]),
];

export const undergraduateResearchTopics = [
  "Machine learning",
  "Supervised learning",
  "Artificial Neural Networks (ANN)",
  "Support Vector Machines (SVM)",
  "Environmental modelling",
  "Gas flaring",
  "Pollution concentration prediction",
];

/** Research directions are topics of interest, not claims of completed publications. */
export const researchTopics = [
  ...new Set([...undergraduateResearchTopics, ...researchInterests]),
];
