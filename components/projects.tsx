import { ProjectCard } from "@/components/project-card"

const projects = [
  {
    title: "E-Commerce Platform",
    description:
      "A full-stack e-commerce solution with real-time inventory management, payment processing, and admin dashboard.",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop",
    tech: ["Next.js", "TypeScript", "Prisma", "Stripe"],
    github: "https://github.com",
    demo: "https://example.com",
  },
  {
    title: "Task Management App",
    description:
      "A collaborative project management tool with real-time updates, drag-and-drop functionality, and team features.",
    image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&h=600&fit=crop",
    tech: ["React", "Node.js", "Socket.io", "MongoDB"],
    github: "https://github.com",
    demo: "https://example.com",
  },
  {
    title: "AI Content Generator",
    description:
      "An AI-powered application that generates marketing copy, blog posts, and social media content using GPT models.",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=600&fit=crop",
    tech: ["Python", "FastAPI", "OpenAI", "React"],
    github: "https://github.com",
    demo: "https://example.com",
  },
  {
    title: "Finance Dashboard",
    description:
      "A comprehensive financial analytics dashboard with data visualization, reporting, and budget tracking features.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop",
    tech: ["Vue.js", "D3.js", "Express", "PostgreSQL"],
    github: "https://github.com",
  },
]

export function Projects() {
  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-[200px_1fr] gap-12">
          <div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-px bg-primary" />
              <h2 className="text-sm font-medium uppercase tracking-widest text-primary">
                Projects
              </h2>
            </div>
          </div>

          <div className="space-y-8">
            <p className="text-muted-foreground max-w-2xl">
              {"Here are some of my recent projects. Each one was built to solve a specific problem or explore a new technology."}
            </p>

            <div className="grid sm:grid-cols-2 gap-6">
              {projects.map((project) => (
                <ProjectCard key={project.title} {...project} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
