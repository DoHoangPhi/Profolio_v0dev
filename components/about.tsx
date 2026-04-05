export function About() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-[200px_1fr] gap-12">
          <div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-px bg-primary" />
              <h2 className="text-sm font-medium uppercase tracking-widest text-primary">
                About
              </h2>
            </div>
          </div>

          <div className="space-y-8">
            <div className="space-y-6 text-muted-foreground leading-relaxed">
              <p className="text-lg text-foreground">
                {"I'm a developer passionate about crafting accessible, pixel-perfect user interfaces that blend thoughtful design with robust engineering."}
              </p>
              <p>
                {"Currently, I'm a Senior Frontend Engineer at a leading tech company, specializing in accessibility. I contribute to the creation and maintenance of UI components that power the frontend, ensuring our platform meets web accessibility standards and best practices to deliver an inclusive user experience."}
              </p>
              <p>
                {"In the past, I've had the opportunity to develop software across a variety of settings — from advertising agencies and large corporations to start-ups and small digital product studios. I've also released a comprehensive video course, guiding learners through building a web app with modern technologies."}
              </p>
              <p>
                {"In my spare time, I'm usually climbing, reading, hanging out with my dog, or exploring new coffee shops in the city."}
              </p>
            </div>

            <div className="pt-8 border-t border-border">
              <h3 className="text-sm font-medium uppercase tracking-widest text-muted-foreground mb-6">
                Experience
              </h3>
              <div className="space-y-6">
                <ExperienceItem
                  period="2022 — Present"
                  title="Senior Frontend Engineer"
                  company="TechCorp"
                  description="Build and maintain critical components used to construct the frontend, across the whole product."
                />
                <ExperienceItem
                  period="2020 — 2022"
                  title="Frontend Developer"
                  company="StartupXYZ"
                  description="Developed and shipped highly interactive web applications for clients using React and TypeScript."
                />
                <ExperienceItem
                  period="2018 — 2020"
                  title="Junior Developer"
                  company="Digital Agency"
                  description="Collaborated with designers and other developers to create responsive websites and web applications."
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function ExperienceItem({
  period,
  title,
  company,
  description,
}: {
  period: string
  title: string
  company: string
  description: string
}) {
  return (
    <div className="grid sm:grid-cols-[140px_1fr] gap-4">
      <span className="text-sm text-muted-foreground font-mono">{period}</span>
      <div className="space-y-2">
        <div>
          <h4 className="font-semibold text-foreground">
            {title} · <span className="text-primary">{company}</span>
          </h4>
        </div>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
    </div>
  )
}
