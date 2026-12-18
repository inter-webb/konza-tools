'use client';

import { ChatBot } from '@/components/base/chat-bot';
import { SharedNavigation } from '@/components/base/shared-navigation';
import { Button } from '@/components/ui/button';
import { Menu, Sparkles } from 'lucide-react';
import { PropsWithChildren, useState } from 'react';

import { Avatar, AvatarFallback } from '@/components/ui/avatar';

export default function ProtectedLayout({ children }: PropsWithChildren) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="h-screen relative bg-gradient-to-br from-gray-50 to-gray-100 flex overflow-hidden">
      <SharedNavigation
        sidebarCollapsed={sidebarCollapsed}
        setSidebarCollapsed={setSidebarCollapsed}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
      />

      {/* Main Content */}
      <div
        className="flex-1 flex flex-col min-w-0 h-full"
        // className="flex max-h-screen w-full flex-col overflow-y-auto  p-5 pt-20 lg:pt-8"
      >
        <TopNavBar setMobileMenuOpen={setMobileMenuOpen} />
        {children}
      </div>

      {/* Floating AI Chatbot */}
      <ChatBot />
    </div>
  );
}

function TopNavBar({
  setMobileMenuOpen,
}: {
  setMobileMenuOpen: (open: boolean) => void;
  user?: any;
}) {
  return (
    <>
      {/* Mobile Header */}
      <div className="lg:hidden bg-white/95 backdrop-blur-xl border-b border-gray-200/50 px-4 py-3 flex items-center justify-between shadow-sm flex-shrink-0">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setMobileMenuOpen(true)}
          className="w-10 h-10 p-0 hover:bg-gray-100 rounded-xl"
        >
          <Menu className="w-5 h-5" />
        </Button>

        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-purple-500/25">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            WebbX
          </span>
        </div>

        <div className="flex items-center gap-2">
          <Button className="bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:from-purple-700 hover:to-blue-700 gap-2 shadow-lg shadow-purple-500/25 rounded-xl h-10 px-4">
            <Sparkles className="w-4 h-4" />
            <span className="hidden sm:inline">Ask AI</span>
          </Button>
          <div className="flex -space-x-2">
            <Avatar className="w-8 h-8 border-2 border-white shadow-lg shadow-red-500/25">
              <AvatarFallback className="bg-gradient-to-br from-red-500 to-pink-500 text-white text-xs">
                RS
              </AvatarFallback>
            </Avatar>
            <Avatar className="w-8 h-8 border-2 border-white shadow-lg shadow-blue-500/25">
              <AvatarFallback className="bg-gradient-to-br from-blue-500 to-indigo-500 text-white text-xs">
                AB
              </AvatarFallback>
            </Avatar>
            <Avatar className="w-8 h-8 border-2 border-white shadow-lg shadow-green-500/25">
              <AvatarFallback className="bg-gradient-to-br from-green-500 to-emerald-500 text-white text-xs">
                JS
              </AvatarFallback>
            </Avatar>
            <div className="w-8 h-8 bg-gradient-to-br from-gray-100 to-gray-200 border-2 border-white rounded-full flex items-center justify-center shadow-lg">
              <span className="text-xs text-gray-600 font-medium">+5</span>
            </div>
          </div>
        </div>
      </div>

      {/* Desktop Top Bar */}
      <div className="hidden lg:block bg-white/95 backdrop-blur-xl border-b border-gray-200/50 px-8 py-4 shadow-sm flex-shrink-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <span>Workspace</span>
              <span>›</span>
              <span className="text-gray-900 font-medium">WebbX Tools</span>
            </div>
          </div>

          <Button className="bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:from-purple-700 hover:to-blue-700 gap-2 shadow-lg shadow-purple-500/25 rounded-xl">
            <Sparkles className="w-4 h-4" />
            Ask AI
          </Button>
        </div>
      </div>
    </>
  );
}
