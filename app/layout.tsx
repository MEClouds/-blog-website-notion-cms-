import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Enterprise Blog | Notion CMS",
  description: "A modern enterprise blog powered by Notion CMS with neobrutalist design",
  keywords: ["blog", "notion", "cms", "enterprise", "neobrutalist"],
  authors: [{ name: "Enterprise Blog Team" }],
  openGraph: {
    title: "Enterprise Blog | Notion CMS",
    description: "A modern enterprise blog powered by Notion CMS with neobrutalist design",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Enterprise Blog | Notion CMS",
    description: "A modern enterprise blog powered by Notion CMS with neobrutalist design",
  },
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <Header />
          <main>{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}
