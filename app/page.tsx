import { Suspense } from "react"
import { BlogHero } from "@/components/blog-hero"
import { FeaturedPosts } from "@/components/featured-posts"
import { RecentPosts } from "@/components/recent-posts"
import { Newsletter } from "@/components/newsletter"
import { LoadingSpinner } from "@/components/loading-spinner"

// Revalidate every 60 seconds
export const revalidate = 60

// For development: uncomment the line below to disable static generation
// export const dynamic = 'force-dynamic'

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <BlogHero />
      <Suspense fallback={<LoadingSpinner />}>
        <FeaturedPosts />
      </Suspense>
      <Suspense fallback={<LoadingSpinner />}>
        <RecentPosts />
      </Suspense>
      <Newsletter />
    </div>
  )
}
