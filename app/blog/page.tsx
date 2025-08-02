import { Suspense } from "react"
import { BlogGrid } from "@/components/blog-grid"
import { BlogFiltersWrapper } from "@/components/blog-filters-wrapper"
import { LoadingSpinner } from "@/components/loading-spinner"
import { ErrorBoundary } from "@/components/error-boundary"
import { DebugNotion } from "@/components/debug-notion"

export const metadata = {
  title: "All Posts | Enterprise Blog",
  description: "Browse all blog posts from our Notion CMS",
}

// Force dynamic rendering to handle search params
export const dynamic = "force-dynamic"

export default function BlogPage({
  searchParams,
}: {
  searchParams: { category?: string; tag?: string; search?: string }
}) {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl md:text-6xl font-black mb-4 border-4 border-black dark:border-white inline-block px-4 py-2 bg-yellow-400 dark:bg-yellow-500 text-black transform -rotate-1">
          ALL POSTS
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl">
          Explore our collection of articles, insights, and stories.
        </p>
      </div>

      <ErrorBoundary>
        <BlogFiltersWrapper />
      </ErrorBoundary>

      <ErrorBoundary>
        <Suspense fallback={<LoadingSpinner />}>
          <BlogGrid searchParams={searchParams} />
        </Suspense>
      </ErrorBoundary>
    </div>
  )
}
