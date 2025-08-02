import Link from "next/link"
import Image from "next/image"
import { getRelatedPosts } from "@/lib/notion"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface RelatedPostsProps {
  currentPostId: string
  category: string
}

export async function RelatedPosts({ currentPostId, category }: RelatedPostsProps) {
  const posts = await getRelatedPosts(currentPostId, category)

  if (posts.length === 0) {
    return null
  }

  return (
    <section className="mt-16">
      <h2 className="text-3xl md:text-4xl font-black mb-8 border-4 border-black dark:border-white inline-block px-4 py-2 bg-green-400 dark:bg-green-500 text-black transform -rotate-1">
        RELATED POSTS
      </h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map((post, index) => (
          <Card
            key={post.id}
            className={`border-4 border-black dark:border-white transform ${index % 2 === 0 ? "rotate-1" : "-rotate-1"} hover:rotate-0 transition-transform`}
          >
            <CardContent className="p-0">
              {post.coverImage && (
                <div className="relative h-32 overflow-hidden">
                  <Image src={post.coverImage || "/placeholder.svg"} alt={post.title} fill className="object-cover" />
                </div>
              )}
              <div className="p-4">
                <Badge className="bg-yellow-400 text-black border-2 border-black font-bold text-xs mb-2">
                  {post.category}
                </Badge>
                <h3 className="font-black mb-2 line-clamp-2">
                  <Link href={`/blog/${post.slug}`} className="hover:underline">
                    {post.title}
                  </Link>
                </h3>
                <p className="text-sm text-muted-foreground line-clamp-2">{post.excerpt}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}
