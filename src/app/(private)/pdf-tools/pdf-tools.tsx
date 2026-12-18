'use client';

import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import Link from 'next/link';
import { FileText } from 'lucide-react';

export default function PDFToolsPage() {
  return (
    <>
      <div className="bg-white/95 backdrop-blur-xl px-4 lg:px-8 py-6 border-b border-gray-100/50 flex-shrink-0">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gradient-to-br from-orange-400 to-red-500 rounded-xl flex items-center justify-center shadow-lg shadow-orange-500/25">
                <FileText className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-xl lg:text-2xl font-bold text-gray-900">
                PDF Tools
              </h1>
              <Badge className="bg-gradient-to-r from-orange-500 to-red-500 text-white text-xs px-3 py-1 shadow-lg shadow-orange-500/25 rounded-full">
                4 Tools
              </Badge>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button className="bg-gradient-to-r from-gray-800 to-gray-900 text-white hover:from-gray-900 hover:to-black gap-2 shadow-lg shadow-gray-500/25 rounded-xl">
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">Add Tool</span>
            </Button>
          </div>
        </div>

        <p className="text-gray-600 mt-4 leading-relaxed">
          Comprehensive PDF processing tools for compression, merging,
          conversion, and more. All tools work offline and maintain your
          document privacy.
        </p>
      </div>

      {/* Tools Grid */}
      <div className="flex-1 bg-gradient-to-br from-gray-50 to-gray-100 p-4 lg:p-8 overflow-y-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* PDF Compress */}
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
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-100 to-red-100 rounded-xl flex items-center justify-center">
                    <FileText className="w-6 h-6 text-orange-600" />
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <h4 className="font-bold text-gray-900 mb-2">PDF Compress</h4>
                <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                  Reduce PDF file size while maintaining quality for faster
                  sharing and storage optimization.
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
                        RS
                      </AvatarFallback>
                    </Avatar>
                    <span className="text-xs text-gray-500 font-medium">4</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>

          {/* PDF Merge */}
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
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-100 to-red-100 rounded-xl flex items-center justify-center">
                    <FileText className="w-6 h-6 text-orange-600" />
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <h4 className="font-bold text-gray-900 mb-2">PDF Merge</h4>
                <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                  Combine multiple PDF files into a single document with
                  customizable page ordering.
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
                    <span className="text-xs text-gray-500 font-medium">2</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>

          {/* PDF Convert */}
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
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-100 to-red-100 rounded-xl flex items-center justify-center">
                    <FileText className="w-6 h-6 text-orange-600" />
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <h4 className="font-bold text-gray-900 mb-2">PDF Convert</h4>
                <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                  Convert PDF files to Word, Text, Images and more formats with
                  high fidelity.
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
                    <span className="text-xs text-gray-500 font-medium">3</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>

          {/* PDF Split */}
          <Card className="hover:shadow-xl hover:shadow-orange-500/20 transition-all duration-300 cursor-pointer border-0 bg-white/80 backdrop-blur-sm hover:bg-white hover:-translate-y-1 rounded-2xl">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <Badge
                  variant="outline"
                  className="text-xs border-orange-200 text-orange-700 bg-orange-50 rounded-full"
                >
                  PDF - 04
                </Badge>
                <div className="w-12 h-12 bg-gradient-to-br from-orange-100 to-red-100 rounded-xl flex items-center justify-center">
                  <FileText className="w-6 h-6 text-orange-600" />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <h4 className="font-bold text-gray-900 mb-2">PDF Split</h4>
              <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                Split large PDF files into smaller documents by page ranges or
                individual pages.
              </p>
              <div className="flex items-center justify-between">
                <Badge
                  variant="outline"
                  className="text-xs bg-yellow-50 text-yellow-700 border-yellow-200 rounded-full"
                >
                  Coming Soon
                </Badge>
                <div className="flex items-center gap-2">
                  <Avatar className="w-6 h-6 shadow-sm shadow-teal-500/25">
                    <AvatarFallback className="bg-gradient-to-br from-teal-500 to-cyan-500 text-white text-xs">
                      PS
                    </AvatarFallback>
                  </Avatar>
                  <span className="text-xs text-gray-500 font-medium">-</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
