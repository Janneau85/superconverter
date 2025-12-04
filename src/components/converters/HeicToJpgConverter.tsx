"use client";

import { useState, useCallback } from "react";
import { DropZone } from "@/components/ui/DropZone";
import { Button } from "@/components/ui/Button";
import {
  convertMultipleHeicToJpg,
  HeicConversionOptions,
  HeicConversionResultWithMeta,
  BatchConversionProgress,
} from "@/lib/converters/heic-to-jpg";
import { formatFileSize } from "@/lib/utils";
import {
  Download,
  Trash2,
  CheckCircle,
  XCircle,
  Settings2,
  Archive,
  Sparkles,
} from "lucide-react";
import JSZip from "jszip";
import { saveAs } from "file-saver";

interface ConvertedFile {
  original: File;
  result: HeicConversionResultWithMeta;
  preview?: string;
}

export function HeicToJpgConverter() {
  const [files, setFiles] = useState<File[]>([]);
  const [convertedFiles, setConvertedFiles] = useState<ConvertedFile[]>([]);
  const [isConverting, setIsConverting] = useState(false);
  const [progress, setProgress] = useState<BatchConversionProgress>({
    completed: 0,
    total: 0,
    currentFile: "",
  });
  const [quality, setQuality] = useState(92);
  const [showSettings, setShowSettings] = useState(false);

  const handleFilesSelected = useCallback((selectedFiles: File[]) => {
    setFiles(selectedFiles);
    setConvertedFiles([]);
    setProgress({ completed: 0, total: 0, currentFile: "" });
  }, []);

  const handleConvert = async () => {
    if (files.length === 0) return;

    setIsConverting(true);
    setProgress({ completed: 0, total: files.length, currentFile: files[0]?.name || "" });

    const options: HeicConversionOptions = {
      quality: quality / 100,
    };

    const results = await convertMultipleHeicToJpg(
      files,
      options,
      (prog) => setProgress(prog),
      2 // Process 2 files concurrently
    );

    // Create previews for successful conversions
    const converted: ConvertedFile[] = results.map((result, index) => {
      let preview: string | undefined;
      if (result.success && result.file) {
        preview = URL.createObjectURL(result.file);
      }
      return {
        original: files[index],
        result,
        preview,
      };
    });

    setConvertedFiles(converted);
    setIsConverting(false);
  };

  const handleDownload = (converted: ConvertedFile) => {
    if (converted.result.success && converted.result.file) {
      saveAs(converted.result.file, converted.result.filename);
    }
  };

  const handleDownloadAll = async () => {
    const successfulFiles = convertedFiles.filter(
      (f) => f.result.success && f.result.file
    );

    if (successfulFiles.length === 0) return;

    if (successfulFiles.length === 1) {
      handleDownload(successfulFiles[0]);
      return;
    }

    // Create ZIP for multiple files
    const zip = new JSZip();

    successfulFiles.forEach((converted) => {
      if (converted.result.file && converted.result.filename) {
        zip.file(converted.result.filename, converted.result.file);
      }
    });

    const zipBlob = await zip.generateAsync({ type: "blob" });
    saveAs(zipBlob, "heic-naar-jpg.zip");
  };

  const handleReset = () => {
    // Revoke object URLs to prevent memory leaks
    convertedFiles.forEach((f) => {
      if (f.preview) {
        URL.revokeObjectURL(f.preview);
      }
    });

    setFiles([]);
    setConvertedFiles([]);
    setProgress({ completed: 0, total: 0, currentFile: "" });
  };

  const successCount = convertedFiles.filter((f) => f.result.success).length;
  const failCount = convertedFiles.filter((f) => !f.result.success).length;
  
  // Calculate total size savings
  const totalOriginalSize = convertedFiles.reduce(
    (acc, f) => acc + (f.result.originalSize || 0),
    0
  );
  const totalConvertedSize = convertedFiles
    .filter((f) => f.result.success)
    .reduce((acc, f) => acc + (f.result.convertedSize || 0), 0);

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Settings Panel */}
      <div className="mb-6">
        <button
          onClick={() => setShowSettings(!showSettings)}
          className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
        >
          <Settings2 className="w-4 h-4" />
          <span>Instellingen</span>
        </button>

        {showSettings && (
          <div className="mt-4 p-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl border border-gray-200 dark:border-gray-700">
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                JPG Kwaliteit: {quality}%
              </label>
              <input
                type="range"
                min="10"
                max="100"
                value={quality}
                onChange={(e) => setQuality(Number(e.target.value))}
                className="w-full max-w-xs h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer accent-purple-600"
              />
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Hogere kwaliteit = groter bestand. 92% is een goede balans.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Upload Area */}
      {convertedFiles.length === 0 && (
        <DropZone
          onFilesSelected={handleFilesSelected}
          accept={[".heic", ".heif"]}
          multiple={true}
          maxSize={200 * 1024 * 1024} // 200MB
          showPreviews={false}
        />
      )}

      {/* Progress Bar */}
      {isConverting && (
        <div className="mt-6 p-6 bg-gray-50 dark:bg-gray-800/50 rounded-xl border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-2">
            <div>
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Bezig met converteren...
              </span>
              {progress.currentFile && (
                <p className="text-xs text-gray-500 truncate max-w-xs">
                  {progress.currentFile}
                </p>
              )}
            </div>
            <span className="text-sm text-gray-500">
              {progress.completed} / {progress.total}
            </span>
          </div>
          <div className="w-full h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-purple-500 to-blue-500 transition-all duration-300 ease-out"
              style={{
                width: `${progress.total > 0 ? (progress.completed / progress.total) * 100 : 0}%`,
              }}
            />
          </div>
        </div>
      )}

      {/* Convert Button */}
      {files.length > 0 && convertedFiles.length === 0 && !isConverting && (
        <div className="mt-6 flex justify-center">
          <Button
            onClick={handleConvert}
            size="lg"
            className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
          >
            <Sparkles className="w-5 h-5 mr-2" />
            Converteer {files.length} bestand{files.length !== 1 && "en"}
          </Button>
        </div>
      )}

      {/* Results */}
      {convertedFiles.length > 0 && (
        <div className="mt-6 space-y-6">
          {/* Summary */}
          <div className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl border border-gray-200 dark:border-gray-700">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-4">
                {successCount > 0 && (
                  <div className="flex items-center gap-2 text-green-600 dark:text-green-400">
                    <CheckCircle className="w-5 h-5" />
                    <span className="font-medium">
                      {successCount} geslaagd
                    </span>
                  </div>
                )}
                {failCount > 0 && (
                  <div className="flex items-center gap-2 text-red-600 dark:text-red-400">
                    <XCircle className="w-5 h-5" />
                    <span className="font-medium">{failCount} mislukt</span>
                  </div>
                )}
                {totalOriginalSize > 0 && totalConvertedSize > 0 && (
                  <div className="text-sm text-gray-500 dark:text-gray-400">
                    {formatFileSize(totalOriginalSize)} → {formatFileSize(totalConvertedSize)}
                  </div>
                )}
              </div>

              <div className="flex items-center gap-3">
                {successCount > 1 && (
                  <Button onClick={handleDownloadAll} variant="primary">
                    <Archive className="w-4 h-4 mr-2" />
                    Download ZIP
                  </Button>
                )}
                <Button onClick={handleReset} variant="outline">
                  <Trash2 className="w-4 h-4 mr-2" />
                  Opnieuw
                </Button>
              </div>
            </div>
          </div>

          {/* File Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {convertedFiles.map((converted, index) => (
              <div
                key={index}
                className={`relative overflow-hidden rounded-xl border transition-all ${
                  converted.result.success
                    ? "border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:shadow-lg"
                    : "border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-900/20"
                }`}
              >
                {/* Preview Image */}
                {converted.preview && (
                  <div className="aspect-square bg-gray-100 dark:bg-gray-900 overflow-hidden">
                    <img
                      src={converted.preview}
                      alt={converted.original.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                {/* Error State */}
                {!converted.result.success && (
                  <div className="aspect-square bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
                    <div className="text-center p-4">
                      <XCircle className="w-12 h-12 text-red-400 mx-auto mb-2" />
                      <p className="text-sm text-red-600 dark:text-red-400">
                        {converted.result.error}
                      </p>
                    </div>
                  </div>
                )}

                {/* File Info */}
                <div className="p-3">
                  <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                    {converted.result.filename || converted.original.name}
                  </p>
                  <div className="flex items-center justify-between mt-1">
                    <div className="text-xs text-gray-500">
                      {formatFileSize(converted.result.originalSize || converted.original.size)}
                      {converted.result.success && converted.result.convertedSize && (
                        <>
                          {" → "}
                          <span className="text-green-600 dark:text-green-400">
                            {formatFileSize(converted.result.convertedSize)}
                          </span>
                        </>
                      )}
                    </div>
                    {converted.result.success && (
                      <button
                        onClick={() => handleDownload(converted)}
                        className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                        title="Download"
                      >
                        <Download className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Success Badge */}
                {converted.result.success && (
                  <div className="absolute top-2 right-2">
                    <div className="p-1.5 bg-green-500 rounded-full shadow-lg">
                      <CheckCircle className="w-4 h-4 text-white" />
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

