"use client"

import type React from "react"

import { useState } from "react"
import { Mail, Phone, MapPin, Send, MessageSquare, Users, Briefcase } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { toast } from "@/hooks/use-toast"

export default function ContactPage() {
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    subject: "",
    message: "",
    type: "",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      // Simulate form submission
      await new Promise((resolve) => setTimeout(resolve, 1000))

      toast({
        title: "Message sent!",
        description: "We'll get back to you within 24 hours.",
      })

      setFormData({
        name: "",
        email: "",
        company: "",
        subject: "",
        message: "",
        type: "",
      })
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to send message. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const contactInfo = [
    {
      icon: Mail,
      title: "EMAIL US",
      content: "hello@enterpriseblog.com",
      description: "We respond within 24 hours",
    },
    {
      icon: Phone,
      title: "CALL US",
      content: "+1 (555) 123-4567",
      description: "Mon-Fri, 9AM-6PM EST",
    },
    {
      icon: MapPin,
      title: "VISIT US",
      content: "123 Innovation Street, Tech City, TC 12345",
      description: "By appointment only",
    },
  ]

  const inquiryTypes = [
    { value: "general", label: "General Inquiry", icon: MessageSquare },
    { value: "partnership", label: "Partnership", icon: Users },
    { value: "business", label: "Business Opportunity", icon: Briefcase },
    { value: "press", label: "Press & Media", icon: Mail },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-green-600 via-blue-500 to-purple-600 border-b-8 border-black dark:border-white">
        <div className="container mx-auto px-4 py-16 md:py-24">
          <div className="max-w-4xl">
            <h1 className="text-5xl md:text-8xl font-black mb-6 text-white transform -rotate-1">
              GET IN
              <br />
              <span className="bg-black text-white px-4 py-2 inline-block transform rotate-2">TOUCH</span>
            </h1>
            <p className="text-xl md:text-2xl font-bold text-white mb-8 max-w-3xl border-4 border-white bg-black p-6 transform rotate-1">
              Have a question? Want to collaborate? Ready to share your story? We're here to listen.
            </p>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card className="border-4 border-black dark:border-white transform -rotate-1">
              <CardContent className="p-8">
                <h2 className="text-3xl font-black mb-6 border-4 border-black dark:border-white inline-block px-4 py-2 bg-yellow-400 dark:bg-yellow-500 text-black transform rotate-1">
                  SEND MESSAGE
                </h2>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-black mb-2">
                        YOUR NAME *
                      </label>
                      <Input
                        id="name"
                        type="text"
                        value={formData.name}
                        onChange={(e) => handleInputChange("name", e.target.value)}
                        required
                        className="border-2 border-black dark:border-white font-bold"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-black mb-2">
                        EMAIL ADDRESS *
                      </label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange("email", e.target.value)}
                        required
                        className="border-2 border-black dark:border-white font-bold"
                        placeholder="john@company.com"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="company" className="block text-sm font-black mb-2">
                        COMPANY
                      </label>
                      <Input
                        id="company"
                        type="text"
                        value={formData.company}
                        onChange={(e) => handleInputChange("company", e.target.value)}
                        className="border-2 border-black dark:border-white font-bold"
                        placeholder="Your Company"
                      />
                    </div>
                    <div>
                      <label htmlFor="type" className="block text-sm font-black mb-2">
                        INQUIRY TYPE *
                      </label>
                      <Select value={formData.type} onValueChange={(value) => handleInputChange("type", value)}>
                        <SelectTrigger className="border-2 border-black dark:border-white font-bold">
                          <SelectValue placeholder="Select inquiry type" />
                        </SelectTrigger>
                        <SelectContent>
                          {inquiryTypes.map((type) => (
                            <SelectItem key={type.value} value={type.value}>
                              <div className="flex items-center">
                                <type.icon className="h-4 w-4 mr-2" />
                                {type.label}
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-black mb-2">
                      SUBJECT *
                    </label>
                    <Input
                      id="subject"
                      type="text"
                      value={formData.subject}
                      onChange={(e) => handleInputChange("subject", e.target.value)}
                      required
                      className="border-2 border-black dark:border-white font-bold"
                      placeholder="What's this about?"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-black mb-2">
                      MESSAGE *
                    </label>
                    <Textarea
                      id="message"
                      value={formData.message}
                      onChange={(e) => handleInputChange("message", e.target.value)}
                      required
                      rows={6}
                      className="border-2 border-black dark:border-white font-bold resize-none"
                      placeholder="Tell us more about your inquiry..."
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={isLoading}
                    size="lg"
                    className="w-full bg-pink-400 text-black border-4 border-black hover:bg-pink-500 font-black text-lg py-6 transform -rotate-1 hover:rotate-0 transition-transform"
                  >
                    <Send className="h-5 w-5 mr-2" />
                    {isLoading ? "SENDING..." : "SEND MESSAGE"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <h2 className="text-3xl font-black mb-6 border-4 border-black dark:border-white inline-block px-4 py-2 bg-blue-400 dark:bg-blue-500 text-black transform rotate-1">
              CONTACT INFO
            </h2>

            {contactInfo.map((info, index) => (
              <Card
                key={info.title}
                className={`border-4 border-black dark:border-white transform ${
                  index % 2 === 0 ? "rotate-1" : "-rotate-1"
                } hover:rotate-0 transition-transform`}
              >
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <info.icon className="h-8 w-8 text-black dark:text-white flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-black text-lg mb-1">{info.title}</h3>
                      <p className="font-bold text-sm mb-1">{info.content}</p>
                      <p className="text-xs text-muted-foreground font-medium">{info.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            {/* FAQ Section */}
            <Card className="border-4 border-black dark:border-white transform rotate-1">
              <CardContent className="p-6">
                <h3 className="font-black text-lg mb-4 border-b-2 border-black dark:border-white pb-2">
                  QUICK ANSWERS
                </h3>
                <div className="space-y-3">
                  <div>
                    <p className="font-bold text-sm mb-1">Response Time?</p>
                    <p className="text-xs text-muted-foreground">We respond to all inquiries within 24 hours.</p>
                  </div>
                  <div>
                    <p className="font-bold text-sm mb-1">Guest Posts?</p>
                    <p className="text-xs text-muted-foreground">
                      Yes! We welcome expert contributors. Email us your pitch.
                    </p>
                  </div>
                  <div>
                    <p className="font-bold text-sm mb-1">Partnerships?</p>
                    <p className="text-xs text-muted-foreground">We're open to strategic partnerships. Let's talk!</p>
                  </div>
                  <div>
                    <p className="font-bold text-sm mb-1">Press Inquiries?</p>
                    <p className="text-xs text-muted-foreground">Media kit and interviews available upon request.</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-orange-600 via-red-600 to-pink-600 border-t-8 border-black dark:border-white">
        <div className="container mx-auto px-4 py-16 text-center">
          <h2 className="text-4xl md:text-6xl font-black mb-6 text-white transform -rotate-1">LET'S BUILD TOGETHER</h2>
          <p className="text-xl font-bold text-white mb-8 max-w-2xl mx-auto border-4 border-white bg-black p-4 transform rotate-1">
            Whether you're a reader, contributor, or potential partner - we want to hear from you.
          </p>
        </div>
      </section>
    </div>
  )
}
