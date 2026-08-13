export interface Project {
  slug: string;
  name: string;
  category: string;
  role: string;
  image: string;
  problem: string;
  solution: string;
  tools: string[];
}

export const projects: Project[] = [
  {
    slug: "labreach",
    name: "Labreach",
    category: "SaaS Platform",
    role: "Lead Full-Stack Engineer",
    image: "/assets/hero-nobg1.png",
    problem:
      "Disconnected laboratory ecosystems struggling with siloed data communication and delayed crucial research metrics.",
    solution:
      "Architected a centralized data-bridging platform enabling real-time laboratory equipment sync over remote APIs.",
    tools: ["React", "Node.js", "AWS"],
  },
  {
    slug: "tii",
    name: "Tii",
    category: "AI & Logistics",
    role: "AI Engineer",
    image: "/assets/hero-nobg2.png",
    problem:
      "Highly inefficient route planning and localized delivery tracking constraints causing missed logistics quotas.",
    solution:
      "Implemented sophisticated predictive ML models mapping ultra-efficient delivery corridors for fleet logistics.",
    tools: ["Python", "TensorFlow", "Docker"],
  },
  {
    slug: "aardis",
    name: "Aardis",
    category: "EdTech Dashboard",
    role: "Backend Architect",
    image: "/assets/hero-nobg3.png",
    problem:
      "Fragmented educational tracking causing delays in student performance intervention and staff disorganization.",
    solution:
      "Developed an intuitive dashboard unifying student metrics safely via strict microservices logic.",
    tools: ["Go", "PostgreSQL", "Vue.js"],
  },
  {
    slug: "kodschull",
    name: "Kodschull",
    category: "EdTech Platform",
    role: "Full Stack Developer",
    image: "/assets/hero-nobg4.jpeg",
    problem:
      "Lack of interactive, scalable coding environments natively accessible across specialized corporate networks.",
    solution:
      "Spearheaded the EdTech curriculum hub deploying isolated cloud coding environments.",
    tools: ["Kubernetes", "React", "Terraform"],
  },
];

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}
