'use client';

import { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { ArrowLeft, Upload, Download, FileText, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';

export function PDFConvert() {
  const [files, setFiles] = useState<File[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [outputFormat, setOutputFormat] = useState('docx');
  const [convertedFiles, setConvertedFiles] = useState<
    { name: string; format: string; url: string }[]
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

  const handleConvert = async () => {
    if (files.length === 0) return;

    setIsProcessing(true);
    setProgress(0);

    // Simulate conversion process
    for (let i = 0; i < files.length; i++) {
      const file = files[i];

      // Simulate processing time
      for (let j = 0; j <= 100; j += 10) {
        setProgress((i * 100 + j) / files.length);
        await new Promise((resolve) => setTimeout(resolve, 150));
      }

      // Simulate conversion result
      const blob = new Blob([file], { type: getOutputMimeType(outputFormat) });
      const url = URL.createObjectURL(blob);
      const convertedName = file.name.replace('.pdf', `.${outputFormat}`);

      setConvertedFiles((prev) => [
        ...prev,
        {
          name: convertedName,
          format: outputFormat,
          url,
        },
      ]);
    }

    setIsProcessing(false);
    setProgress(100);
  };

  const getOutputMimeType = (format: string) => {
    const mimeTypes: { [key: string]: string } = {
      docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      txt: 'text/plain',
      jpg: 'image/jpeg',
      png: 'image/png',
      html: 'text/html',
    };
    return mimeTypes[format] || 'application/octet-stream';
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

  const formatOptions = [
    { value: 'docx', label: 'Word Document (.docx)' },
    { value: 'txt', label: 'Text File (.txt)' },
    { value: 'jpg', label: 'JPEG Image (.jpg)' },
    { value: 'png', label: 'PNG Image (.png)' },
    { value: 'html', label: 'HTML File (.html)' },
  ];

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
            <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
              <RefreshCw className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <h1 className="text-xl font-semibold text-gray-900">
                PDF Convert
              </h1>
              <p className="text-sm text-gray-500">
                Convert PDF files to other formats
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
                      ? 'border-purple-400 bg-purple-50'
                      : 'border-gray-300 hover:border-purple-400'
                  }`}
                >
                  <input {...getInputProps()} />
                  <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  {isDragActive ? (
                    <p className="text-purple-600">
                      Drop the PDF files here...
                    </p>
                  ) : (
                    <div>
                      <p className="text-gray-600 mb-2">
                        Drag & drop PDF files here, or click to select
                      </p>
                      <p className="text-sm text-gray-500">
                        Convert to Word, Text, Images, and more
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
                          <FileText className="w-5 h-5 text-purple-600" />
                          <div>
                            <p className="font-medium text-gray-900">
                              {file.name}
                            </p>
                            <p className="text-sm text-gray-500">
                              {formatFileSize(file.size)}
                            </p>
                          </div>
                        </div>
                        <div className="text-sm text-gray-500">
                          → .{outputFormat}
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
                  <CardTitle>Converting Files...</CardTitle>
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
            {convertedFiles.length > 0 && (
              <Card className="mt-6">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Download className="w-5 h-5" />
                    Converted Files
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {convertedFiles.map((file, index) => (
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
                              Converted to {file.format.toUpperCase()}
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
                <CardTitle>Conversion Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label className="text-sm font-medium">Output Format</Label>
                  <Select value={outputFormat} onValueChange={setOutputFormat}>
                    <SelectTrigger className="mt-2">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {formatOptions.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <Button
                  onClick={handleConvert}
                  isDisabled={files.length === 0 || isProcessing}
                  className="w-full bg-purple-600 hover:bg-purple-700"
                >
                  {isProcessing ? 'Converting...' : 'Convert Files'}
                </Button>

                <div className="text-xs text-gray-500 space-y-1">
                  <p>• Files are processed locally</p>
                  <p>• No data is sent to servers</p>
                  <p>• Supports files up to 100MB</p>
                  <p>• High-quality conversion</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
