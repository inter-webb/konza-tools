"use client"

import { Search, Sparkles, FileText, ImageIcon, X, ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import Link from "next/link"
import { usePathname } from "next/navigation"

interface SharedNavigationProps {
  sidebarCollapsed: boolean
  setSidebarCollapsed: (collapsed: boolean) => void
  mobileMenuOpen: boolean
  setMobileMenuOpen: (open: boolean) => void
}

export function SharedNavigation({
  sidebarCollapsed,
  setSidebarCollapsed,
  mobileMenuOpen,
  setMobileMenuOpen,
}: SharedNavigationProps) {
  const pathname = usePathname()

  const isActive = (path: string) => {
    if (path === "/" && pathname === "/") return true
    if (path !== "/" && pathname.startsWith(path)) return true
    return false
  }

  return (
    <>
      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setMobileMenuOpen(false)} />
      )}

      {/* Left Sidebar */}
      <div
        className={`
        ${sidebarCollapsed ? "w-20" : "w-80"} 
        ${mobileMenuOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
        fixed lg:relative z-50 h-full bg-white/95 backdrop-blur-xl border-r border-gray-200/50 flex flex-col transition-all duration-300 ease-in-out shadow-xl lg:shadow-none
      `}
      >
        {/* Header */}
        <div className="p-6 border-b border-gray-100/50 flex-shrink-0">
          <div className="flex items-center justify-between mb-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-purple-500/25">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              {!sidebarCollapsed && (
                <span className="text-xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                  WebbX
                </span>
              )}
            </Link>

            {/* Collapse Toggle - Desktop */}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              className="hidden lg:flex w-8 h-8 p-0 hover:bg-gray-100 rounded-lg"
            >
              {sidebarCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
            </Button>

            {/* Close Button - Mobile */}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setMobileMenuOpen(false)}
              className="lg:hidden w-8 h-8 p-0"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>

          {/* Search */}
          {!sidebarCollapsed && (
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Search tools..."
                className="pl-10 bg-gray-50/50 border-gray-200/50 focus:bg-white focus:border-purple-300 focus:ring-2 focus:ring-purple-100 transition-all duration-200"
              />
            </div>
          )}
        </div>

        {/* Navigation */}
        <div className="flex-1 p-6 overflow-y-auto">
          <div className="space-y-2">
            <Link href="/">
              <Button
                variant="ghost"
                className={`
                  ${sidebarCollapsed ? "w-12 h-12 p-0 justify-center" : "w-full justify-start gap-3 h-12"} 
                  ${
                    isActive("/")
                      ? "text-purple-700 bg-gradient-to-r from-purple-50 to-blue-50 shadow-md shadow-purple-500/10"
                      : "text-gray-700 hover:bg-gradient-to-r hover:from-purple-50 hover:to-blue-50 hover:text-purple-700"
                  }
                  transition-all duration-200 rounded-xl shadow-sm hover:shadow-md hover:shadow-purple-500/10
                `}
              >
                <div className={`w-2 h-2 rounded-full ${isActive("/") ? "bg-purple-500" : "bg-purple-400"}`} />
                {!sidebarCollapsed && "Dashboard"}
              </Button>
            </Link>
          </div>

          {/* Utility Tools Section */}
          <div className="mt-8">
            {!sidebarCollapsed && (
              <div className="flex items-center gap-2 mb-4">
                <span className="text-sm font-semibold text-gray-900">Utility Tools</span>
              </div>
            )}

            <div className="space-y-2">
              {/* PDF Tools */}
              <Link href="/pdf-tools">
                <Button
                  variant="ghost"
                  className={`
                    ${sidebarCollapsed ? "w-12 h-12 p-0 justify-center" : "w-full justify-start gap-3 h-12"} 
                    ${
                      isActive("/pdf-tools")
                        ? "text-orange-700 bg-gradient-to-r from-orange-50 to-red-50 shadow-md shadow-orange-500/10"
                        : "text-gray-700 hover:bg-gradient-to-r hover:from-orange-50 hover:to-red-50 hover:text-orange-700"
                    }
                    transition-all duration-200 rounded-xl shadow-sm hover:shadow-md hover:shadow-orange-500/10
                  `}
                >
                  <div className="w-6 h-6 bg-gradient-to-br from-orange-400 to-red-500 rounded-lg flex items-center justify-center shadow-lg shadow-orange-500/25">
                    <FileText className="w-4 h-4 text-white" />
                  </div>
                  {!sidebarCollapsed && (
                    <>
                      <span>PDF Tools</span>
                      <Badge variant="secondary" className="ml-auto bg-orange-100 text-orange-700 text-xs shadow-sm">
                        4
                      </Badge>
                    </>
                  )}
                </Button>
              </Link>

              {/* Image Tools */}
              <Link href="/image-tools">
                <Button
                  variant="ghost"
                  className={`
                    ${sidebarCollapsed ? "w-12 h-12 p-0 justify-center" : "w-full justify-start gap-3 h-12"} 
                    ${
                      isActive("/image-tools")
                        ? "text-green-700 bg-gradient-to-r from-green-50 to-teal-50 shadow-md shadow-green-500/10"
                        : "text-gray-700 hover:bg-gradient-to-r hover:from-green-50 hover:to-teal-50 hover:text-green-700"
                    }
                    transition-all duration-200 rounded-xl shadow-sm hover:shadow-md hover:shadow-green-500/10
                  `}
                >
                  <div className="w-6 h-6 bg-gradient-to-br from-green-400 to-teal-500 rounded-lg flex items-center justify-center shadow-lg shadow-green-500/25">
                    <ImageIcon className="w-4 h-4 text-white" />
                  </div>
                  {!sidebarCollapsed && (
                    <>
                      <span>Image Tools</span>
                      <Badge variant="secondary" className="ml-auto bg-teal-100 text-teal-700 text-xs shadow-sm">
                        2
                      </Badge>
                    </>
                  )}
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* User Profile */}
        {!sidebarCollapsed && (
          <div className="p-6 border-t border-gray-100/50 flex-shrink-0">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-pink-400 via-purple-400 to-blue-400 rounded-2xl opacity-90 shadow-xl shadow-purple-500/25" />
              <div className="relative bg-white/95 backdrop-blur-sm rounded-2xl p-4 m-1 shadow-lg">
                <div className="flex items-center gap-3">
                  <Avatar className="w-12 h-12 shadow-lg shadow-purple-500/25">
                    <AvatarImage src="/placeholder.svg?height=48&width=48" />
                    <AvatarFallback className="bg-gradient-to-br from-purple-500 to-blue-500 text-white">
                      MC
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-semibold text-gray-900">Mike Cooper</div>
                    <div className="text-sm text-gray-500">mikecooper@gmail.com</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  )
}
