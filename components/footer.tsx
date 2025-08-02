import Link from "next/link"
import { Github, Twitter, Linkedin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-black text-white border-t-8 border-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-2xl font-black mb-4 bg-white text-black px-3 py-1 inline-block transform rotate-2">
              BLOG
            </h3>
            <p className="text-gray-300 font-bold">
              Enterprise-grade blog powered by Notion CMS with neobrutalist design.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-black mb-4 border-b-2 border-white pb-2">NAVIGATION</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-300 hover:text-white font-bold">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-gray-300 hover:text-white font-bold">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/categories" className="text-gray-300 hover:text-white font-bold">
                  Categories
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-300 hover:text-white font-bold">
                  About
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-black mb-4 border-b-2 border-white pb-2">CATEGORIES</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/blog?category=Technology" className="text-gray-300 hover:text-white font-bold">
                  Technology
                </Link>
              </li>
              <li>
                <Link href="/blog?category=Development" className="text-gray-300 hover:text-white font-bold">
                  Development
                </Link>
              </li>
              <li>
                <Link href="/blog?category=Design" className="text-gray-300 hover:text-white font-bold">
                  Design
                </Link>
              </li>
              <li>
                <Link href="/blog?category=Business" className="text-gray-300 hover:text-white font-bold">
                  Business
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-black mb-4 border-b-2 border-white pb-2">CONNECT</h4>
            <div className="flex space-x-4">
              <Link
                href="#"
                className="text-gray-300 hover:text-white border-2 border-white p-2 hover:bg-white hover:text-black transition-colors"
              >
                <Twitter className="h-5 w-5" />
              </Link>
              <Link
                href="#"
                className="text-gray-300 hover:text-white border-2 border-white p-2 hover:bg-white hover:text-black transition-colors"
              >
                <Github className="h-5 w-5" />
              </Link>
              <Link
                href="#"
                className="text-gray-300 hover:text-white border-2 border-white p-2 hover:bg-white hover:text-black transition-colors"
              >
                <Linkedin className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t-2 border-white mt-8 pt-8 text-center">
          <p className="text-gray-300 font-bold">
            © 2024 Enterprise Blog. Built with Next.js, Notion API, and brutal design.
          </p>
        </div>
      </div>
    </footer>
  )
}
