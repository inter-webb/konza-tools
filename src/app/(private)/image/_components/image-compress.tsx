"use client"

import { useState, useCallback, useRef } from "react"
import { useDropzone } from "react-dropzone"
import { ArrowLeft, Upload, Download, ImageIcon, FileArchiveIcon as Compress, Settings } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Slider } from "@/components/ui/slider"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import Link from "next/link"

export function ImageCompress() {
  const [files, setFiles] = useState<File[]>([])
  const [isProcessing, setIsProcessing] = useState(false)
  const [progress, setProgress] = useState(0)
  const [quality, setQuality] = useState([80])
  const [outputFormat, setOutputFormat] = useState("jpeg")
  const [compressedImages, setCompressedImages] = useState<
    {
      name: string
      originalUrl: string
      compressedUrl: string
      originalSize: number
      compressedSize: number
      compressionRatio: number
    }[]
  >([])
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const imageFiles = acceptedFiles.filter((file) => file.type.startsWith("image/"))
    setFiles(imageFiles)
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "image/*": [".png", ".jpg", ".jpeg", ".webp", ".bmp"],
    },
    multiple: true,
  })

  const compressImage = async (file: File): Promise<{ url: string; size: number }> => {
    return new Promise((resolve) => {
      const canvas = canvasRef.current
      if (!canvas) return resolve({ url: "", size: 0 })

      const ctx = canvas.getContext("2d")
      if (!ctx) return resolve({ url: "", size: 0 })

      const img = new Image()
      img.crossOrigin = "anonymous"

      img.onload = () => {
        // Calculate new dimensions (optional resize for compression)
        const maxWidth = 1920
        const maxHeight = 1080
        let { width, height } = img

        if (width > maxWidth || height > maxHeight) {
          const ratio = Math.min(maxWidth / width, maxHeight / height)
          width *= ratio
          height *= ratio
        }

        canvas.width = width
        canvas.height = height

        // Draw and compress
        ctx.drawImage(img, 0, 0, width, height)

        const mimeType = outputFormat === "png" ? "image/png" : "image/jpeg"
        const qualityValue = outputFormat === "png" ? 1 : quality[0] / 100

        canvas.toBlob(
          (blob) => {
            if (blob) {
              const url = URL.createObjectURL(blob)
              resolve({ url, size: blob.size })
            }
          },
          mimeType,
          qualityValue,
        )
      }

      img.src = URL.createObjectURL(file)
    })
  }

  const handleCompress = async () => {
    if (files.length === 0) return

    setIsProcessing(true)
    setProgress(0)

    for (let i = 0; i < files.length; i++) {
      const file = files[i]

      // Simulate processing time
      for (let j = 0; j <= 100; j += 20) {
        setProgress((i * 100 + j) / files.length)
        await new Promise((resolve) => setTimeout(resolve, 100))
      }

      const originalUrl = URL.createObjectURL(file)
      const { url: compressedUrl, size: compressedSize } = await compressImage(file)
      const compressionRatio = ((file.size - compressedSize) / file.size) * 100

      setCompressedImages((prev) => [
        ...prev,
        {
          name: file.name,
          originalUrl,
          compressedUrl,
          originalSize: file.size,
          compressedSize,
          compressionRatio,
        },
      ])
    }

    setIsProcessing(false)
    setProgress(100)
  }

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes"
    const k = 1024
    const sizes = ["Bytes", "KB", "MB", "GB"]
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Number.parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i]
  }

  const getOutputFileName = (originalName: string) => {
    const nameWithoutExt = originalName.replace(/\.[^/.]+$/, "")
    return `${nameWithoutExt}_compressed.${outputFormat}`
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hidden canvas for image processing */}
      <canvas ref={canvasRef} className="hidden" />

      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-8 py-4">
        <div className="flex items-center gap-4">
          <Link href="/">
            <Button variant="ghost" size="sm" className="gap-2">
              <ArrowLeft className="w-4 h-4" />
              Back to Dashboard
            </Button>
          </Link>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
              <Compress className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <h1 className="text-xl font-semibold text-gray-900">Image Compress</h1>
              <p className="text-sm text-gray-500">Optimize image file sizes for web and mobile</p>
            </div>
          </div>
        </div>
      </div>

      <div className="p-8 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Upload Section */}
          <div className="lg:col-span-3">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Upload className="w-5 h-5" />
                  Upload Images
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div
                  {...getRootProps()}
                  className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
                    isDragActive ? "border-blue-400 bg-blue-50" : "border-gray-300 hover:border-blue-400"
                  }`}
                >
                  <input {...getInputProps()} />
                  <ImageIcon className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  {isDragActive ? (
                    <p className="text-blue-600">Drop the images here...</p>
                  ) : (
                    <div>
                      <p className="text-gray-600 mb-2">Drag & drop images here, or click to select</p>
                      <p className="text-sm text-gray-500">Supports PNG, JPG, JPEG, WebP, BMP</p>
                    </div>
                  )}
                </div>

                {files.length > 0 && (
                  <div className="mt-6 space-y-3">
                    <h3 className="font-medium text-gray-900">Selected Images ({files.length})</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {files.map((file, index) => (
                        <div key={index} className="relative group">
                          <img
                            src={URL.createObjectURL(file) || "/placeholder.svg"}
                            alt={file.name}
                            className="w-full h-20 object-cover rounded-lg border"
                          />
                          <div className="absolute inset-0 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center">
                            <div className="text-white text-xs text-center px-2">
                              <p className="truncate">{file.name}</p>
                              <p>{formatFileSize(file.size)}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Processing */}
            {isProcessing && (
              <Card className="mt-6">
                <CardHeader>
                  <CardTitle>Compressing Images...</CardTitle>
                </CardHeader>
                <CardContent>
                  <Progress value={progress} className="mb-2" />
                  <p className="text-sm text-gray-600">{Math.round(progress)}% complete</p>
                </CardContent>
              </Card>
            )}

            {/* Results */}
            {compressedImages.length > 0 && (
              <Card className="mt-6">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Download className="w-5 h-5" />
                    Compressed Images
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {compressedImages.map((image, index) => (
                      <div key={index} className="border border-blue-200 rounded-lg p-4 bg-blue-50">
                        <div className="flex items-center justify-between mb-4">
                          <div>
                            <h4 className="font-medium text-gray-900">{getOutputFileName(image.name)}</h4>
                            <p className="text-sm text-gray-600">
                              {formatFileSize(image.originalSize)} → {formatFileSize(image.compressedSize)}
                              <span className="text-blue-600 ml-2 font-medium">
                                ({Math.round(image.compressionRatio)}% smaller)
                              </span>
                            </p>
                          </div>
                          <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                            <Download className="w-4 h-4 mr-2" />
                            Download
                          </Button>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <p className="text-sm font-medium text-gray-700 mb-2">Original</p>
                            <img
                              src={image.originalUrl || "/placeholder.svg"}
                              alt="Original"
                              className="w-full h-24 object-cover rounded border"
                            />
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-700 mb-2">Compressed</p>
                            <img
                              src={image.compressedUrl || "/placeholder.svg"}
                              alt="Compressed"
                              className="w-full h-24 object-cover rounded border"
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Settings Sidebar */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="w-5 h-5" />
                  Compression Settings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <Label className="text-sm font-medium">Output Format</Label>
                  <Select value={outputFormat} onValueChange={setOutputFormat}>
                    <SelectTrigger className="mt-2">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="jpeg">JPEG (smaller size)</SelectItem>
                      <SelectItem value="png">PNG (better quality)</SelectItem>
                      <SelectItem value="webp">WebP (modern format)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {outputFormat !== "png" && (
                  <div>
                    <Label className="text-sm font-medium">Quality Level</Label>
                    <div className="mt-2">
                      <Slider
                        value={quality}
                        onValueChange={setQuality}
                        max={100}
                        min={10}
                        step={5}
                        className="w-full"
                      />
                      <div className="flex justify-between text-xs text-gray-500 mt-1">
                        <span>Small</span>
                        <span>{quality[0]}%</span>
                        <span>High Quality</span>
                      </div>
                    </div>
                  </div>
                )}

                <Button
                  onClick={handleCompress}
                  disabled={files.length === 0 || isProcessing}
                  className="w-full bg-blue-600 hover:bg-blue-700"
                >
                  {isProcessing ? "Compressing..." : "Compress Images"}
                </Button>

                <div className="text-xs text-gray-500 space-y-1">
                  <p>• Maintains visual quality</p>
                  <p>• Reduces file size up to 80%</p>
                  <p>• Batch processing supported</p>
                  <p>• Web-optimized output</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
