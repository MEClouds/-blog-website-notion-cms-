"use client"

import Link from "next/link"
import { useState, useEffect } from "react"
import { Menu, Moon, Sun, ChevronDown } from "lucide-react"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { getCategories } from "@/lib/notion"

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [categories, setCategories] = useState<string[]>([])
  const [mounted, setMounted] = useState(false)
  const { theme, setTheme } = useTheme()

  useEffect(() => {
    setMounted(true)
    const loadCategories = async () => {
      const categoriesData = await getCategories()
      setCategories(categoriesData)
    }
    loadCategories()
  }, [])

  const navigation = [
    { name: "Home", href: "/" },
    { name: "Blog", href: "/blog" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ]

  if (!mounted) {
    return (
      <header className="border-b-4 border-black bg-white sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="text-2xl font-black">
              <span className="bg-black text-white px-3 py-1 transform rotate-2 inline-block">BLOG</span>
            </Link>
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="icon" className="border-2 border-black">
                <Sun className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </header>
    )
  }

  return (
    <header className="border-b-4 border-black dark:border-white bg-white dark:bg-black sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="text-2xl font-black">
            <span className="bg-black dark:text-secondary dark:bg-white text-white  px-3 py-1 transform rotate-2 inline-block">
              BLOG
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="font-bold text-black dark:text-white hover:bg-yellow-400 dark:hover:bg-yellow-500 hover:text-black px-3 py-1 transition-colors border-2 border-transparent hover:border-black"
              >
                {item.name}
              </Link>
            ))}

            {/* Categories Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="font-bold text-black dark:text-white hover:bg-yellow-400 dark:hover:bg-yellow-500 hover:text-black px-3 py-1 transition-colors border-2 border-transparent hover:border-black"
                >
                  Categories
                  <ChevronDown className="ml-1 h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="border-2 border-black dark:border-white">
                <DropdownMenuItem asChild>
                  <Link href="/blog" className="font-bold">
                    All Categories
                  </Link>
                </DropdownMenuItem>
                {categories.map((category) => (
                  <DropdownMenuItem key={category} asChild>
                    <Link href={`/blog?category=${encodeURIComponent(category)}`} className="font-bold">
                      {category}
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </nav>

          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="border-2 border-black dark:border-white"
            >
              <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
              <span className="sr-only">Toggle theme</span>
            </Button>

            {/* Mobile Menu */}
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild className="md:hidden">
                <Button variant="ghost" size="icon" className="border-2 border-black dark:border-white">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="border-l-4 border-black dark:border-white">
                <nav className="flex flex-col space-y-4 mt-8">
                  {navigation.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className="font-bold text-xl border-2 border-black dark:border-white px-4 py-2 hover:bg-yellow-400 dark:hover:bg-yellow-500 hover:text-black transition-colors"
                    >
                      {item.name}
                    </Link>
                  ))}
                  <div className="border-t-2 border-black dark:border-white pt-4">
                    <p className="font-bold text-sm mb-2">Categories:</p>
                    {categories.map((category) => (
                      <Link
                        key={category}
                        href={`/blog?category=${encodeURIComponent(category)}`}
                        onClick={() => setIsOpen(false)}
                        className="block font-bold text-lg border-2 border-black dark:border-white px-4 py-2 mb-2 hover:bg-yellow-400 dark:hover:bg-yellow-500 hover:text-black transition-colors"
                      >
                        {category}
                      </Link>
                    ))}
                  </div>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  )
}
