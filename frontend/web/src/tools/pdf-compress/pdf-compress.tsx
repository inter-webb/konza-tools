'use client';

import { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import {
  ArrowLeft,
  Upload,
  Download,
  FileText,
  FileArchiveIcon as Compress,
  Settings,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';

export function PDFCompress() {
  const [files, setFiles] = useState<File[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [compressionLevel, setCompressionLevel] = useState([75]);
  const [processedFiles, setProcessedFiles] = useState<
    {
      name: string;
      originalSize: number;
      compressedSize: number;
      url: string;
    }[]
  >([]);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    setFiles(acceptedFiles.filter((file) => file.type === 'application/pdf'));
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
    },
    multiple: true,
  });

  const handleCompress = async () => {
    if (files.length === 0) return;

    setIsProcessing(true);
    setProgress(0);

    // Simulate compression process
    for (let i = 0; i < files.length; i++) {
      const file = files[i];

      // Simulate processing time
      for (let j = 0; j <= 100; j += 10) {
        setProgress((i * 100 + j) / files.length);
        await new Promise((resolve) => setTimeout(resolve, 100));
      }

      // Simulate compression result
      const originalSize = file.size;
      const compressedSize = Math.floor(
        originalSize * (1 - compressionLevel[0] / 100),
      );
      const blob = new Blob([file], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);

      setProcessedFiles((prev) => [
        ...prev,
        {
          name: file.name,
          originalSize,
          compressedSize,
          url,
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
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-8 py-4">
        <div className="flex items-center gap-4">
          <Button href="/" variant="ghost" size="sm" className="gap-2">
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Button>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
              <Compress className="w-5 h-5 text-orange-600" />
            </div>
            <div>
              <h1 className="text-xl font-semibold text-gray-900">
                PDF Compress
              </h1>
              <p className="text-sm text-gray-500">
                Reduce PDF file size while maintaining quality
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="p-8 max-w-4xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Upload Section */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Upload className="w-5 h-5" />
                  Upload PDF Files
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div
                  {...getRootProps()}
                  className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
                    isDragActive
                      ? 'border-orange-400 bg-orange-50'
                      : 'border-gray-300 hover:border-orange-400'
                  }`}
                >
                  <input {...getInputProps()} />
                  <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  {isDragActive ? (
                    <p className="text-orange-600">
                      Drop the PDF files here...
                    </p>
                  ) : (
                    <div>
                      <p className="text-gray-600 mb-2">
                        Drag & drop PDF files here, or click to select
                      </p>
                      <p className="text-sm text-gray-500">
                        Supports multiple PDF files
                      </p>
                    </div>
                  )}
                </div>

                {files.length > 0 && (
                  <div className="mt-6 space-y-3">
                    <h3 className="font-medium text-gray-900">
                      Selected Files ({files.length})
                    </h3>
                    {files.map((file, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                      >
                        <div className="flex items-center gap-3">
                          <FileText className="w-5 h-5 text-orange-600" />
                          <div>
                            <p className="font-medium text-gray-900">
                              {file.name}
                            </p>
                            <p className="text-sm text-gray-500">
                              {formatFileSize(file.size)}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Processing */}
            {isProcessing && (
              <Card className="mt-6">
                <CardHeader>
                  <CardTitle>Processing Files...</CardTitle>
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
            {processedFiles.length > 0 && (
              <Card className="mt-6">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Download className="w-5 h-5" />
                    Compressed Files
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {processedFiles.map((file, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-4 bg-green-50 rounded-lg border border-green-200"
                      >
                        <div className="flex items-center gap-3">
                          <FileText className="w-5 h-5 text-green-600" />
                          <div>
                            <p className="font-medium text-gray-900">
                              {file.name}
                            </p>
                            <p className="text-sm text-gray-600">
                              {formatFileSize(file.originalSize)} →{' '}
                              {formatFileSize(file.compressedSize)}
                              <span className="text-green-600 ml-2">
                                (
                                {Math.round(
                                  (1 -
                                    file.compressedSize / file.originalSize) *
                                    100,
                                )}
                                % smaller)
                              </span>
                            </p>
                          </div>
                        </div>
                        <Button
                          size="sm"
                          className="bg-green-600 hover:bg-green-700"
                        >
                          <Download className="w-4 h-4 mr-2" />
                          Download
                        </Button>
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
                  <Label className="text-sm font-medium">
                    Compression Level
                  </Label>
                  <div className="mt-2">
                    <Slider
                      value={compressionLevel}
                      onValueChange={setCompressionLevel}
                      max={90}
                      min={10}
                      step={5}
                      className="w-full"
                    />
                    <div className="flex justify-between text-xs text-gray-500 mt-1">
                      <span>Low</span>
                      <span>{compressionLevel[0]}%</span>
                      <span>High</span>
                    </div>
                  </div>
                  <p className="text-xs text-gray-600 mt-2">
                    Higher compression reduces file size but may affect quality
                  </p>
                </div>

                <Button
                  onClick={handleCompress}
                  isDisabled={files.length === 0 || isProcessing}
                  className="w-full bg-orange-600 hover:bg-orange-700"
                >
                  {isProcessing ? 'Compressing...' : 'Compress PDFs'}
                </Button>

                <div className="text-xs text-gray-500 space-y-1">
                  <p>• Files are processed locally</p>
                  <p>• No data is sent to servers</p>
                  <p>• Supports files up to 100MB</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
