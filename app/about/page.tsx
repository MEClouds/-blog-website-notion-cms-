import Image from "next/image"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Users, Target, Lightbulb, Rocket, Twitter, Linkedin, Github } from "lucide-react"

export const metadata = {
  title: "About Us | Enterprise Blog",
  description: "Learn about our mission, team, and the story behind our enterprise blog powered by Notion CMS.",
}

const teamMembers = [
  {
    name: "Sarah Chen",
    role: "Product Manager & Content Strategist",
    image: "/placeholder.svg?height=200&width=200",
    bio: "Sarah leads our content strategy with 8+ years of experience in enterprise software. She's passionate about creating user-centered content that drives business results.",
    social: {
      twitter: "@sarahchen",
      linkedin: "sarahchen",
    },
  },
  {
    name: "Marcus Rodriguez",
    role: "Lead Developer & Technical Writer",
    image: "/placeholder.svg?height=200&width=200",
    bio: "Marcus builds the technical foundation of our blog and writes in-depth technical content. He loves exploring new technologies and sharing knowledge with the community.",
    social: {
      twitter: "@marcusdev",
      github: "marcusrodriguez",
    },
  },
  {
    name: "Alex Kim",
    role: "UX Designer & Brand Strategist",
    image: "/placeholder.svg?height=200&width=200",
    bio: "Alex crafts our neobrutalist design language and ensures every interaction is intentional. They believe in bold design that serves a purpose.",
    social: {
      linkedin: "alexkim",
      twitter: "@alexdesigns",
    },
  },
]

