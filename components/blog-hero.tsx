import Link from "next/link"
import { Button } from "@/components/ui/button"

export function BlogHero() {
  return (
    <section className="bg-gradient-to-br from-yellow-400 via-pink-500 to-purple-600 border-b-8 border-black dark:border-white">
      <div className="container mx-auto px-4 py-16 md:py-24">
        <div className="max-w-4xl">
          <h1 className="text-5xl md:text-8xl font-black mb-6 text-black dark:text-white transform -rotate-1">
            ENTERPRISE
            <br />
            <span className="bg-black text-white dark:bg-gray-800 dark:text-black px-4 py-2 inline-block transform rotate-1">
              BLOG
            </span>
          </h1>
          <p className="text-xl md:text-2xl font-bold text-black dark:text-white mb-8 max-w-2xl border-4 border-black bg-white dark:bg-gray-800 p-4 transform rotate-1 hover:rotate-0 transition-transform">
            Powered by Notion CMS. Bold ideas, brutal design, brilliant content.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              asChild
              size="lg"
              className="bg-black text-white border-4 border-black hover:bg-white hover:text-secondary font-black text-lg px-8 py-4 transform -rotate-1 hover:rotate-0 transition-transform"
            >
              <Link href="/blog">READ POSTS</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-4 border-black text-black hover:bg-black hover:text-white font-black text-lg px-8 py-4 transform rotate-1 hover:rotate-0 transition-transform bg-amber-500"
            >
              <Link href="/about">ABOUT US</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
