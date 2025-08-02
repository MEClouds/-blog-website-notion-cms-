import Image from "next/image"
import { Badge } from "@/components/ui/badge"
import { ShareButtons } from "@/components/share-buttons"
import { AuthorBio } from "@/components/author-bio"
import type { BlogPost as BlogPostType } from "@/lib/notion"

interface BlogPostProps {
  post: BlogPostType
}

export function BlogPost({ post }: BlogPostProps) {
  return (
    <article className="max-w-4xl mx-auto">
      {/* Header */}
      <header className="mb-8">
        <div className="flex flex-wrap gap-2 mb-4">
          <Badge className="bg-yellow-400 text-black border-2 border-black font-bold text-sm">{post.category}</Badge>
          {post.tags.map((tag) => (
            <Badge key={tag} variant="outline" className="border-2 border-black dark:border-white font-bold">
              {tag}
            </Badge>
          ))}
        </div>

        <h1 className="text-4xl md:text-6xl font-black mb-6 border-4 border-black dark:border-white inline-block px-4 py-2 bg-pink-400 dark:bg-pink-500 text-black transform -rotate-1">
          {post.title}
        </h1>

        <div className="flex items-center justify-between mb-6 p-4 border-4 border-black dark:border-white bg-muted">
          <div className="flex items-center space-x-4">
            <Image
              src={post.author.avatar || "/placeholder.svg"}
              alt={post.author.name}
              width={48}
              height={48}
              className="rounded-full border-2 border-black dark:border-white"
            />
            <div>
              <p className="font-black">{post.author.name}</p>
              <time className="text-sm text-muted-foreground font-bold">
                {new Date(post.publishedAt).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </time>
            </div>
          </div>
          <ShareButtons post={post} />
        </div>
      </header>

      {/* Cover Image */}
      {post.coverImage && (
        <div className="relative h-64 md:h-96 mb-8 border-4 border-black dark:border-white overflow-hidden transform rotate-1">
          <Image src={post.coverImage || "/placeholder.svg"} alt={post.title} fill className="object-cover" priority />
        </div>
      )}

      {/* Content */}
      <div className="prose prose-lg max-w-none mb-12 border-4 border-black dark:border-white p-6 bg-muted">
        <div dangerouslySetInnerHTML={{ __html: post.content }} />
      </div>

      {/* Author Bio */}
      <AuthorBio author={post.author} />
    </article>
  )
}
