export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  location?: string;
  services: string[];
  description: string;
  featuredImage: string;
  gallery?: string[];
  seoTitle?: string;
  seoDescription?: string;
}

export const PROJECT_CATEGORIES = [
  "All",
  "Structural Health Assessment",
  "Metro & Bullet Train",
  "Railway & Aviation"
] as const;

export type ProjectCategory = typeof PROJECT_CATEGORIES[number];

export const PROJECTS: ProjectItem[] = [
  {
    id: "adani-thermal-power-plant",
    slug: "adani-thermal-power-plant",
    title: "Adani Thermal Plant, Korba",
    category: "Structural Health Assessment",
    location: "Korba",
    services: [
      "Condition Assessment",
      "Structural Integrity Review",
      "Non Destructive Tests"
    ],
    description: "Structural health assessment at Adani Thermal Plant, Korba, covering condition assessment, structural integrity review and non-destructive tests.",
    featuredImage: "/assets/projects/adani-thermal-power-ultrasonic-pulse-velocity.webp",
    gallery: [
      "/assets/projects/adani-thermal-power-ultrasonic-pulse-velocity.webp",
      "/assets/projects/adani-thermal-power-rebound-hammer-test.webp",
      "/assets/projects/adani-thermal-power-concrete-core-extraction.webp"
    ],
    seoTitle: "Adani Thermal Plant, Korba | Structural Health Assessment | SIMCON",
    seoDescription: "Condition assessment, structural integrity review and non-destructive tests at Adani Thermal Plant, Korba by SIMCON Technology."
  },
  {
    id: "government-premises-structural-health-assessment",
    slug: "government-premises-structural-health-assessment",
    title: "Government Premises (CISF, Railways, Bus Terminals & Fire Stations)",
    category: "Structural Health Assessment",
    services: [
      "Structural Health Assessment",
      "Non Destructive Tests"
    ],
    description: "Structural health assessment for government premises including CISF, railways, bus terminals and fire stations.",
    featuredImage: "/assets/services/ndt/rebound-hammer-concrete-testing.webp",
    seoTitle: "Government Premises Structural Health Assessment | SIMCON",
    seoDescription: "Structural health assessment for government premises including CISF, railways, bus terminals and fire stations by SIMCON Technology."
  },
  {
    id: "metro-bullet-train-projects",
    slug: "metro-bullet-train-projects",
    title: "Metro & Bullet Train Projects",
    category: "Metro & Bullet Train",
    services: [
      "Geotechnical",
      "Geophysical",
      "Foundation Support"
    ],
    description: "Geotechnical, geophysical and foundation support for major transit infrastructure.",
    featuredImage: "/assets/projects/project-bullet-train-pier-testing.webp",
    gallery: [
      "/assets/projects/project-bullet-train-pier-testing.webp",
      "/assets/projects/project-bhopal-metro.webp",
      "/assets/projects/project-indore-metro.webp"
    ],
    seoTitle: "Metro & Bullet Train Projects | SIMCON Technology",
    seoDescription: "Geotechnical, geophysical and foundation support for metro and bullet train projects by SIMCON Technology."
  },
  {
    id: "railway-aviation-projects",
    slug: "railway-aviation-projects",
    title: "Railway & Aviation Projects",
    category: "Railway & Aviation",
    services: [
      "Geotechnical Testing",
      "Geophysical Survey",
      "Foundation Testing"
    ],
    description: "Geotechnical, geophysical and foundation testing support for railway and aviation projects.",
    featuredImage: "/assets/projects/project-railway-bridge-pier-foundation.webp",
    gallery: [
      "/assets/projects/project-railway-bridge-pier-foundation.webp",
      "/assets/projects/project-airport-terminal-apron.webp"
    ],
    seoTitle: "Railway & Aviation Projects | SIMCON Technology",
    seoDescription: "Geotechnical, geophysical and foundation testing for railway and aviation projects by SIMCON Technology."
  }
];
