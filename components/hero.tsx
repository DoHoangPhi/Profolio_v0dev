import Link from "next/link"
import { ArrowRight, Github, Linkedin, Twitter } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center px-6 pt-20"
    >
      <div className="max-w-6xl w-full grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <div className="space-y-4">
            <p className="text-primary font-medium tracking-wide uppercase text-sm">
              Fullstack Developer
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground text-balance">
              John Doe
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-lg">
              I build accessible, pixel-perfect digital experiences for the web.
              Passionate about crafting clean code and creating intuitive user
              interfaces.
            </p>
          </div>

          <div className="flex flex-wrap gap-4">
            <Button asChild size="lg">
              <Link href="#projects">
                View Projects
                <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="#contact">Contact Me</Link>
            </Button>
          </div>

          <div className="flex items-center gap-4 pt-4">
            <Link
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
              aria-label="GitHub"
            >
              <Github className="size-5" />
            </Link>
            <Link
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="size-5" />
            </Link>
            <Link
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
              aria-label="Twitter"
            >
              <Twitter className="size-5" />
            </Link>
          </div>
        </div>

        <div className="hidden lg:flex justify-center">
          <div className="relative">
            <div className="w-80 h-80 rounded-full bg-primary/10 flex items-center justify-center">
              <div className="w-64 h-64 rounded-full bg-primary/20 flex items-center justify-center">
                <div className="text-7xl font-bold text-primary">JD</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
