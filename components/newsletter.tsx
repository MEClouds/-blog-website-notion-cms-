"use client"

import type React from "react"

import { useState } from "react"
import { Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { toast } from "@/hooks/use-toast"

export function Newsletter() {
  const [email, setEmail] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      })

      if (response.ok) {
        toast({
          title: "Subscribed!",
          description: "You've been added to our newsletter.",
        })
        setEmail("")
      } else {
        throw new Error("Failed to subscribe")
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to subscribe. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <section className="bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 border-t-8 border-black dark:border-white">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl md:text-6xl font-black mb-4 text-white transform -rotate-1">STAY UPDATED</h2>
          <p className="text-xl font-bold text-white mb-8 border-4 border-white bg-black p-4 transform rotate-1">
            Get the latest posts delivered straight to your inbox. No spam, just brutal content.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <div className="relative flex-1">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="pl-10 border-4 border-black bg-white text-black font-bold text-lg h-12"
              />
            </div>
            <Button
              type="submit"
              disabled={isLoading}
              className="bg-yellow-400 text-black border-4 border-black hover:bg-yellow-500 font-black text-lg h-12 px-8 transform -rotate-1 hover:rotate-0 transition-transform"
            >
              {isLoading ? "SUBSCRIBING..." : "SUBSCRIBE"}
            </Button>
          </form>
        </div>
      </div>
    </section>
  )
}
