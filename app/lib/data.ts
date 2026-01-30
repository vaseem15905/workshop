export interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  liveUrl?: string;
  githubUrl?: string;
  image?: string;
}

export interface Experience {
  company: string;
  role: string;
  duration: string;
  description: string;
}

export interface Skill {
  category: string;
  items: string[];
}

export const portfolioData = {
  personal: {
    name: "Alex Developer",
    title: "Full Stack Developer",
    email: "alex@example.com",
    location: "San Francisco, CA",
    bio: "Passionate developer with 5+ years of experience building scalable web applications. Specialized in React, Node.js, and cloud technologies.",
    socials: {
      github: "https://github.com/alexdev",
      linkedin: "https://linkedin.com/in/alexdev",
      twitter: "https://twitter.com/alexdev"
    }
  },
  
  skills: [
    {
      category: "Frontend",
      items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"]
    },
    {
      category: "Backend",
      items: ["Node.js", "Python", "PostgreSQL", "MongoDB", "Redis"]
    },
    {
      category: "DevOps",
      items: ["Docker", "AWS", "Vercel", "GitHub Actions", "Kubernetes"]
    }
  ] as Skill[],

  projects: [
    {
      id: "1",
      title: "E-Commerce Platform",
      description: "A full-stack e-commerce solution with real-time inventory, payment processing, and admin dashboard.",
      techStack: ["Next.js", "Stripe", "PostgreSQL", "Prisma"],
      liveUrl: "https://myecommerce.com",
      githubUrl: "https://github.com/alexdev/ecommerce"
    },
    {
      id: "2",
      title: "AI Task Manager",
      description: "Smart task management app with AI-powered prioritization and natural language input.",
      techStack: ["React", "OpenAI API", "Node.js", "MongoDB"],
      liveUrl: "https://aitasks.com",
      githubUrl: "https://github.com/alexdev/ai-tasks"
    },
    {
      id: "3",
      title: "Social Analytics Dashboard",
      description: "Real-time analytics dashboard for social media metrics with beautiful visualizations.",
      techStack: ["Next.js", "D3.js", "GraphQL", "Redis"],
      githubUrl: "https://github.com/alexdev/analytics"
    }
  ] as Project[],

  experience: [
    {
      company: "TechCorp Inc.",
      role: "Senior Full Stack Developer",
      duration: "2022 - Present",
      description: "Leading a team of 5 developers, architecting microservices, and improving performance by 40%."
    },
    {
      company: "StartupXYZ",
      role: "Full Stack Developer",
      duration: "2020 - 2022",
      description: "Built MVP from scratch, scaled to 100k users, implemented CI/CD pipelines."
    },
    {
      company: "Digital Agency",
      role: "Junior Developer",
      duration: "2019 - 2020",
      description: "Developed 20+ client websites using React and WordPress."
    }
  ] as Experience[],

  education: {
    degree: "B.S. Computer Science",
    school: "University of Technology",
    year: "2019"
  }
};

// Helper function to convert data to string for AI context
export function getPortfolioContext(): string {
  const { personal, skills, projects, experience, education } = portfolioData;
  
  return `
PERSONAL INFORMATION:
Name: ${personal.name}
Title: ${personal.title}
Location: ${personal.location}
Bio: ${personal.bio}
Email: ${personal.email}

SKILLS:
${skills.map(s => `- ${s.category}: ${s.items.join(", ")}`).join("\n")}

PROJECTS:
${projects.map(p => `
- ${p.title}: ${p.description}
  Tech Stack: ${p.techStack.join(", ")}
  ${p.liveUrl ? `Live: ${p.liveUrl}` : ""}
  ${p.githubUrl ? `GitHub: ${p.githubUrl}` : ""}
`).join("\n")}

EXPERIENCE:
${experience.map(e => `
- ${e.role} at ${e.company} (${e.duration})
  ${e.description}
`).join("\n")}

EDUCATION:
${education.degree} from ${education.school} (${education.year})

SOCIAL LINKS:
GitHub: ${personal.socials.github}
LinkedIn: ${personal.socials.linkedin}
Twitter: ${personal.socials.twitter}
`;
}