"use client";

import { useState, useCallback } from "react";
import { PDFDocument } from "pdf-lib";
import { saveAs } from "file-saver";
import { DropZone } from "@/components/ui/DropZone";
import { Button } from "@/components/ui/Button";
import { FileImage, Download, ArrowLeft, AlertCircle } from "lucide-react";
import Link from "next/link";

export default function ImagesToPdfPage() {
  const [files, setFiles] = useState<File[]>([]);
  const [isConverting, setIsConverting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [filename, setFilename] = useState("afbeeldingen");

  const handleFilesSelected = useCallback((selectedFiles: File[]) => {
    setFiles(selectedFiles);
    setError(null);
  }, []);

  const convertToPdf = async () => {
    if (files.length === 0) return;

    setIsConverting(true);
    setProgress(0);
    setError(null);

    try {
      const pdfDoc = await PDFDocument.create();
      let successCount = 0;

      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        
        try {
          const arrayBuffer = await file.arrayBuffer();
          const uint8Array = new Uint8Array(arrayBuffer);

          let image;
          const extension = file.name.split(".").pop()?.toLowerCase();

          if (extension === "png") {
            image = await pdfDoc.embedPng(uint8Array);
          } else if (extension === "jpg" || extension === "jpeg") {
            image = await pdfDoc.embedJpg(uint8Array);
          } else {
            // Skip unsupported formats
            console.warn(`Skipping unsupported format: ${file.name}`);
            continue;
          }

          // Limit max dimensions to prevent memory issues
          const maxDimension = 4000;
          let width = image.width;
          let height = image.height;

          if (width > maxDimension || height > maxDimension) {
            const scale = maxDimension / Math.max(width, height);
            width = Math.round(width * scale);
            height = Math.round(height * scale);
          }

          const page = pdfDoc.addPage([width, height]);
          page.drawImage(image, {
            x: 0,
            y: 0,
            width: width,
            height: height,
          });

          successCount++;
        } catch (fileError) {
          console.error(`Error processing ${file.name}:`, fileError);
          // Continue with other files
        }

        setProgress(Math.round(((i + 1) / files.length) * 100));
      }

      if (successCount === 0) {
        throw new Error("Geen afbeeldingen konden worden verwerkt");
      }

      const pdfBytes = await pdfDoc.save();
      const blob = new Blob([pdfBytes as unknown as BlobPart], { type: "application/pdf" });
      saveAs(blob, `${filename || "afbeeldingen"}.pdf`);
    } catch (err) {
      console.error("Conversion error:", err);
      setError(
        err instanceof Error
          ? err.message
          : "Er ging iets mis bij het converteren. Probeer het opnieuw."
      );
    } finally {
      setIsConverting(false);
      setProgress(0);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      {/* Breadcrumb */}
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Terug naar overzicht
      </Link>

      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <div className="p-4 bg-red-100 dark:bg-red-900/50 rounded-xl">
          <FileImage className="w-8 h-8 text-red-600 dark:text-red-400" />
        </div>
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
            Afbeeldingen naar PDF
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Combineer meerdere afbeeldingen tot één PDF bestand
          </p>
        </div>
      </div>

      {/* Upload area */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
        <DropZone
          onFilesSelected={handleFilesSelected}
          accept={[".jpg", ".jpeg", ".png"]}
          multiple={true}
          maxSize={50 * 1024 * 1024}
          showPreviews={true}
          allowReorder={true}
        />

        {files.length > 0 && (
          <div className="mt-6 space-y-4">
            {/* Filename input */}
            <div>
              <label
                htmlFor="filename"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
              >
                Bestandsnaam
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  id="filename"
                  value={filename}
                  onChange={(e) => setFilename(e.target.value)}
                  placeholder="afbeeldingen"
                  className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                />
                <span className="text-gray-500 dark:text-gray-400">.pdf</span>
              </div>
            </div>

            {/* Error message */}
            {error && (
              <div className="flex items-center gap-2 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
                <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
                <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
              </div>
            )}

            {/* Progress bar */}
            {isConverting && (
              <div>
                <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400 mb-1">
                  <span>Converteren...</span>
                  <span>{progress}%</span>
                </div>
                <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-red-500 to-orange-500 transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            )}

            <Button
              onClick={convertToPdf}
              isLoading={isConverting}
              className="w-full bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600"
              size="lg"
            >
              <Download className="w-5 h-5 mr-2" />
              Converteer naar PDF
            </Button>
          </div>
        )}
      </div>

      {/* Instructions */}
      <div className="mt-8 p-6 bg-gray-50 dark:bg-gray-900/50 rounded-xl border border-gray-200 dark:border-gray-700">
        <h2 className="font-semibold text-gray-900 dark:text-white mb-4">
          Hoe werkt het?
        </h2>
        <ol className="list-decimal list-inside space-y-2 text-gray-600 dark:text-gray-400">
          <li>Sleep je afbeeldingen naar het vak of klik om te selecteren</li>
          <li>Sleep de thumbnails om de volgorde aan te passen</li>
          <li>Geef je PDF een naam (optioneel)</li>
          <li>Klik op &quot;Converteer naar PDF&quot;</li>
        </ol>

        <div className="mt-4 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
          <p className="text-sm text-green-800 dark:text-green-300">
            <strong>Privacy:</strong> Je afbeeldingen worden lokaal verwerkt en
            verlaten nooit je apparaat.
          </p>
        </div>

        <div className="mt-3 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
          <p className="text-sm text-blue-800 dark:text-blue-300">
            <strong>Ondersteunde formaten:</strong> JPG en PNG. WebP wordt nog niet
            ondersteund.
          </p>
        </div>
      </div>
    </div>
  );
}
