'use client';

import { useState, useCallback, useRef } from 'react';
import { useDropzone } from 'react-dropzone';
import {
  ArrowLeft,
  Upload,
  Download,
  ImageIcon,
  Wand2,
  Settings,
  Eye,
  EyeOff,
  Palette,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';

export function BackgroundRemoval() {
  const [files, setFiles] = useState<File[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [edgeSmoothing, setEdgeSmoothing] = useState([75]);
  const [showPreview, setShowPreview] = useState(true);

  const [shadowEnabled, setShadowEnabled] = useState(false);
  const [shadowType, setShadowType] = useState('drop');
  const [shadowOffsetX, setShadowOffsetX] = useState([5]);
  const [shadowOffsetY, setShadowOffsetY] = useState([5]);
  const [shadowBlur, setShadowBlur] = useState([10]);
  const [shadowOpacity, setShadowOpacity] = useState([50]);
  const [shadowColor, setShadowColor] = useState('#000000');
  const [glowEnabled, setGlowEnabled] = useState(false);
  const [glowColor, setGlowColor] = useState('#ffffff');
  const [glowIntensity, setGlowIntensity] = useState([30]);
  const [outlineEnabled, setOutlineEnabled] = useState(false);
  const [outlineWidth, setOutlineWidth] = useState([2]);
  const [outlineColor, setOutlineColor] = useState('#ffffff');

  const [processedImages, setProcessedImages] = useState<
    {
      name: string;
      originalUrl: string;
      processedUrl: string;
      originalSize: number;
      processedSize: number;
    }[]
  >([]);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const imageFiles = acceptedFiles.filter((file) =>
      file.type.startsWith('image/'),
    );
    setFiles(imageFiles);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.png', '.jpg', '.jpeg', '.webp', '.bmp'],
    },
    multiple: true,
  });

  const processImage = async (file: File): Promise<string> => {
    return new Promise((resolve) => {
      const canvas = canvasRef.current;
      if (!canvas) return resolve('');

      const ctx = canvas.getContext('2d');
      if (!ctx) return resolve('');

      const img = new Image();
      img.crossOrigin = 'anonymous';

      img.onload = () => {
        const padding = 50; // Extra space for shadows and effects
        canvas.width = img.width + padding * 2;
        canvas.height = img.height + padding * 2;

        // Clear canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Apply shadow if enabled
        if (shadowEnabled) {
          ctx.shadowColor = shadowColor;
          ctx.shadowBlur = shadowBlur[0];
          ctx.shadowOffsetX = shadowOffsetX[0];
          ctx.shadowOffsetY = shadowOffsetY[0];
          ctx.globalAlpha = shadowOpacity[0] / 100;
        }

        // Draw original image with padding offset
        ctx.drawImage(img, padding, padding);

        // Reset shadow settings
        ctx.shadowColor = 'transparent';
        ctx.shadowBlur = 0;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;
        ctx.globalAlpha = 1;

        // Get image data for background removal
        const imageData = ctx.getImageData(
          padding,
          padding,
          img.width,
          img.height,
        );
        const data = imageData.data;

        // Simple background removal simulation (remove white/light backgrounds)
        for (let i = 0; i < data.length; i += 4) {
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];

          // If pixel is close to white/light gray, make it transparent
          const brightness = (r + g + b) / 3;
          if (brightness > 200) {
            data[i + 3] = 0; // Make transparent
          }
        }

        // Apply edge smoothing based on slider value
        const smoothing = edgeSmoothing[0] / 100;
        for (let i = 0; i < data.length; i += 4) {
          if (data[i + 3] > 0 && data[i + 3] < 255) {
            data[i + 3] = Math.floor(data[i + 3] * smoothing);
          }
        }

        // Put processed image data back
        ctx.putImageData(imageData, padding, padding);

        // Apply glow effect if enabled
        if (glowEnabled) {
          const glowCanvas = document.createElement('canvas');
          const glowCtx = glowCanvas.getContext('2d');
          if (glowCtx) {
            glowCanvas.width = canvas.width;
            glowCanvas.height = canvas.height;

            glowCtx.filter = `blur(${glowIntensity[0]}px)`;
            glowCtx.globalAlpha = 0.8;
            glowCtx.fillStyle = glowColor;
            glowCtx.fillRect(0, 0, glowCanvas.width, glowCanvas.height);
            glowCtx.globalCompositeOperation = 'destination-in';
            glowCtx.drawImage(canvas, 0, 0);

            ctx.globalCompositeOperation = 'destination-over';
            ctx.drawImage(glowCanvas, 0, 0);
            ctx.globalCompositeOperation = 'source-over';
          }
        }

        // Apply outline if enabled
        if (outlineEnabled) {
          ctx.strokeStyle = outlineColor;
          ctx.lineWidth = outlineWidth[0];
          ctx.globalCompositeOperation = 'destination-over';

          // Create outline by stroking the image shape
          const outlineImageData = ctx.getImageData(
            0,
            0,
            canvas.width,
            canvas.height,
          );
          const outlineData = outlineImageData.data;

          for (let i = 0; i < outlineData.length; i += 4) {
            if (outlineData[i + 3] > 0) {
              ctx.fillStyle = outlineColor;
              const x = (i / 4) % canvas.width;
              const y = Math.floor(i / 4 / canvas.width);
              ctx.fillRect(
                x - outlineWidth[0],
                y - outlineWidth[0],
                outlineWidth[0] * 2,
                outlineWidth[0] * 2,
              );
            }
          }

          ctx.globalCompositeOperation = 'source-over';
        }

        // Convert to blob and create URL
        canvas.toBlob((blob) => {
          if (blob) {
            const url = URL.createObjectURL(blob);
            resolve(url);
          }
        }, 'image/png');
      };

      img.src = URL.createObjectURL(file);
    });
  };

  const handleRemoveBackground = async () => {
    if (files.length === 0) return;

    setIsProcessing(true);
    setProgress(0);

    for (let i = 0; i < files.length; i++) {
      const file = files[i];

      // Simulate processing time
      for (let j = 0; j <= 100; j += 10) {
        setProgress((i * 100 + j) / files.length);
        await new Promise((resolve) => setTimeout(resolve, 100));
      }

      const originalUrl = URL.createObjectURL(file);
      const processedUrl = await processImage(file);

      setProcessedImages((prev) => [
        ...prev,
        {
          name: file.name,
          originalUrl,
          processedUrl,
          originalSize: file.size,
          processedSize: Math.floor(file.size * 0.8), // Simulate size change
        },
      ]);
    }

    setIsProcessing(false);
    setProgress(100);
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return (
      Number.parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hidden canvas for image processing */}
      <canvas ref={canvasRef} className="hidden" />

      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-8 py-4">
        <div className="flex items-center gap-4">
          <Button href="/" variant="ghost" size="sm" className="gap-2">
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Button>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
              <Wand2 className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <h1 className="text-xl font-semibold text-gray-900">
                Background Removal
              </h1>
              <p className="text-sm text-gray-500">
                Remove backgrounds from images with AI precision
              </p>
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
                    isDragActive
                      ? 'border-green-400 bg-green-50'
                      : 'border-gray-300 hover:border-green-400'
                  }`}
                >
                  <input {...getInputProps()} />
                  <ImageIcon className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  {isDragActive ? (
                    <p className="text-green-600">Drop the images here...</p>
                  ) : (
                    <div>
                      <p className="text-gray-600 mb-2">
                        Drag & drop images here, or click to select
                      </p>
                      <p className="text-sm text-gray-500">
                        Supports PNG, JPG, JPEG, WebP, BMP
                      </p>
                    </div>
                  )}
                </div>

                {files.length > 0 && (
                  <div className="mt-6 space-y-3">
                    <h3 className="font-medium text-gray-900">
                      Selected Images ({files.length})
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {files.map((file, index) => (
                        <div key={index} className="relative group">
                          <img
                            src={
                              URL.createObjectURL(file) || '/placeholder.svg'
                            }
                            alt={file.name}
                            className="w-full h-24 object-cover rounded-lg border"
                          />
                          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center">
                            <p className="text-white text-xs text-center px-2">
                              {file.name}
                            </p>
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
                  <CardTitle>Processing Images...</CardTitle>
                </CardHeader>
                <CardContent>
                  <Progress value={progress} className="mb-2" />
                  <p className="text-sm text-gray-600">
                    {Math.round(progress)}% complete
                  </p>
                </CardContent>
              </Card>
            )}

            {/* Results */}
            {processedImages.length > 0 && (
              <Card className="mt-6">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Download className="w-5 h-5" />
                    Processed Images
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {processedImages.map((image, index) => (
                      <div
                        key={index}
                        className="border border-green-200 rounded-lg p-4 bg-green-50"
                      >
                        <div className="flex items-center justify-between mb-4">
                          <h4 className="font-medium text-gray-900">
                            {image.name}
                          </h4>
                          <Button
                            size="sm"
                            className="bg-green-600 hover:bg-green-700"
                          >
                            <Download className="w-4 h-4 mr-2" />
                            Download PNG
                          </Button>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <p className="text-sm font-medium text-gray-700 mb-2">
                              Original
                            </p>
                            <img
                              src={image.originalUrl || '/placeholder.svg'}
                              alt="Original"
                              className="w-full h-32 object-cover rounded border"
                            />
                            <p className="text-xs text-gray-500 mt-1">
                              {formatFileSize(image.originalSize)}
                            </p>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-700 mb-2">
                              Background Removed
                            </p>
                            <div className="relative">
                              <img
                                src={image.processedUrl || '/placeholder.svg'}
                                alt="Processed"
                                className="w-full h-32 object-cover rounded border"
                                style={{
                                  backgroundColor: showPreview
                                    ? '#f3f4f6'
                                    : 'transparent',
                                }}
                              />
                              {showPreview && (
                                <div className="absolute inset-0 bg-gray-200 -z-10 rounded" />
                              )}
                            </div>
                            <p className="text-xs text-gray-500 mt-1">
                              {formatFileSize(image.processedSize)}
                            </p>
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
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="w-5 h-5" />
                  Processing Settings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <Label className="text-sm font-medium">Edge Smoothing</Label>
                  <div className="mt-2">
                    <Slider
                      value={edgeSmoothing}
                      onValueChange={setEdgeSmoothing}
                      max={100}
                      min={0}
                      step={5}
                      className="w-full"
                    />
                    <div className="flex justify-between text-xs text-gray-500 mt-1">
                      <span>Sharp</span>
                      <span>{edgeSmoothing[0]}%</span>
                      <span>Smooth</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <Label className="text-sm font-medium">
                    Preview Background
                  </Label>
                  <div className="flex items-center gap-2">
                    <EyeOff className="w-4 h-4 text-gray-400" />
                    <Switch
                      checked={showPreview}
                      onCheckedChange={setShowPreview}
                    />
                    <Eye className="w-4 h-4 text-gray-400" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Wand2 className="w-5 h-5" />
                  Shadow Effects
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label className="text-sm font-medium">Enable Shadow</Label>
                  <Switch
                    checked={shadowEnabled}
                    onCheckedChange={setShadowEnabled}
                  />
                </div>

                {shadowEnabled && (
                  <div className="space-y-4 pl-4 border-l-2 border-gray-200">
                    <div>
                      <Label className="text-sm font-medium">Shadow Type</Label>
                      <Select value={shadowType} onValueChange={setShadowType}>
                        <SelectTrigger className="mt-1">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="drop">Drop Shadow</SelectItem>
                          <SelectItem value="inner">Inner Shadow</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <Label className="text-xs font-medium">X Offset</Label>
                        <Slider
                          value={shadowOffsetX}
                          onValueChange={setShadowOffsetX}
                          max={50}
                          min={-50}
                          step={1}
                          className="mt-1"
                        />
                        <span className="text-xs text-gray-500">
                          {shadowOffsetX[0]}px
                        </span>
                      </div>
                      <div>
                        <Label className="text-xs font-medium">Y Offset</Label>
                        <Slider
                          value={shadowOffsetY}
                          onValueChange={setShadowOffsetY}
                          max={50}
                          min={-50}
                          step={1}
                          className="mt-1"
                        />
                        <span className="text-xs text-gray-500">
                          {shadowOffsetY[0]}px
                        </span>
                      </div>
                    </div>

                    <div>
                      <Label className="text-sm font-medium">Blur Amount</Label>
                      <Slider
                        value={shadowBlur}
                        onValueChange={setShadowBlur}
                        max={50}
                        min={0}
                        step={1}
                        className="mt-1"
                      />
                      <div className="flex justify-between text-xs text-gray-500 mt-1">
                        <span>Sharp</span>
                        <span>{shadowBlur[0]}px</span>
                        <span>Soft</span>
                      </div>
                    </div>

                    <div>
                      <Label className="text-sm font-medium">Opacity</Label>
                      <Slider
                        value={shadowOpacity}
                        onValueChange={setShadowOpacity}
                        max={100}
                        min={0}
                        step={5}
                        className="mt-1"
                      />
                      <span className="text-xs text-gray-500">
                        {shadowOpacity[0]}%
                      </span>
                    </div>

                    <div>
                      <Label className="text-sm font-medium">
                        Shadow Color
                      </Label>
                      <div className="flex items-center gap-2 mt-1">
                        <Input
                          type="color"
                          value={shadowColor}
                          onChange={(e) => setShadowColor(e.target.value)}
                          className="w-12 h-8 p-1 border rounded"
                        />
                        <Input
                          type="text"
                          value={shadowColor}
                          onChange={(e) => setShadowColor(e.target.value)}
                          className="flex-1 text-xs"
                          placeholder="#000000"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Palette className="w-5 h-5" />
                  Additional Effects
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label className="text-sm font-medium">Glow Effect</Label>
                  <Switch
                    checked={glowEnabled}
                    onCheckedChange={setGlowEnabled}
                  />
                </div>

                {glowEnabled && (
                  <div className="space-y-3 pl-4 border-l-2 border-blue-200">
                    <div>
                      <Label className="text-sm font-medium">
                        Glow Intensity
                      </Label>
                      <Slider
                        value={glowIntensity}
                        onValueChange={setGlowIntensity}
                        max={100}
                        min={0}
                        step={5}
                        className="mt-1"
                      />
                      <span className="text-xs text-gray-500">
                        {glowIntensity[0]}%
                      </span>
                    </div>

                    <div>
                      <Label className="text-sm font-medium">Glow Color</Label>
                      <div className="flex items-center gap-2 mt-1">
                        <Input
                          type="color"
                          value={glowColor}
                          onChange={(e) => setGlowColor(e.target.value)}
                          className="w-12 h-8 p-1 border rounded"
                        />
                        <Input
                          type="text"
                          value={glowColor}
                          onChange={(e) => setGlowColor(e.target.value)}
                          className="flex-1 text-xs"
                          placeholder="#ffffff"
                        />
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-between">
                  <Label className="text-sm font-medium">Outline</Label>
                  <Switch
                    checked={outlineEnabled}
                    onCheckedChange={setOutlineEnabled}
                  />
                </div>

                {outlineEnabled && (
                  <div className="space-y-3 pl-4 border-l-2 border-purple-200">
                    <div>
                      <Label className="text-sm font-medium">
                        Outline Width
                      </Label>
                      <Slider
                        value={outlineWidth}
                        onValueChange={setOutlineWidth}
                        max={10}
                        min={1}
                        step={1}
                        className="mt-1"
                      />
                      <span className="text-xs text-gray-500">
                        {outlineWidth[0]}px
                      </span>
                    </div>

                    <div>
                      <Label className="text-sm font-medium">
                        Outline Color
                      </Label>
                      <div className="flex items-center gap-2 mt-1">
                        <Input
                          type="color"
                          value={outlineColor}
                          onChange={(e) => setOutlineColor(e.target.value)}
                          className="w-12 h-8 p-1 border rounded"
                        />
                        <Input
                          type="text"
                          value={outlineColor}
                          onChange={(e) => setOutlineColor(e.target.value)}
                          className="flex-1 text-xs"
                          placeholder="#ffffff"
                        />
                      </div>
                    </div>
                  </div>
                )}

                <Button
                  onClick={handleRemoveBackground}
                  isDisabled={files.length === 0 || isProcessing}
                  className="w-full bg-green-600 hover:bg-green-700 shadow-lg shadow-green-600/25"
                >
                  {isProcessing ? 'Processing...' : 'Remove Background'}
                </Button>

                <div className="text-xs text-gray-500 space-y-1">
                  <p>• AI-powered background detection</p>
                  <p>• Advanced shadow & glow effects</p>
                  <p>• Customizable outline options</p>
                  <p>• Outputs transparent PNG</p>
                  <p>• Batch processing supported</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
