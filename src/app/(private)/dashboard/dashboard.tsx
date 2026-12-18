'use client';

import { Plus, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import Link from 'next/link';

export function Dashboard() {
  return (
    <div className="flex-1 flex flex-col min-w-0 h-full">
      {/* Workspace Header */}
      <div className="bg-white/95 backdrop-blur-xl px-4 lg:px-8 py-6 border-b border-gray-100/50 flex-shrink-0">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 bg-gradient-to-r from-teal-400 to-blue-400 rounded-full shadow-lg shadow-teal-500/25" />
              <h1 className="text-xl lg:text-2xl font-bold text-gray-900">
                WebbX Tools
              </h1>
              <Badge className="bg-gradient-to-r from-gray-800 to-gray-900 text-white text-xs px-3 py-1 shadow-lg shadow-gray-500/25 rounded-full">
                Utility
              </Badge>
            </div>
          </div>

          {/* <div className="flex items-center gap-2">
            /// TODO: Add filters
          </div> */}
        </div>

        {/* Navigation Tabs - Hidden on mobile, shown on desktop */}
        {/* <div className="hidden lg:flex items-center gap-8 mt-6">
          <Button
            variant="ghost"
            className="gap-2 text-gray-900 border-b-2 border-purple-500 rounded-none pb-2 hover:bg-transparent"
          >
            <div className="w-2 h-2 bg-purple-500 rounded-full shadow-sm shadow-purple-500/50" />
            Your Tools
          </Button>
          <Button
            variant="ghost"
            className="gap-2 text-gray-500 hover:text-purple-600 hover:bg-purple-50 rounded-xl transition-all duration-200"
          >
            <div className="w-2 h-2 bg-gray-400 rounded-full" />
            Recent Files
          </Button>
          <Button
            variant="ghost"
            className="gap-2 text-gray-500 hover:text-purple-600 hover:bg-purple-50 rounded-xl transition-all duration-200"
          >
            <div className="w-2 h-2 bg-gray-400 rounded-full" />
            Workflows
          </Button>
          <Button
            variant="ghost"
            className="gap-2 text-gray-500 hover:text-purple-600 hover:bg-purple-50 rounded-xl transition-all duration-200"
          >
            <div className="w-2 h-2 bg-gray-400 rounded-full" />
            Settings
          </Button>
        </div> */}
      </div>

      {/* Tools Section */}
      <div className="flex-1 bg-gradient-to-br from-gray-50 to-gray-100 p-4 lg:p-8 overflow-y-auto">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
          <h2 className="text-lg lg:text-xl font-bold text-gray-900">
            Your Tools
          </h2>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            {/* Filter Buttons - Horizontal scroll on mobile */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0">
              <Button
                variant="bordered"
                size="sm"
                className="text-purple-600 bg-purple-50 border-purple-200 hover:bg-purple-100 shadow-sm shadow-purple-500/10 rounded-xl whitespace-nowrap"
              >
                All Tools
              </Button>
              <Link href="/pdf-tools">
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-gray-500 hover:text-orange-600 hover:bg-orange-50 rounded-xl whitespace-nowrap"
                >
                  PDF Tools
                </Button>
              </Link>
              <Link href="/image-tools">
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-gray-500 hover:text-green-600 hover:bg-green-50 rounded-xl whitespace-nowrap"
                >
                  Image Tools
                </Button>
              </Link>
              <Button
                variant="ghost"
                size="sm"
                className="text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-xl whitespace-nowrap"
              >
                Favorites
              </Button>
            </div>

            <div className="flex gap-2">
              <Button className="bg-gradient-to-r from-gray-800 to-gray-900 text-white hover:from-gray-900 hover:to-black gap-2 shadow-lg shadow-gray-500/25 rounded-xl flex-1 sm:flex-none">
                <Plus className="w-4 h-4" />
                <span className="hidden sm:inline">Add New</span>
              </Button>

              <Button
                variant="bordered"
                className="gap-2 bg-white/80 backdrop-blur-sm border-gray-200 hover:bg-white shadow-sm rounded-xl"
              >
                <Filter className="w-4 h-4" />
                <span className="hidden lg:inline">Quick Filters</span>
              </Button>
            </div>
          </div>
        </div>

        {/* Tools Grid - Responsive */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* PDF Tools Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-1 h-6 bg-gradient-to-b from-orange-400 to-red-500 rounded-full shadow-sm shadow-orange-500/25" />
              <h3 className="font-semibold text-gray-900">PDF Tools</h3>
              <Badge
                variant="secondary"
                className="bg-orange-100 text-orange-700 shadow-sm shadow-orange-500/10 rounded-full"
              >
                7
              </Badge>
            </div>

            <Link href="/pdf/compress">
              <Card className="hover:shadow-xl hover:shadow-orange-500/20 transition-all duration-300 cursor-pointer border-0 bg-white/80 backdrop-blur-sm hover:bg-white hover:-translate-y-1 rounded-2xl">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <Badge
                      variant="outline"
                      className="text-xs border-orange-200 text-orange-700 bg-orange-50 rounded-full"
                    >
                      PDF - 01
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <h4 className="font-bold text-gray-900 mb-2">PDF Compress</h4>
                  <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                    Reduce PDF file size while maintaining quality for faster
                    sharing
                  </p>
                  <div className="flex items-center justify-between">
                    <Badge
                      variant="outline"
                      className="text-xs bg-green-50 text-green-700 border-green-200 rounded-full"
                    >
                      Ready to use
                    </Badge>
                    <div className="flex items-center gap-2">
                      <Avatar className="w-6 h-6 shadow-sm shadow-orange-500/25">
                        <AvatarFallback className="bg-gradient-to-br from-orange-500 to-red-500 text-white text-xs">
                          W
                        </AvatarFallback>
                      </Avatar>
                      <span className="text-xs text-gray-500 font-medium">
                        4
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>

            <Link href="/pdf/merge">
              <Card className="hover:shadow-xl hover:shadow-orange-500/20 transition-all duration-300 cursor-pointer border-0 bg-white/80 backdrop-blur-sm hover:bg-white hover:-translate-y-1 rounded-2xl">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <Badge
                      variant="outline"
                      className="text-xs border-orange-200 text-orange-700 bg-orange-50 rounded-full"
                    >
                      PDF - 02
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <h4 className="font-bold text-gray-900 mb-2">PDF Merge</h4>
                  <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                    Combine multiple PDF files into a single document
                  </p>
                  <div className="flex items-center justify-between">
                    <Badge
                      variant="outline"
                      className="text-xs bg-green-50 text-green-700 border-green-200 rounded-full"
                    >
                      Ready to use
                    </Badge>
                    <div className="flex items-center gap-2">
                      <Avatar className="w-6 h-6 shadow-sm shadow-blue-500/25">
                        <AvatarFallback className="bg-gradient-to-br from-blue-500 to-indigo-500 text-white text-xs">
                          AB
                        </AvatarFallback>
                      </Avatar>
                      <span className="text-xs text-gray-500 font-medium">
                        2
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>

            <Link href="/pdf/convert">
              <Card className="hover:shadow-xl hover:shadow-orange-500/20 transition-all duration-300 cursor-pointer border-0 bg-white/80 backdrop-blur-sm hover:bg-white hover:-translate-y-1 rounded-2xl">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <Badge
                      variant="outline"
                      className="text-xs border-orange-200 text-orange-700 bg-orange-50 rounded-full"
                    >
                      PDF - 03
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <h4 className="font-bold text-gray-900 mb-2">PDF Convert</h4>
                  <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                    Convert PDF files to Word, Text, Images and more
                  </p>
                  <div className="flex items-center justify-between">
                    <Badge
                      variant="outline"
                      className="text-xs bg-green-50 text-green-700 border-green-200 rounded-full"
                    >
                      Ready to use
                    </Badge>
                    <div className="flex items-center gap-2">
                      <Avatar className="w-6 h-6 shadow-sm shadow-purple-500/25">
                        <AvatarFallback className="bg-gradient-to-br from-purple-500 to-pink-500 text-white text-xs">
                          PC
                        </AvatarFallback>
                      </Avatar>
                      <span className="text-xs text-gray-500 font-medium">
                        3
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          </div>

          {/* Image Tools Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-1 h-6 bg-gradient-to-b from-green-400 to-teal-500 rounded-full shadow-sm shadow-green-500/25" />
              <h3 className="font-semibold text-gray-900">Image Tools</h3>
              <Badge
                variant="secondary"
                className="bg-green-100 text-green-700 shadow-sm shadow-green-500/10 rounded-full"
              >
                2
              </Badge>
            </div>

            <Link href="/image/bg-remove">
              <Card className="hover:shadow-xl hover:shadow-green-500/20 transition-all duration-300 cursor-pointer border-0 bg-white/80 backdrop-blur-sm hover:bg-white hover:-translate-y-1 rounded-2xl">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <Badge
                      variant="outline"
                      className="text-xs border-green-200 text-green-700 bg-green-50 rounded-full"
                    >
                      IMG - 03
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <h4 className="font-bold text-gray-900 mb-2">
                    Background Removal
                  </h4>
                  <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                    Remove backgrounds from images with AI precision
                  </p>
                  <div className="flex items-center justify-between">
                    <Badge
                      variant="outline"
                      className="text-xs bg-green-50 text-green-700 border-green-200 rounded-full"
                    >
                      Ready to use
                    </Badge>
                    <div className="flex items-center gap-2">
                      <Avatar className="w-6 h-6 shadow-sm shadow-green-500/25">
                        <AvatarFallback className="bg-gradient-to-br from-green-500 to-emerald-500 text-white text-xs">
                          JS
                        </AvatarFallback>
                      </Avatar>
                      <span className="text-xs text-gray-500 font-medium">
                        6
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>

            <Link href="/image/compress">
              <Card className="hover:shadow-xl hover:shadow-green-500/20 transition-all duration-300 cursor-pointer border-0 bg-white/80 backdrop-blur-sm hover:bg-white hover:-translate-y-1 rounded-2xl">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <Badge
                      variant="outline"
                      className="text-xs border-green-200 text-green-700 bg-green-50 rounded-full"
                    >
                      IMG - 04
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <h4 className="font-bold text-gray-900 mb-2">
                    Image Compress
                  </h4>
                  <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                    Optimize image file sizes for web and mobile
                  </p>
                  <div className="flex items-center justify-between">
                    <Badge
                      variant="outline"
                      className="text-xs bg-green-50 text-green-700 border-green-200 rounded-full"
                    >
                      Ready to use
                    </Badge>
                    <div className="flex items-center gap-2">
                      <Avatar className="w-6 h-6 shadow-sm shadow-blue-500/25">
                        <AvatarFallback className="bg-gradient-to-br from-blue-500 to-cyan-500 text-white text-xs">
                          IC
                        </AvatarFallback>
                      </Avatar>
                      <span className="text-xs text-gray-500 font-medium">
                        3
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          </div>

          {/* More Tools Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-1 h-6 bg-gradient-to-b from-blue-400 to-purple-500 rounded-full shadow-sm shadow-blue-500/25" />
              <h3 className="font-semibold text-gray-900">More Tools</h3>
              <Badge
                variant="secondary"
                className="bg-blue-100 text-blue-700 shadow-sm shadow-blue-500/10 rounded-full"
              >
                5
              </Badge>
            </div>

            <Card className="hover:shadow-xl hover:shadow-blue-500/20 transition-all duration-300 border-0 bg-white/80 backdrop-blur-sm hover:bg-white hover:-translate-y-1 rounded-2xl">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <Badge
                    variant="outline"
                    className="text-xs border-blue-200 text-blue-700 bg-blue-50 rounded-full"
                  >
                    TOOL - 05
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <h4 className="font-bold text-gray-900 mb-2">Text Extractor</h4>
                <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                  Extract text from images and PDFs with OCR
                </p>
                <div className="flex items-center justify-between">
                  <Badge
                    variant="outline"
                    className="text-xs bg-green-50 text-green-700 border-green-200 rounded-full"
                  >
                    Ready to use
                  </Badge>
                  <div className="flex items-center gap-2">
                    <Avatar className="w-6 h-6 shadow-sm shadow-teal-500/25">
                      <AvatarFallback className="bg-gradient-to-br from-teal-500 to-cyan-500 text-white text-xs">
                        TK
                      </AvatarFallback>
                    </Avatar>
                    <span className="text-xs text-gray-500 font-medium">8</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl hover:shadow-blue-500/20 transition-all duration-300 border-0 bg-white/80 backdrop-blur-sm hover:bg-white hover:-translate-y-1 rounded-2xl">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <Badge
                    variant="outline"
                    className="text-xs border-blue-200 text-blue-700 bg-blue-50 rounded-full"
                  >
                    TOOL - 06
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <h4 className="font-bold text-gray-900 mb-2">QR Generator</h4>
                <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                  Create custom QR codes for links and text
                </p>
                <div className="flex items-center justify-between">
                  <Badge
                    variant="outline"
                    className="text-xs bg-green-50 text-green-700 border-green-200 rounded-full"
                  >
                    Ready to use
                  </Badge>
                  <div className="flex items-center gap-2">
                    <Avatar className="w-6 h-6 shadow-sm shadow-indigo-500/25">
                      <AvatarFallback className="bg-gradient-to-br from-indigo-500 to-purple-500 text-white text-xs">
                        QR
                      </AvatarFallback>
                    </Avatar>
                    <span className="text-xs text-gray-500 font-medium">5</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
