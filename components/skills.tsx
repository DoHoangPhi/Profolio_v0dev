import { Badge } from "@/components/ui/badge"

const skillCategories = [
  {
    category: "Languages",
    skills: ["JavaScript", "TypeScript", "Python", "HTML", "CSS", "SQL"],
  },
  {
    category: "Frameworks",
    skills: ["React", "Next.js", "Node.js", "Express", "Tailwind CSS", "Vue.js"],
  },
  {
    category: "Tools",
    skills: ["Git", "Docker", "AWS", "Vercel", "Figma", "VS Code"],
  },
  {
    category: "Databases",
    skills: ["PostgreSQL", "MongoDB", "Redis", "Prisma", "Supabase"],
  },
]

export function Skills() {
  return (
    <section id="skills" className="py-24 px-6 bg-card/50">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-[200px_1fr] gap-12">
          <div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-px bg-primary" />
              <h2 className="text-sm font-medium uppercase tracking-widest text-primary">
                Skills
              </h2>
            </div>
          </div>

          <div className="space-y-12">
            <p className="text-muted-foreground max-w-2xl">
              {"I've worked with a variety of technologies throughout my career. Here are the tools and technologies I use most frequently."}
            </p>

            <div className="grid sm:grid-cols-2 gap-8">
              {skillCategories.map((category) => (
                <div key={category.category} className="space-y-4">
                  <h3 className="text-sm font-medium text-foreground uppercase tracking-wide">
                    {category.category}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <Badge
                        key={skill}
                        variant="outline"
                        className="px-3 py-1 text-sm hover:bg-primary hover:text-primary-foreground transition-colors cursor-default"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
