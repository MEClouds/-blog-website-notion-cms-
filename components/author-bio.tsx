import Image from "next/image"
import Link from "next/link"
import { Twitter, Linkedin, Github } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import type { Author } from "@/lib/notion"

interface AuthorBioProps {
  author: Author
}

export function AuthorBio({ author }: AuthorBioProps) {
  return (
    <Card className="border-4 border-black dark:border-white transform rotate-1">
      <CardContent className="p-6">
        <div className="flex flex-col md:flex-row gap-4">
          <Image
            src={author.avatar || "/placeholder.svg"}
            alt={author.name}
            width={80}
            height={80}
            className="rounded-full border-4 border-black dark:border-white mx-auto md:mx-0"
          />
          <div className="flex-1">
            <h3 className="text-xl font-black mb-2">About {author.name}</h3>
            <p className="text-muted-foreground mb-4">{author.bio}</p>
            <div className="flex gap-2">
              {author.social.twitter && (
                <Button
                  asChild
                  variant="outline"
                  size="sm"
                  className="border-2 border-black dark:border-white bg-transparent"
                >
                  <Link href={`https://twitter.com/${author.social.twitter}`} target="_blank">
                    <Twitter className="h-4 w-4" />
                  </Link>
                </Button>
              )}
              {author.social.linkedin && (
                <Button
                  asChild
                  variant="outline"
                  size="sm"
                  className="border-2 border-black dark:border-white bg-transparent"
                >
                  <Link href={`https://linkedin.com/in/${author.social.linkedin}`} target="_blank">
                    <Linkedin className="h-4 w-4" />
                  </Link>
                </Button>
              )}
              {author.social.github && (
                <Button
                  asChild
                  variant="outline"
                  size="sm"
                  className="border-2 border-black dark:border-white bg-transparent"
                >
                  <Link href={`https://github.com/${author.social.github}`} target="_blank">
                    <Github className="h-4 w-4" />
                  </Link>
                </Button>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
