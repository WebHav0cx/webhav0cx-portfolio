export type GalleryImage = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};
export type StoryBlock = { title: string; text: string };
export type Project = {
  slug: string;
  name: string;
  category: string;
  deploymentUrl: string;
  preview: {
    imageUrl: string;
    fallbackImage: string;
    placeholderImage: string;
    revision: string;
    refreshSeconds: number;
    embed: boolean;
  };
  summary: string;
  statement: string;
  status: string;
  overview: string;
  problem: string;
  solution: string;
  features: StoryBlock[];
  architecture: StoryBlock[];
  contributions: string[];
  technologies: string[];
  challenges: StoryBlock[];
  lessons: string[];
  gallery: GalleryImage[];
  gallerySlots: string[];
};

/** URLs and capture settings live here; add confirmed stack and contributions when supplied. */
function preview(slug: string) {
  return {
    imageUrl: `/api/project-preview/${slug}`,
    fallbackImage: `/images/previews/${slug}.jpg`,
    placeholderImage: `/images/previews/${slug}-fallback.svg`,
    revision: "1",
    refreshSeconds: 86400,
    embed: true,
  };
}
export const projects: Project[] = [
  {
    slug: "nexus",
    name: "Nexus",
    category: "School Management Platform",
    deploymentUrl: "https://nexus-school-mangement-system.vercel.app/",
    preview: preview("nexus"),
    summary:
      "Bringing school administration, academic workflows and parent communication into one coordinated experience.",
    statement: "One school. Many roles. A connected experience.",
    status: "Deployed preview · feature scope under review",
    overview:
      "Nexus is a multi-role school management platform designed to support school administration, teachers, students’ parents and academic operations through a centralised digital system. Its scope includes distinct administrative, teacher and parent experiences within a multi-tenant school context.",
    problem:
      "School operations cross several boundaries: administrators organise people and academic structures, teachers manage classroom activity, and parents need timely information. Attendance, results and communication become difficult to coordinate when each role works in isolation. A single action can require input, review and visibility from different people.",
    solution:
      "Nexus brings these responsibilities into role-specific experiences connected by shared workflows. Attendance illustrates the intended coordination: a teacher marks attendance, an administrator approves it, and a parent receives a notification. The scope below reflects the supplied project brief; a deployed landing page is available, while feature-by-feature implementation remains to be verified.",
    features: [
      {
        title: "Role-specific workspaces",
        text: "Administrative, teacher and parent experiences, with dashboards shaped around each role’s responsibilities.",
      },
      {
        title: "School administration",
        text: "Multi-tenant school management, students, parents, teachers, classes, subjects and academic sessions.",
      },
      {
        title: "Attendance coordination",
        text: "Teacher attendance marking, administrative approval and parent notification as a connected workflow.",
      },
      {
        title: "Academic operations",
        text: "Assignments, academic results and grading within the platform’s stated functional scope.",
      },
      {
        title: "School communication",
        text: "Announcements, messaging and parent notification workflows across the school community.",
      },
    ],
    architecture: [
      {
        title: "Frontend organisation",
        text: "Document the actual route structure, reusable UI, state boundaries and role-specific layouts here once implementation details are supplied.",
      },
      {
        title: "Tenant & role boundaries",
        text: "The project scope includes multiple schools and user roles. Tenant resolution, authentication and access enforcement mechanisms require implementation verification.",
      },
      {
        title: "API & data workflows",
        text: "Add verified API contracts, loading and failure states, and the attendance approval lifecycle. No backend framework, database or authentication provider is assumed.",
      },
    ],
    contributions: [],
    technologies: [],
    challenges: [
      {
        title: "Coordinating responsibility",
        text: "An engineering question to document: how does attendance move between teacher input, administrative approval and parent visibility without ambiguity?",
      },
      {
        title: "Keeping school contexts separate",
        text: "An engineering question to document: how are tenant context and role-specific access represented and verified in the actual implementation?",
      },
    ],
    lessons: [],
    gallery: [],
    gallerySlots: [
      "Administrative workspace",
      "Teacher attendance workflow",
      "Parent experience",
    ],
  },
  {
    slug: "medatlas",
    name: "MedAtlas",
    category: "Healthcare Technology Platform",
    deploymentUrl: "https://medatlas-theta.vercel.app/",
    preview: preview("medatlas"),
    summary:
      "Exploring a connected healthcare identity and discovery network, with coordination at its core.",
    statement: "Better connections. More coordinated care.",
    status: "Initiative · proposed direction",
    overview:
      "MedAtlas is a healthcare technology initiative focused on improving healthcare identity, discovery and coordination across providers. Its proposed direction connects hospitals, clinics, laboratories and diagnostic centres through a coordinated identity and discovery network.",
    problem:
      "Healthcare information is fragmented across facilities. Finding an appropriate provider and coordinating patient identity across separate organisations can be difficult. Connectivity constraints add another layer of complexity, while access to medical information requires deliberate boundaries and accountability.",
    solution:
      "The proposed network combines provider discovery with a unique medical identity and coordinated access. Provider-local medical records remain an important concept: MedAtlas aims to improve interoperability and coordination rather than simply replace existing hospital management or electronic medical record systems. The functionality described here is proposed unless implementation evidence is added.",
    features: [
      {
        title: "Provider discovery",
        text: "Proposed location-based discovery of hospitals, clinics, laboratories and diagnostic centres.",
      },
      {
        title: "Coordinated medical identity",
        text: "Proposed unique medical identity, NIN verification and duplicate identity prevention. Verification and identity matching mechanisms remain to be documented.",
      },
      {
        title: "Offline-first workflows",
        text: "Proposed support for work under limited connectivity, with background synchronisation when a connection becomes available.",
      },
      {
        title: "Provider-local records",
        text: "A direction that respects provider-local medical records while improving coordination between organisations.",
      },
      {
        title: "Authorised, auditable access",
        text: "Authorisation and auditability are design concerns. Implemented controls, consent flows and audit mechanisms have not been supplied.",
      },
    ],
    architecture: [
      {
        title: "Provider integration",
        text: "Document the confirmed system boundaries, integration contracts and ownership of provider-local data. The diagram is conceptual and does not specify a deployed topology.",
      },
      {
        title: "Identity & verification",
        text: "Add the actual verification flow, identity reconciliation approach and duplicate prevention decisions once confirmed. No NIN integration or security guarantee is claimed.",
      },
      {
        title: "Offline & synchronisation",
        text: "Record the implemented local storage, synchronisation policy, conflict handling and recovery behaviour. These are proposed architecture topics, not confirmed mechanisms.",
      },
      {
        title: "Access & accountability",
        text: "Document authorisation boundaries and audit events from the actual implementation, including who can access which data and under what conditions.",
      },
    ],
    contributions: [],
    technologies: [],
    challenges: [
      {
        title: "Identity across facilities",
        text: "A design question to investigate: how can identity be coordinated across providers while avoiding duplicate identities and inappropriate access?",
      },
      {
        title: "Connectivity & consistency",
        text: "A design question to investigate: how should offline work reconcile with a shared coordination layer when devices reconnect?",
      },
      {
        title: "Interoperability boundaries",
        text: "A design question to investigate: how can a coordination network complement providers’ existing systems and preserve clear data ownership?",
      },
    ],
    lessons: [],
    gallery: [],
    gallerySlots: [
      "Provider discovery experience",
      "Identity & access workflow",
      "Dashboard across user roles",
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
