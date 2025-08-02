"use client"

import { Suspense } from "react"
import { BlogFilters } from "./blog-filters"
import { LoadingSpinner } from "./loading-spinner"

export function BlogFiltersWrapper() {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <BlogFilters />
    </Suspense>
  )
}
