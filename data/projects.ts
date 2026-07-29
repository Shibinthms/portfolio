import { ProjectItem } from "@/types";

export const projects: ProjectItem[] = [
  {
    id: "erp-system",
    title: "ERP System",
    tech: ["React.js", "Next.js", "REST APIs", "Tailwind CSS"],
    description: "Built a full-featured ERP UI with reusable, optimized components and responsive layouts. Integrated backend REST APIs with strong state management and performance optimization.",
    links: {
      github: "#",
      live: "#"
    }
  },
  {
    id: "booking-app",
    title: "Booking Application",
    tech: ["React.js", "Java", "Spring Boot", "REST APIs", "PostgreSQL"],
    description: "Designed a responsive, dynamic UI with real-time data handling and frontend-backend integration. Built scalable REST APIs with smooth state transitions.",
    links: {
      github: "#",
      live: "#"
    }
  },
  {
    id: "scraper",
    title: "Lead Generation Scraper",
    tech: ["Python", "Automation", "NumPy", "Pandas"],
    description: "Built automated scraping tools for extracting and structuring business lead data at scale.",
    links: {
      github: "#"
    }
  }
];
