"use client"

import { useState, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Search, Filter, X } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { getCategories, getTags } from "@/lib/notion"

export function BlogFilters() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [categories, setCategories] = useState<string[]>([])
  const [tags, setTags] = useState<string[]>([])
  const [search, setSearch] = useState(searchParams.get("search") || "")

  useEffect(() => {
    const loadFilters = async () => {
      const [categoriesData, tagsData] = await Promise.all([getCategories(), getTags()])
      setCategories(categoriesData)
      setTags(tagsData)
    }
    loadFilters()
  }, [])

  const updateFilters = (key: string, value: string | null) => {
    const params = new URLSearchParams(searchParams.toString())
    if (value) {
      params.set(key, value)
    } else {
      params.delete(key)
    }
    router.push(`/blog?${params.toString()}`)
  }

  const clearAllFilters = () => {
    setSearch("")
    router.push("/blog")
  }

  const activeFilters = [
    searchParams.get("category") && { key: "category", value: searchParams.get("category")! },
    searchParams.get("tag") && { key: "tag", value: searchParams.get("tag")! },
    searchParams.get("search") && { key: "search", value: searchParams.get("search")! },
  ].filter(Boolean)

  return (
    <div className="mb-8 p-6 border-4 border-black dark:border-white bg-muted">
      <div className="flex flex-col lg:flex-row gap-4 mb-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search posts..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                updateFilters("search", search || null)
              }
            }}
            className="pl-10 border-2 border-black dark:border-white font-bold"
          />
        </div>

        <Select
          value={searchParams.get("category") || "all"}
          onValueChange={(value) => updateFilters("category", value || null)}
        >
          <SelectTrigger className="w-full lg:w-48 border-2 border-black dark:border-white font-bold">
            <SelectValue placeholder="Category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            {categories.map((category) => (
              <SelectItem key={category} value={category}>
                {category}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={searchParams.get("tag") || "all"} onValueChange={(value) => updateFilters("tag", value || null)}>
          <SelectTrigger className="w-full lg:w-48 border-2 border-black dark:border-white font-bold">
            <SelectValue placeholder="Tag" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Tags</SelectItem>
            {tags.map((tag) => (
              <SelectItem key={tag} value={tag}>
                {tag}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Button
          onClick={() => updateFilters("search", search || null)}
          className="bg-yellow-400 text-black border-2 border-black hover:bg-yellow-500 font-black"
        >
          <Filter className="h-4 w-4 mr-2" />
          FILTER
        </Button>
      </div>

      {activeFilters.length > 0 && (
        <div className="flex flex-wrap gap-2 items-center">
          <span className="font-bold text-sm">Active filters:</span>
          {activeFilters.map((filter) => (
            <Badge
              key={`${filter!.key}-${filter!.value}`}
              variant="secondary"
              className="border-2 border-black dark:border-white font-bold"
            >
              {filter!.key}: {filter!.value}
              <Button
                variant="ghost"
                size="sm"
                className="ml-1 h-auto p-0 hover:bg-transparent"
                onClick={() => updateFilters(filter!.key, null)}
              >
                <X className="h-3 w-3" />
              </Button>
            </Badge>
          ))}
          <Button
            variant="ghost"
            size="sm"
            onClick={clearAllFilters}
            className="font-bold text-red-600 hover:text-red-700"
          >
            Clear all
          </Button>
        </div>
      )}
    </div>
  )
}
