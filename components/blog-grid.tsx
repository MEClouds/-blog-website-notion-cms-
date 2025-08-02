import Link from "next/link"
import Image from "next/image"
import { getAllPosts } from "@/lib/notion"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"

interface BlogGridProps {
  searchParams: {
    category?: string
    tag?: string
    search?: string
  }
}

export async function BlogGrid({ searchParams }: BlogGridProps) {
  let posts: any[] = []

  try {
    posts = await getAllPosts(searchParams)
  } catch (error) {
    console.error("Error loading posts:", error)
    return (
      <div className="text-center py-16">
        <h3 className="text-2xl font-black mb-4 border-4 border-black dark:border-white inline-block px-4 py-2 bg-red-400 text-black transform -rotate-1">
          ERROR LOADING POSTS
        </h3>
        <p className="text-muted-foreground">
          There was an error loading the blog posts. Please try again later.
        </p>
      </div>
    )
  }

  if (posts.length === 0) {
    return (
      <div className="text-center py-16">
        <h3 className="text-2xl font-black mb-4 border-4 border-black dark:border-white inline-block px-4 py-2 bg-red-400 text-black transform -rotate-1">
          NO POSTS FOUND
        </h3>
        <p className="text-muted-foreground">
          Try adjusting your filters or search terms.
        </p>
      </div>
    )
  }

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
      {posts.map((post, index) => (
        <Card
          key={post.id}
          className={`border-4 border-black dark:border-white transform ${
            index % 3 === 0
              ? "rotate-1"
              : index % 3 === 1
              ? "-rotate-1"
              : "rotate-0"
          } hover:rotate-0 transition-transform hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] dark:hover:shadow-[8px_8px_0px_0px_rgba(255,255,255,1)]`}
        >
          <CardContent className="p-0">
            {post.coverImage && (
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={post.coverImage || "/placeholder.svg"}
                  alt={post.title}
                  fill
                  className="object-cover"
                />
              </div>
            )}
            <div className="p-6">
              <div className="flex flex-wrap gap-2 mb-3">
                <Badge className="bg-yellow-400 text-black border-2 border-black font-bold">
                  {post.category}
                </Badge>
                {post.tags.slice(0, 2).map((tag) => (
                  <Badge
                    key={tag}
                    variant="outline"
                    className="border-2 border-black dark:border-white font-bold"
                  >
                    {tag}
                  </Badge>
                ))}
              </div>
              <h3 className="text-xl font-black mb-2 line-clamp-2">
                <Link href={`/blog/${post.slug}`} className="hover:underline">
                  {post.title}
                </Link>
              </h3>
              <p className="text-muted-foreground mb-4 line-clamp-3">
                {post.excerpt}
              </p>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Image
                    src={post.author.avatar || "/placeholder.svg"}
                    alt={post.author.name}
                    width={32}
                    height={32}
                    className="rounded-full border-2 border-black dark:border-white"
                  />
                  <span className="font-bold text-sm">{post.author.name}</span>
                </div>
                <time className="text-sm text-muted-foreground font-bold">
                  {new Date(post.publishedAt).toLocaleDateString()}
                </time>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
