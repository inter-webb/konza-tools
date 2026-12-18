"use client"

import type React from "react"

import { useState } from "react"
import {
  MessageCircle,
  X,
  Send,
  Sparkles,
  FileText,
  ImageIcon,
  Wand2,
  FileArchiveIcon as Compress,
  Merge,
  RefreshCw,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

interface Message {
  role: "user" | "assistant"
  content: string
  quickActions?: Array<{
    label: string
    action: string
    href?: string
    icon?: React.ReactNode
  }>
}

export function ChatBot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Hi! I'm your WebbX AI assistant. I can help you with PDF operations, image processing, and guide you through using any of our utility tools. What would you like to do today?",
      quickActions: [
        {
          label: "Compress PDF",
          action: "pdf-compress",
          href: "/pdf/compress",
          icon: <Compress className="w-4 h-4" />,
        },
        {
          label: "Remove Background",
          action: "bg-remove",
          href: "/image/bg-remove",
          icon: <Wand2 className="w-4 h-4" />,
        },
        { label: "Merge PDFs", action: "pdf-merge", href: "/pdf/merge", icon: <Merge className="w-4 h-4" /> },
        {
          label: "Compress Images",
          action: "img-compress",
          href: "/image/compress",
          icon: <ImageIcon className="w-4 h-4" />,
        },
      ],
    },
  ])
  const [input, setInput] = useState("")
  const [isTyping, setIsTyping] = useState(false)

  const getAIResponse = (userMessage: string): Message => {
    const message = userMessage.toLowerCase()

    // PDF-related queries
    if (message.includes("pdf") || message.includes("compress pdf") || message.includes("merge pdf")) {
      if (message.includes("compress") || message.includes("reduce size") || message.includes("smaller")) {
        return {
          role: "assistant",
          content:
            "I can help you compress PDF files! Our PDF Compress tool reduces file size while maintaining quality. You can adjust compression levels and process multiple files at once.",
          quickActions: [
            {
              label: "Open PDF Compress",
              action: "pdf-compress",
              href: "/pdf/compress",
              icon: <Compress className="w-4 h-4" />,
            },
            { label: "Learn More", action: "pdf-help", href: "#" },
          ],
        }
      } else if (message.includes("merge") || message.includes("combine") || message.includes("join")) {
        return {
          role: "assistant",
          content:
            "Perfect! The PDF Merge tool lets you combine multiple PDF files into one document. You can drag to reorder files and preview before merging.",
          quickActions: [
            { label: "Open PDF Merge", action: "pdf-merge", href: "/pdf/merge", icon: <Merge className="w-4 h-4" /> },
            { label: "View Tutorial", action: "merge-help", href: "#" },
          ],
        }
      } else if (message.includes("convert") || message.includes("word") || message.includes("docx")) {
        return {
          role: "assistant",
          content:
            "Our PDF Convert tool can transform your PDFs into Word documents, text files, images, and more. Choose your output format and let AI handle the conversion.",
          quickActions: [
            {
              label: "Open PDF Convert",
              action: "pdf-convert",
              href: "/pdf/convert",
              icon: <RefreshCw className="w-4 h-4" />,
            },
            { label: "See Formats", action: "convert-help", href: "#" },
          ],
        }
      } else {
        return {
          role: "assistant",
          content:
            "I can help with all PDF operations! We have tools for compressing, merging, and converting PDF files. Which would you like to try?",
          quickActions: [
            {
              label: "PDF Compress",
              action: "pdf-compress",
              href: "/pdf/compress",
              icon: <Compress className="w-4 h-4" />,
            },
            { label: "PDF Merge", action: "pdf-merge", href: "/pdf/merge", icon: <Merge className="w-4 h-4" /> },
            {
              label: "PDF Convert",
              action: "pdf-convert",
              href: "/pdf/convert",
              icon: <RefreshCw className="w-4 h-4" />,
            },
          ],
        }
      }
    }

    // Image-related queries
    else if (
      message.includes("image") ||
      message.includes("photo") ||
      message.includes("picture") ||
      message.includes("background")
    ) {
      if (message.includes("background") || message.includes("remove") || message.includes("transparent")) {
        return {
          role: "assistant",
          content:
            "Our Background Removal tool uses AI to precisely remove backgrounds from images. You can adjust edge smoothing and preview results before downloading as PNG.",
          quickActions: [
            {
              label: "Remove Background",
              action: "bg-remove",
              href: "/image/bg-remove",
              icon: <Wand2 className="w-4 h-4" />,
            },
            { label: "Tips & Tricks", action: "bg-help", href: "#" },
          ],
        }
      } else if (message.includes("compress") || message.includes("optimize") || message.includes("smaller")) {
        return {
          role: "assistant",
          content:
            "The Image Compress tool optimizes your images for web and mobile. Choose quality levels, output formats (JPEG, PNG, WebP), and reduce file sizes up to 80%.",
          quickActions: [
            {
              label: "Compress Images",
              action: "img-compress",
              href: "/image/compress",
              icon: <ImageIcon className="w-4 h-4" />,
            },
            { label: "Quality Guide", action: "compress-help", href: "#" },
          ],
        }
      } else {
        return {
          role: "assistant",
          content:
            "I can help with image processing! We offer background removal and image compression tools. Both support batch processing and maintain high quality.",
          quickActions: [
            {
              label: "Remove Background",
              action: "bg-remove",
              href: "/image/bg-remove",
              icon: <Wand2 className="w-4 h-4" />,
            },
            {
              label: "Compress Images",
              action: "img-compress",
              href: "/image/compress",
              icon: <ImageIcon className="w-4 h-4" />,
            },
          ],
        }
      }
    }

    // General help queries
    else if (message.includes("help") || message.includes("how") || message.includes("what can you do")) {
      return {
        role: "assistant",
        content:
          "I can guide you through all WebbX tools! Here's what we offer: PDF operations (compress, merge, convert), image processing (background removal, compression), and more utilities coming soon.",
        quickActions: [
          { label: "View All Tools", action: "dashboard", href: "/", icon: <Sparkles className="w-4 h-4" /> },
          { label: "PDF Tools", action: "pdf-tools", href: "#", icon: <FileText className="w-4 h-4" /> },
          { label: "Image Tools", action: "image-tools", href: "#", icon: <ImageIcon className="w-4 h-4" /> },
        ],
      }
    }

    // Default response
    else {
      return {
        role: "assistant",
        content:
          "I'm here to help with your file processing needs! Whether you need to work with PDFs or images, I can guide you to the right tool and walk you through the process.",
        quickActions: [
          { label: "Show All Tools", action: "dashboard", href: "/", icon: <Sparkles className="w-4 h-4" /> },
          { label: "PDF Operations", action: "pdf-help", href: "#", icon: <FileText className="w-4 h-4" /> },
          { label: "Image Processing", action: "image-help", href: "#", icon: <ImageIcon className="w-4 h-4" /> },
        ],
      }
    }
  }

  const handleSend = () => {
    if (!input.trim()) return

    const userMessage = input.trim()
    setMessages((prev) => [...prev, { role: "user", content: userMessage }])
    setInput("")
    setIsTyping(true)

    // Simulate AI thinking time
    setTimeout(() => {
      const aiResponse = getAIResponse(userMessage)
      setMessages((prev) => [...prev, aiResponse])
      setIsTyping(false)
    }, 1000)
  }

  const handleQuickAction = (action: string, href?: string) => {
    if (href && href !== "#") {
      // For actual navigation, we'll let the Link handle it
      return
    }

    // Handle info actions
    let response: Message
    switch (action) {
      case "pdf-help":
        response = {
          role: "assistant",
          content:
            "PDF tools help you manage document workflows efficiently. Compress reduces file sizes for sharing, Merge combines multiple documents, and Convert transforms PDFs to other formats.",
          quickActions: [
            {
              label: "Try PDF Compress",
              action: "pdf-compress",
              href: "/pdf/compress",
              icon: <Compress className="w-4 h-4" />,
            },
          ],
        }
        break
      case "image-help":
        response = {
          role: "assistant",
          content:
            "Image tools optimize your visual content. Background Removal creates transparent PNGs perfect for designs, while Image Compress reduces file sizes for faster web loading.",
          quickActions: [
            {
              label: "Try Background Removal",
              action: "bg-remove",
              href: "/image/bg-remove",
              icon: <Wand2 className="w-4 h-4" />,
            },
          ],
        }
        break
      default:
        response = {
          role: "assistant",
          content:
            "Is there anything specific you'd like to know about our tools? I'm here to help guide you through any process!",
        }
    }

    setMessages((prev) => [...prev, response])
  }

  return (
    <>
      {/* Floating Button */}
      {!isOpen && (
        <Button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-lg hover:shadow-xl transition-all duration-200 z-50 animate-pulse-slow"
        >
          <MessageCircle className="w-6 h-6 text-white" />
        </Button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <Card className="fixed bottom-6 right-6 w-96 h-[600px] shadow-2xl z-50 flex flex-col animate-in slide-in-from-bottom-4 duration-300">
          <CardHeader className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-t-lg">
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2 text-lg">
                <Sparkles className="w-5 h-5" />
                WebbX AI Assistant
                <Badge variant="secondary" className="bg-white/20 text-white text-xs">
                  Online
                </Badge>
              </CardTitle>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsOpen(false)}
                className="text-white hover:bg-white/20"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          </CardHeader>

          <CardContent className="flex-1 flex flex-col p-0">
            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((message, index) => (
                <div key={index} className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-[85%] ${message.role === "user" ? "" : "space-y-3"}`}>
                    <div
                      className={`p-3 rounded-lg text-sm ${
                        message.role === "user"
                          ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white"
                          : "bg-gray-100 text-gray-900"
                      }`}
                    >
                      {message.content}
                    </div>

                    {/* Quick Actions */}
                    {message.quickActions && (
                      <div className="flex flex-wrap gap-2">
                        {message.quickActions.map((action, actionIndex) =>
                          action.href && action.href !== "#" ? (
                            <Link key={actionIndex} href={action.href}>
                              <Button
                                size="sm"
                                variant="bordered"
                                className="text-xs h-8 gap-1 hover:bg-blue-50 hover:border-blue-300 bg-transparent"
                              >
                                {action.icon}
                                {action.label}
                              </Button>
                            </Link>
                          ) : (
                            <Button
                              key={actionIndex}
                              size="sm"
                              variant="bordered"
                              onClick={() => handleQuickAction(action.action, action.href)}
                              className="text-xs h-8 gap-1 hover:bg-blue-50 hover:border-blue-300"
                            >
                              {action.icon}
                              {action.label}
                            </Button>
                          ),
                        )}
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {/* Typing Indicator */}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-gray-100 text-gray-900 p-3 rounded-lg text-sm flex items-center gap-2">
                    <div className="flex space-x-1">
                      <div
                        className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                        style={{ animationDelay: "0ms" }}
                      ></div>
                      <div
                        className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                        style={{ animationDelay: "150ms" }}
                      ></div>
                      <div
                        className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                        style={{ animationDelay: "300ms" }}
                      ></div>
                    </div>
                    <span>AI is thinking...</span>
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <div className="border-t p-4">
              <div className="flex gap-2">
                <Input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask me about PDF or image tools..."
                  onKeyPress={(e) => e.key === "Enter" && !isTyping && handleSend()}
                  className="flex-1"
                  disabled={isTyping}
                />
                <Button
                  onClick={handleSend}
                  size="sm"
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                  disabled={isTyping || !input.trim()}
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>

              {/* Quick Suggestions */}
              <div className="flex flex-wrap gap-2 mt-3">
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => setInput("How do I compress a PDF?")}
                  className="text-xs h-7 text-gray-500 hover:text-gray-700"
                >
                  Compress PDF
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => setInput("Remove background from image")}
                  className="text-xs h-7 text-gray-500 hover:text-gray-700"
                >
                  Remove Background
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => setInput("What tools do you have?")}
                  className="text-xs h-7 text-gray-500 hover:text-gray-700"
                >
                  Show Tools
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </>
  )
}
