import Image from "next/image"
import Link from "next/link"
import { ExternalLink, Github } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"

interface ProjectCardProps {
  title: string
  description: string
  image: string
  tech: string[]
  github?: string
  demo?: string
}

export function ProjectCard({
  title,
  description,
  image,
  tech,
  github,
  demo,
}: ProjectCardProps) {
  return (
    <Card className="group overflow-hidden border-border bg-card hover:border-primary/50 transition-all duration-300">
      <div className="relative aspect-video overflow-hidden bg-muted">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
          {github && (
            <Button asChild size="icon" variant="secondary">
              <Link
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${title} on GitHub`}
              >
                <Github className="size-5" />
              </Link>
            </Button>
          )}
          {demo && (
            <Button asChild size="icon" variant="secondary">
              <Link
                href={demo}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${title} live demo`}
              >
                <ExternalLink className="size-5" />
              </Link>
            </Button>
          )}
        </div>
      </div>
      <CardHeader className="space-y-2">
        <CardTitle className="text-xl text-foreground group-hover:text-primary transition-colors">
          {title}
        </CardTitle>
        <CardDescription className="text-muted-foreground line-clamp-2">
          {description}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap gap-2">
          {tech.map((item) => (
            <Badge key={item} variant="secondary" className="text-xs">
              {item}
            </Badge>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
