"use client"

import { useState, useEffect } from "react"
import { getAllPosts, getCategories, getTags } from "@/lib/notion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function DebugNotion() {
  const [posts, setPosts] = useState<any[]>([])
  const [categories, setCategories] = useState<string[]>([])
  const [tags, setTags] = useState<string[]>([])
  const [notionData, setNotionData] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const testConnection = async () => {
    setLoading(true)
    setError(null)

    try {
      console.log("Testing Notion connection...")

      // Test direct API call
      const response = await fetch("/api/test-notion")
      const notionResult = await response.json()
      setNotionData(notionResult)

      if (notionResult.error) {
        setError(notionResult.error)
        return
      }

      // Test our wrapper functions
      const [postsData, categoriesData, tagsData] = await Promise.all([
        getAllPosts(),
        getCategories(),
        getTags(),
      ])

      console.log("API Results:", {
        posts: postsData.length,
        categories: categoriesData.length,
        tags: tagsData.length,
      })

      setPosts(postsData)
      setCategories(categoriesData)
      setTags(tagsData)
    } catch (err: any) {
      console.error("Notion connection error:", err)
      setError(err.message || "Unknown error")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    testConnection()
  }, [])

  return (
    <Card className="mb-8 border-4 border-red-500">
      <CardHeader>
        <CardTitle className="text-red-600">🔧 Notion Debug Panel</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 border-2 border-gray-300 rounded">
            <h3 className="font-bold">Posts</h3>
            <p className="text-2xl font-black">{posts.length}</p>
            {posts.length > 0 && (
              <div className="mt-2 text-sm">
                <p>Latest: {posts[0]?.title}</p>
              </div>
            )}
          </div>

          <div className="p-4 border-2 border-gray-300 rounded">
            <h3 className="font-bold">Categories</h3>
            <p className="text-2xl font-black">{categories.length}</p>
            {categories.length > 0 && (
              <div className="mt-2 text-sm">
                {categories.map((cat) => (
                  <span
                    key={cat}
                    className="inline-block bg-blue-100 px-2 py-1 rounded mr-1 mb-1"
                  >
                    {cat}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="p-4 border-2 border-gray-300 rounded">
            <h3 className="font-bold">Tags</h3>
            <p className="text-2xl font-black">{tags.length}</p>
            {tags.length > 0 && (
              <div className="mt-2 text-sm">
                {tags.slice(0, 5).map((tag) => (
                  <span
                    key={tag}
                    className="inline-block bg-green-100 px-2 py-1 rounded mr-1 mb-1"
                  >
                    {tag}
                  </span>
                ))}
                {tags.length > 5 && <span>+{tags.length - 5} more</span>}
              </div>
            )}
          </div>
        </div>

        {error && (
          <div className="p-4 bg-red-100 border-2 border-red-500 rounded">
            <h4 className="font-bold text-red-700">Error:</h4>
            <p className="text-red-600">{error}</p>
          </div>
        )}

        {notionData && (
          <div className="space-y-4">
            <div className="p-4 bg-blue-50 border-2 border-blue-300 rounded">
              <h4 className="font-bold text-blue-700">Database Info:</h4>
              <div className="grid grid-cols-2 gap-2 text-sm mt-2">
                <div>Database: {notionData.database?.title}</div>
                <div>Total Pages: {notionData.pages?.total || 0}</div>
                <div>Published Pages: {notionData.pages?.published || 0}</div>
                <div>
                  Categories Found: {notionData.categories?.length || 0}
                </div>
                <div>Tags Found: {notionData.tags?.length || 0}</div>
              </div>

              {notionData.categories && notionData.categories.length > 0 && (
                <div className="mt-2">
                  <strong>Categories:</strong>{" "}
                  {notionData.categories.join(", ")}
                </div>
              )}

              {notionData.tags && notionData.tags.length > 0 && (
                <div className="mt-2">
                  <strong>Tags:</strong>{" "}
                  {notionData.tags.slice(0, 10).join(", ")}
                  {notionData.tags.length > 10 &&
                    ` +${notionData.tags.length - 10} more`}
                </div>
              )}

              {notionData.samplePage && (
                <div className="mt-2 text-xs">
                  <strong>Sample Page:</strong>
                  <div>
                    Published: {notionData.samplePage.published ? "✅" : "❌"}
                  </div>
                  <div>
                    Category: {notionData.samplePage.category || "None"}
                  </div>
                  <div>
                    Tags: {notionData.samplePage.tags?.join(", ") || "None"}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        <div className="space-y-2">
          <h4 className="font-bold">Environment Check:</h4>
          <div className="grid grid-cols-2 gap-2 text-sm">
            <div>
              NOTION_TOKEN:{" "}
              {notionData?.environment?.hasToken ? "✅ Set" : "❌ Missing"}
            </div>
            <div>
              NOTION_DATABASE_ID:{" "}
              {notionData?.environment?.hasDbId ? "✅ Set" : "❌ Missing"}
            </div>
          </div>
        </div>

        <Button
          onClick={testConnection}
          disabled={loading}
          className="bg-red-500 hover:bg-red-600 text-white"
        >
          {loading ? "Testing..." : "Test Connection"}
        </Button>
      </CardContent>
    </Card>
  )
}