const values = [
  {
    icon: Target,
    title: "BOLD CLARITY",
    description:
      "We believe in direct, honest communication. No fluff, no corporate speak - just clear, actionable insights.",
  },
  {
    icon: Lightbulb,
    title: "BRUTAL INNOVATION",
    description: "We challenge conventional wisdom and aren't afraid to break things to build them better.",
  },
  {
    icon: Users,
    title: "COMMUNITY FIRST",
    description: "Everything we create is designed to serve our community of builders, makers, and innovators.",
  },
  {
    icon: Rocket,
    title: "RELENTLESS GROWTH",
    description: "We're constantly learning, iterating, and pushing the boundaries of what's possible.",
  },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-purple-600 via-pink-500 to-orange-500 border-b-8 border-black dark:border-white">
        <div className="container mx-auto px-4 py-16 md:py-24">
          <div className="max-w-4xl">
            <h1 className="text-5xl md:text-8xl font-black mb-6 text-white transform -rotate-1">
              ABOUT
              <br />
              <span className="bg-black text-white px-4 py-2 inline-block transform rotate-2">US</span>
            </h1>
            <p className="text-xl md:text-2xl font-bold text-white mb-8 max-w-3xl border-4 border-white bg-black p-6 transform rotate-1">
              We're building the future of enterprise content. Bold ideas, brutal honesty, brilliant execution.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-6xl font-black mb-6 border-4 border-black dark:border-white inline-block px-4 py-2 bg-yellow-400 dark:bg-yellow-500 text-black transform rotate-1">
              OUR MISSION
            </h2>
            <p className="text-lg font-medium mb-6 leading-relaxed">
              We exist to democratize enterprise knowledge. Too much valuable insight gets trapped in corporate silos,
              shared only in closed meetings or expensive conferences.
            </p>
            <p className="text-lg font-medium mb-6 leading-relaxed">
              Our blog breaks down these barriers, delivering actionable insights from real practitioners who are
              building the future of work, technology, and business.
            </p>
            <div className="flex flex-wrap gap-3">
              <Badge className="bg-pink-400 text-black border-2 border-black font-bold text-sm px-3 py-1">
                OPEN KNOWLEDGE
              </Badge>
              <Badge className="bg-blue-400 text-black border-2 border-black font-bold text-sm px-3 py-1">
                REAL INSIGHTS
              </Badge>
              <Badge className="bg-green-400 text-black border-2 border-black font-bold text-sm px-3 py-1">
                BOLD THINKING
              </Badge>
            </div>
          </div>
          <div className="relative">
            <div className="bg-gradient-to-br from-yellow-400 to-pink-500 p-8 border-4 border-black dark:border-white transform -rotate-2">
              <div className="bg-white dark:bg-black p-6 border-4 border-black dark:border-white transform rotate-3">
                <h3 className="text-2xl font-black mb-4">BY THE NUMBERS</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center">
                    <div className="text-3xl font-black text-pink-600">50K+</div>
                    <div className="font-bold text-sm">Monthly Readers</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-black text-blue-600">200+</div>
                    <div className="font-bold text-sm">Articles Published</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-black text-green-600">15+</div>
                    <div className="font-bold text-sm">Expert Contributors</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-black text-purple-600">95%</div>
                    <div className="font-bold text-sm">Reader Satisfaction</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="bg-muted py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-6xl font-black mb-12 text-center border-4 border-black dark:border-white inline-block px-4 py-2 bg-red-400 dark:bg-red-500 text-black transform -rotate-1">
            OUR VALUES
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card
                key={value.title}
                className={`border-4 border-black dark:border-white transform ${
                  index % 2 === 0 ? "rotate-1" : "-rotate-1"
                } hover:rotate-0 transition-transform`}
              >
                <CardContent className="p-6 text-center">
                  <value.icon className="h-12 w-12 mx-auto mb-4 text-black dark:text-white" />
                  <h3 className="text-xl font-black mb-3">{value.title}</h3>
                  <p className="text-sm font-medium text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-4xl md:text-6xl font-black mb-12 text-center border-4 border-black dark:border-white inline-block px-4 py-2 bg-green-400 dark:bg-green-500 text-black transform rotate-1">
          MEET THE TEAM
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => (
            <Card
              key={member.name}
              className={`border-4 border-black dark:border-white transform ${
                index % 3 === 0 ? "rotate-1" : index % 3 === 1 ? "-rotate-1" : "rotate-0"
              } hover:rotate-0 transition-transform`}
            >
              <CardContent className="p-6">
                <div className="text-center mb-4">
                  <Image
                    src={member.image || "/placeholder.svg"}
                    alt={member.name}
                    width={120}
                    height={120}
                    className="rounded-full border-4 border-black dark:border-white mx-auto mb-4"
                  />
                  <h3 className="text-xl font-black mb-1">{member.name}</h3>
                  <p className="font-bold text-sm text-muted-foreground mb-3">{member.role}</p>
                </div>
                <p className="text-sm font-medium mb-4 text-center">{member.bio}</p>
                <div className="flex justify-center space-x-2">
                  {member.social.twitter && (
                    <Button
                      asChild
                      variant="outline"
                      size="sm"
                      className="border-2 border-black dark:border-white bg-transparent"
                    >
                      <Link href={`https://twitter.com/${member.social.twitter}`} target="_blank">
                        <Twitter className="h-4 w-4" />
                      </Link>
                    </Button>
                  )}
                  {member.social.linkedin && (
                    <Button
                      asChild
                      variant="outline"
                      size="sm"
                      className="border-2 border-black dark:border-white bg-transparent"
                    >
                      <Link href={`https://linkedin.com/in/${member.social.linkedin}`} target="_blank">
                        <Linkedin className="h-4 w-4" />
                      </Link>
                    </Button>
                  )}
                  {member.social.github && (
                    <Button
                      asChild
                      variant="outline"
                      size="sm"
                      className="border-2 border-black dark:border-white bg-transparent"
                    >
                      <Link href={`https://github.com/${member.social.github}`} target="_blank">
                        <Github className="h-4 w-4" />
                      </Link>
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 border-t-8 border-black dark:border-white">
        <div className="container mx-auto px-4 py-16 text-center">
          <h2 className="text-4xl md:text-6xl font-black mb-6 text-white transform -rotate-1">JOIN OUR MISSION</h2>
          <p className="text-xl font-bold text-white mb-8 max-w-2xl mx-auto border-4 border-white bg-black p-4 transform rotate-1">
            Ready to be part of the conversation? Start reading, start sharing, start building.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              size="lg"
              className="bg-yellow-400 text-black border-4 border-white hover:bg-yellow-500 font-black text-lg px-8 py-4 transform -rotate-1 hover:rotate-0 transition-transform"
            >
              <Link href="/blog">READ OUR BLOG</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-4 border-white bg-transparent text-white hover:bg-white hover:text-black font-black text-lg px-8 py-4 transform rotate-1 hover:rotate-0 transition-transform"
            >
              <Link href="/contact">GET IN TOUCH</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
