'use client';

import { Plus, ImageIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import Link from 'next/link';
import { Badge } from '@heroui/react';

export function ImageToolsPage() {
  return (
    <>
      {/* Page Header */}
      <div className="bg-white/95 backdrop-blur-xl px-4 lg:px-8 py-6 border-b border-gray-100/50 flex-shrink-0">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-teal-500 rounded-xl flex items-center justify-center shadow-lg shadow-green-500/25">
                <ImageIcon className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-xl lg:text-2xl font-bold text-gray-900">
                Image Tools
              </h1>
              <Badge className="bg-gradient-to-r from-green-500 to-teal-500 text-white text-xs px-3 py-1 shadow-lg shadow-green-500/25 rounded-full">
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
          Advanced image processing tools for background removal, compression,
          format conversion, and enhancement. All processing happens locally to
          protect your privacy.
        </p>
      </div>

      {/* Tools Grid */}
      <div className="flex-1 bg-gradient-to-br from-gray-50 to-gray-100 p-4 lg:p-8 overflow-y-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Background Removal */}
          <Link href="/image/bg-remove">
            <Card className="hover:shadow-xl hover:shadow-green-500/20 transition-all duration-300 cursor-pointer border-0 bg-white/80 backdrop-blur-sm hover:bg-white hover:-translate-y-1 rounded-2xl">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <Badge className="text-xs border-green-200 text-green-700 bg-green-50 rounded-full">
                    IMG - 01
                  </Badge>
                  <div className="w-12 h-12 bg-gradient-to-br from-green-100 to-teal-100 rounded-xl flex items-center justify-center">
                    <ImageIcon className="w-6 h-6 text-green-600" />
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <h4 className="font-bold text-gray-900 mb-2">
                  Background Removal
                </h4>
                <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                  Remove backgrounds from images with AI precision. Perfect for
                  product photos and portraits.
                </p>
                <div className="flex items-center justify-between">
                  <Badge className="text-xs bg-green-50 text-green-700 border-green-200 rounded-full">
                    Ready to use
                  </Badge>
                  <div className="flex items-center gap-2">
                    <Avatar className="w-6 h-6 shadow-sm shadow-green-500/25">
                      <AvatarFallback className="bg-gradient-to-br from-green-500 to-emerald-500 text-white text-xs">
                        JS
                      </AvatarFallback>
                    </Avatar>
                    <span className="text-xs text-gray-500 font-medium">6</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>

          {/* Image Compress */}
          <Link href="/image/compress">
            <Card className="hover:shadow-xl hover:shadow-green-500/20 transition-all duration-300 cursor-pointer border-0 bg-white/80 backdrop-blur-sm hover:bg-white hover:-translate-y-1 rounded-2xl">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <Badge className="text-xs border-green-200 text-green-700 bg-green-50 rounded-full">
                    IMG - 02
                  </Badge>
                  <div className="w-12 h-12 bg-gradient-to-br from-green-100 to-teal-100 rounded-xl flex items-center justify-center">
                    <ImageIcon className="w-6 h-6 text-green-600" />
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <h4 className="font-bold text-gray-900 mb-2">Image Compress</h4>
                <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                  Optimize image file sizes for web and mobile while maintaining
                  visual quality.
                </p>
                <div className="flex items-center justify-between">
                  <Badge className="text-xs bg-green-50 text-green-700 border-green-200 rounded-full">
                    Ready to use
                  </Badge>
                  <div className="flex items-center gap-2">
                    <Avatar className="w-6 h-6 shadow-sm shadow-blue-500/25">
                      <AvatarFallback className="bg-gradient-to-br from-blue-500 to-cyan-500 text-white text-xs">
                        IC
                      </AvatarFallback>
                    </Avatar>
                    <span className="text-xs text-gray-500 font-medium">3</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>

          {/* Image Resize */}
          <Card className="hover:shadow-xl hover:shadow-green-500/20 transition-all duration-300 cursor-pointer border-0 bg-white/80 backdrop-blur-sm hover:bg-white hover:-translate-y-1 rounded-2xl">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <Badge className="text-xs border-green-200 text-green-700 bg-green-50 rounded-full">
                  IMG - 03
                </Badge>
                <div className="w-12 h-12 bg-gradient-to-br from-green-100 to-teal-100 rounded-xl flex items-center justify-center">
                  <ImageIcon className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <h4 className="font-bold text-gray-900 mb-2">Image Resize</h4>
              <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                Resize images to specific dimensions or percentages with smart
                scaling algorithms.
              </p>
              <div className="flex items-center justify-between">
                <Badge className="text-xs bg-yellow-50 text-yellow-700 border-yellow-200 rounded-full">
                  Coming Soon
                </Badge>
                <div className="flex items-center gap-2">
                  <Avatar className="w-6 h-6 shadow-sm shadow-teal-500/25">
                    <AvatarFallback className="bg-gradient-to-br from-teal-500 to-cyan-500 text-white text-xs">
                      IR
                    </AvatarFallback>
                  </Avatar>
                  <span className="text-xs text-gray-500 font-medium">-</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Format Converter */}
          <Card className="hover:shadow-xl hover:shadow-green-500/20 transition-all duration-300 cursor-pointer border-0 bg-white/80 backdrop-blur-sm hover:bg-white hover:-translate-y-1 rounded-2xl">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <Badge className="text-xs border-green-200 text-green-700 bg-green-50 rounded-full">
                  IMG - 04
                </Badge>
                <div className="w-12 h-12 bg-gradient-to-br from-green-100 to-teal-100 rounded-xl flex items-center justify-center">
                  <ImageIcon className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <h4 className="font-bold text-gray-900 mb-2">Format Converter</h4>
              <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                Convert between image formats: JPG, PNG, WebP, AVIF, and more
                with quality control.
              </p>
              <div className="flex items-center justify-between">
                <Badge className="text-xs bg-yellow-50 text-yellow-700 border-yellow-200 rounded-full">
                  Coming Soon
                </Badge>
                <div className="flex items-center gap-2">
                  <Avatar className="w-6 h-6 shadow-sm shadow-purple-500/25">
                    <AvatarFallback className="bg-gradient-to-br from-purple-500 to-pink-500 text-white text-xs">
                      FC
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
