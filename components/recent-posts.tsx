import Link from "next/link"
import Image from "next/image"
import { getAllPosts } from "@/lib/notion"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export async function RecentPosts() {
  const posts = await getAllPosts()
  const recentPosts = posts.slice(0, 6)

  return (
    <section className="container mx-auto px-4 py-16 bg-muted">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-4xl md:text-6xl font-black border-4 border-black dark:border-white inline-block px-4 py-2 bg-blue-400 dark:bg-blue-500 text-black transform -rotate-1">
          RECENT POSTS
        </h2>
        <Button
          asChild
          className="bg-black text-white border-4 border-black hover:bg-white hover:text-black font-black transform rotate-1 hover:rotate-0 transition-transform"
        >
          <Link href="/blog">VIEW ALL</Link>
        </Button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {recentPosts.map((post, index) => (
          <Card
            key={post.id}
            className={`border-4 border-black dark:border-white transform ${index % 3 === 0 ? "rotate-1" : index % 3 === 1 ? "-rotate-1" : "rotate-0"} hover:rotate-0 transition-transform hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] dark:hover:shadow-[8px_8px_0px_0px_rgba(255,255,255,1)]`}
          >
            <CardContent className="p-0">
              {post.coverImage && (
                <div className="relative h-40 overflow-hidden">
                  <Image src={post.coverImage || "/placeholder.svg"} alt={post.title} fill className="object-cover" />
                </div>
              )}
              <div className="p-4">
                <Badge className="bg-yellow-400 text-black border-2 border-black font-bold text-xs mb-2">
                  {post.category}
                </Badge>
                <h3 className="text-lg font-black mb-2 line-clamp-2">
                  <Link href={`/blog/${post.slug}`} className="hover:underline">
                    {post.title}
                  </Link>
                </h3>
                <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{post.excerpt}</p>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold">{post.author.name}</span>
                  <time className="text-muted-foreground">{new Date(post.publishedAt).toLocaleDateString()}</time>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}
