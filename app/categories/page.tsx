import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { getCategories, getAllPosts } from "@/lib/notion"

export const metadata = {
  title: "Categories | Enterprise Blog",
  description: "Browse all blog post categories and discover content that interests you.",
}

export default async function CategoriesPage() {
  const [categories, allPosts] = await Promise.all([getCategories(), getAllPosts()])

  // Count posts per category
  const categoryStats = categories.map((category) => {
    const postsInCategory = allPosts.filter((post) => post.category === category)
    return {
      name: category,
      count: postsInCategory.length,
      latestPost: postsInCategory[0] || null,
    }
  })

  const categoryColors = [
    "bg-yellow-400",
    "bg-pink-400",
    "bg-blue-400",
    "bg-green-400",
    "bg-purple-400",
    "bg-red-400",
    "bg-orange-400",
    "bg-cyan-400",
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-cyan-600 via-blue-500 to-purple-600 border-b-8 border-black dark:border-white">
        <div className="container mx-auto px-4 py-16 md:py-24">
          <div className="max-w-4xl">
            <h1 className="text-5xl md:text-8xl font-black mb-6 text-white transform -rotate-1">
              EXPLORE
              <br />
              <span className="bg-black text-white px-4 py-2 inline-block transform rotate-2">CATEGORIES</span>
            </h1>
            <p className="text-xl md:text-2xl font-bold text-white mb-8 max-w-3xl border-4 border-white bg-black p-6 transform rotate-1">
              Dive deep into topics that matter. From technology to design, we've got you covered.
            </p>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="container mx-auto px-4 py-16">
        <div className="mb-8">
          <h2 className="text-4xl md:text-6xl font-black mb-4 border-4 border-black dark:border-white inline-block px-4 py-2 bg-yellow-400 dark:bg-yellow-500 text-black transform rotate-1">
            ALL CATEGORIES
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Browse by category to find exactly what you're looking for. Each category contains carefully curated content
            from industry experts.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categoryStats.map((category, index) => (
            <Link key={category.name} href={`/blog?category=${encodeURIComponent(category.name)}`}>
              <Card
                className={`border-4 border-black dark:border-white transform ${
                  index % 3 === 0 ? "rotate-1" : index % 3 === 1 ? "-rotate-1" : "rotate-0"
                } hover:rotate-0 transition-transform hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] dark:hover:shadow-[8px_8px_0px_0px_rgba(255,255,255,1)] cursor-pointer`}
              >
                <CardContent className="p-6">
                  <div className="text-center mb-4">
                    <div
                      className={`${
                        categoryColors[index % categoryColors.length]
                      } text-black font-black text-4xl md:text-6xl px-4 py-2 inline-block transform -rotate-1 border-4 border-black mb-4`}
                    >
                      {category.name.charAt(0)}
                    </div>
                    <h3 className="text-2xl font-black mb-2">{category.name}</h3>
                    <Badge className="bg-black dark:bg-white text-white dark:text-black border-2 border-black dark:border-white font-bold">
                      {category.count} {category.count === 1 ? "POST" : "POSTS"}
                    </Badge>
                  </div>

                  {category.latestPost && (
                    <div className="border-t-2 border-black dark:border-white pt-4">
                      <p className="font-bold text-sm mb-1">LATEST POST:</p>
                      <p className="text-sm font-medium line-clamp-2">{category.latestPost.title}</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {new Date(category.latestPost.publishedAt).toLocaleDateString()}
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* Popular Categories */}
      <section className="bg-muted py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-6xl font-black mb-8 text-center border-4 border-black dark:border-white inline-block px-4 py-2 bg-pink-400 dark:bg-pink-500 text-black transform -rotate-1">
            TRENDING NOW
          </h2>

          <div className="flex flex-wrap justify-center gap-4">
            {categoryStats
              .sort((a, b) => b.count - a.count)
              .slice(0, 6)
              .map((category, index) => (
                <Link
                  key={category.name}
                  href={`/blog?category=${encodeURIComponent(category.name)}`}
                  className={`${
                    categoryColors[index % categoryColors.length]
                  } text-black font-black px-6 py-3 border-4 border-black transform ${
                    index % 2 === 0 ? "rotate-1" : "-rotate-1"
                  } hover:rotate-0 transition-transform hover:scale-105`}
                >
                  {category.name} ({category.count})
                </Link>
              ))}
          </div>
        </div>
      </section>
    </div>
  )
}
