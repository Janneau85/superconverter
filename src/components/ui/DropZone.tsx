"use client";

import { useCallback, useState, useRef, useEffect } from "react";
import { Upload, X, File as FileIcon, GripVertical, Image as ImageIcon } from "lucide-react";
import { cn, formatFileSize } from "@/lib/utils";

interface DropZoneProps {
  onFilesSelected: (files: File[]) => void;
  accept?: string[];
  multiple?: boolean;
  maxSize?: number; // in bytes
  className?: string;
  showPreviews?: boolean;
  allowReorder?: boolean;
}

export function DropZone({
  onFilesSelected,
  accept,
  multiple = false,
  maxSize = 100 * 1024 * 1024, // 100MB default
  className,
  showPreviews = false,
  allowReorder = false,
}: DropZoneProps) {
  const [isDragOver, setIsDragOver] = useState(false);
  const [files, setFiles] = useState<File[]>([]);
  const [previews, setPreviews] = useState<Map<string, string>>(new Map());
  const [error, setError] = useState<string | null>(null);
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Generate previews for image files
  useEffect(() => {
    if (!showPreviews) return;

    const newPreviews = new Map<string, string>();
    const imageFiles = files.filter((f) => f.type.startsWith("image/"));

    imageFiles.forEach((file) => {
      const key = `${file.name}-${file.size}-${file.lastModified}`;
      if (!previews.has(key)) {
        const url = URL.createObjectURL(file);
        newPreviews.set(key, url);
      } else {
        newPreviews.set(key, previews.get(key)!);
      }
    });

    // Revoke old URLs that are no longer needed
    previews.forEach((url, key) => {
      if (!newPreviews.has(key)) {
        URL.revokeObjectURL(url);
      }
    });

    setPreviews(newPreviews);

    // Cleanup on unmount
    return () => {
      newPreviews.forEach((url) => URL.revokeObjectURL(url));
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [files, showPreviews]);

  const getFileKey = (file: File) => `${file.name}-${file.size}-${file.lastModified}`;

  const getMimeTypes = (extensions: string[]): string[] => {
    const mimeMap: Record<string, string> = {
      ".jpg": "image/jpeg",
      ".jpeg": "image/jpeg",
      ".png": "image/png",
      ".gif": "image/gif",
      ".webp": "image/webp",
      ".heic": "image/heic",
      ".heif": "image/heif",
      ".pdf": "application/pdf",
      ".svg": "image/svg+xml",
      ".mp4": "video/mp4",
      ".webm": "video/webm",
      ".mov": "video/quicktime",
      ".mp3": "audio/mpeg",
      ".wav": "audio/wav",
      ".zip": "application/zip",
    };
    return extensions.map((ext) => mimeMap[ext.toLowerCase()]).filter(Boolean);
  };

  const validateFiles = useCallback(
    (fileList: FileList | File[]): File[] => {
      const validFiles: File[] = [];
      const filesArray = Array.from(fileList);
      const acceptedMimes = accept ? getMimeTypes(accept) : [];

      for (const file of filesArray) {
        // Size check
        if (file.size > maxSize) {
          setError(`${file.name} is te groot (max ${formatFileSize(maxSize)})`);
          continue;
        }

        // Extension and MIME type check
        if (accept && accept.length > 0) {
          const ext = file.name.split(".").pop()?.toLowerCase();
          const extValid = ext && accept.includes(`.${ext}`);
          const mimeValid = acceptedMimes.length === 0 || acceptedMimes.includes(file.type);
          
          // For HEIC files, browsers often don't recognize the MIME type correctly
          const isHeicFile = ext === "heic" || ext === "heif";
          
          if (!extValid && !mimeValid && !isHeicFile) {
            setError(`${file.name} is geen geldig bestandstype`);
            continue;
          }
        }

        validFiles.push(file);
      }

      return validFiles;
    },
    [accept, maxSize]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragOver(false);
      setError(null);

      const validFiles = validateFiles(e.dataTransfer.files);
      if (validFiles.length > 0) {
        const newFiles = multiple ? [...files, ...validFiles] : validFiles;
        setFiles(newFiles);
        onFilesSelected(newFiles);
      }
    },
    [files, multiple, onFilesSelected, validateFiles]
  );

  const handleFileInput = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setError(null);
      if (e.target.files && e.target.files.length > 0) {
        const validFiles = validateFiles(e.target.files);
        if (validFiles.length > 0) {
          const newFiles = multiple ? [...files, ...validFiles] : validFiles;
          setFiles(newFiles);
          onFilesSelected(newFiles);
        }
      }
      // Reset input value to allow selecting the same file again
      if (inputRef.current) {
        inputRef.current.value = "";
      }
    },
    [files, multiple, onFilesSelected, validateFiles]
  );

  const removeFile = useCallback(
    (index: number) => {
      const newFiles = files.filter((_, i) => i !== index);
      setFiles(newFiles);
      onFilesSelected(newFiles);
    },
    [files, onFilesSelected]
  );

  const clearFiles = useCallback(() => {
    setFiles([]);
    onFilesSelected([]);
    setError(null);
  }, [onFilesSelected]);

  // Drag to reorder handlers
  const handleDragStart = (e: React.DragEvent, index: number) => {
    if (!allowReorder) return;
    setDraggedIndex(index);
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", index.toString());
  };

  const handleDragOver = (e: React.DragEvent) => {
    if (!allowReorder || draggedIndex === null) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
  };

  const handleDropReorder = (e: React.DragEvent, dropIndex: number) => {
    if (!allowReorder || draggedIndex === null) return;
    e.preventDefault();

    if (draggedIndex === dropIndex) {
      setDraggedIndex(null);
      return;
    }

    const newFiles = [...files];
    const [draggedFile] = newFiles.splice(draggedIndex, 1);
    newFiles.splice(dropIndex, 0, draggedFile);

    setFiles(newFiles);
    onFilesSelected(newFiles);
    setDraggedIndex(null);
  };

  const handleDragEnd = () => {
    setDraggedIndex(null);
  };

  const isImageFile = (file: File) => 
    file.type.startsWith("image/") || 
    file.name.toLowerCase().endsWith(".heic") || 
    file.name.toLowerCase().endsWith(".heif");

  return (
    <div className={cn("w-full", className)}>
      <div
        onDragOver={(e) => {
          e.preventDefault();
          if (draggedIndex === null) {
            setIsDragOver(true);
          }
        }}
        onDragLeave={() => setIsDragOver(false)}
        onDrop={handleDrop}
        className={cn(
          "relative border-2 border-dashed rounded-xl p-8 text-center transition-all duration-200 cursor-pointer",
          isDragOver
            ? "border-blue-500 bg-blue-50 dark:bg-blue-950"
            : "border-gray-300 dark:border-gray-700 hover:border-gray-400 dark:hover:border-gray-600",
          files.length > 0 && "border-green-500 bg-green-50 dark:bg-green-950"
        )}
      >
        <input
          ref={inputRef}
          type="file"
          onChange={handleFileInput}
          accept={accept?.join(",")}
          multiple={multiple}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />

        <div className="flex flex-col items-center gap-3">
          <div
            className={cn(
              "p-4 rounded-full",
              isDragOver
                ? "bg-blue-100 dark:bg-blue-900"
                : "bg-gray-100 dark:bg-gray-800"
            )}
          >
            <Upload
              className={cn(
                "w-8 h-8",
                isDragOver
                  ? "text-blue-500"
                  : "text-gray-500 dark:text-gray-400"
              )}
            />
          </div>

          <div>
            <p className="text-lg font-medium text-gray-700 dark:text-gray-200">
              Sleep bestanden hierheen
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              of klik om te selecteren
            </p>
          </div>

          {accept && (
            <p className="text-xs text-gray-400">
              Toegestaan: {accept.join(", ")}
            </p>
          )}
        </div>
      </div>

      {error && (
        <p className="mt-2 text-sm text-red-500 dark:text-red-400">{error}</p>
      )}

      {files.length > 0 && (
        <div className="mt-4 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
              {files.length} bestand{files.length !== 1 && "en"} geselecteerd
            </span>
            <button
              onClick={clearFiles}
              className="text-sm text-red-500 hover:text-red-600 transition-colors"
            >
              Alles verwijderen
            </button>
          </div>

          {/* Grid view for images with previews */}
          {showPreviews ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 max-h-96 overflow-y-auto p-1">
              {files.map((file, index) => {
                const key = getFileKey(file);
                const preview = previews.get(key);
                
                return (
                  <div
                    key={key}
                    draggable={allowReorder}
                    onDragStart={(e) => handleDragStart(e, index)}
                    onDragOver={handleDragOver}
                    onDrop={(e) => handleDropReorder(e, index)}
                    onDragEnd={handleDragEnd}
                    className={cn(
                      "relative group rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 transition-all",
                      allowReorder && "cursor-grab active:cursor-grabbing",
                      draggedIndex === index && "opacity-50 scale-95"
                    )}
                  >
                    {/* Preview image or icon */}
                    <div className="aspect-square">
                      {preview ? (
                        <img
                          src={preview}
                          alt={file.name}
                          className="w-full h-full object-cover"
                          draggable={false}
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-gray-100 dark:bg-gray-900">
                          {isImageFile(file) ? (
                            <ImageIcon className="w-8 h-8 text-gray-400" />
                          ) : (
                            <FileIcon className="w-8 h-8 text-gray-400" />
                          )}
                        </div>
                      )}
                    </div>

                    {/* File info overlay */}
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-2">
                      <p className="text-xs text-white truncate">{file.name}</p>
                      <p className="text-xs text-gray-300">{formatFileSize(file.size)}</p>
                    </div>

                    {/* Index badge */}
                    {allowReorder && (
                      <div className="absolute top-2 left-2 w-6 h-6 rounded-full bg-black/60 flex items-center justify-center">
                        <span className="text-xs text-white font-medium">{index + 1}</span>
                      </div>
                    )}

                    {/* Drag handle */}
                    {allowReorder && (
                      <div className="absolute top-2 right-8 opacity-0 group-hover:opacity-100 transition-opacity">
                        <GripVertical className="w-4 h-4 text-white drop-shadow-lg" />
                      </div>
                    )}

                    {/* Remove button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        removeFile(index);
                      }}
                      className="absolute top-2 right-2 p-1 bg-black/60 hover:bg-red-500 rounded-full transition-colors"
                    >
                      <X className="w-3 h-3 text-white" />
                    </button>
                  </div>
                );
              })}
            </div>
          ) : (
            /* List view for non-image files */
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {files.map((file, index) => (
                <div
                  key={`${file.name}-${index}`}
                  draggable={allowReorder}
                  onDragStart={(e) => handleDragStart(e, index)}
                  onDragOver={handleDragOver}
                  onDrop={(e) => handleDropReorder(e, index)}
                  onDragEnd={handleDragEnd}
                  className={cn(
                    "flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg",
                    allowReorder && "cursor-grab active:cursor-grabbing",
                    draggedIndex === index && "opacity-50"
                  )}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {allowReorder && (
                      <GripVertical className="w-4 h-4 text-gray-400 flex-shrink-0" />
                    )}
                    <FileIcon className="w-5 h-5 text-gray-400 flex-shrink-0" />
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-gray-700 dark:text-gray-200 truncate">
                        {file.name}
                      </p>
                      <p className="text-xs text-gray-500">
                        {formatFileSize(file.size)}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => removeFile(index)}
                    className="p-1 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-full transition-colors"
                  >
                    <X className="w-4 h-4 text-gray-500" />
                  </button>
                </div>
              ))}
            </div>
          )}

          {allowReorder && files.length > 1 && (
            <p className="text-xs text-gray-500 dark:text-gray-400 text-center mt-2">
              💡 Sleep om de volgorde te wijzigen
            </p>
          )}
        </div>
      )}
    </div>
  );
}
