import heic2any from "heic2any";
import { ConversionResult } from "@/types/converter";
import { removeFileExtension } from "@/lib/utils";

export interface HeicConversionOptions {
  quality?: number; // 0-1, default 0.92
}

export interface HeicConversionResultWithMeta extends ConversionResult {
  originalSize?: number;
  convertedSize?: number;
  compressionRatio?: number;
}

export async function convertHeicToJpg(
  file: File,
  options: HeicConversionOptions = {}
): Promise<HeicConversionResultWithMeta> {
  const { quality = 0.92 } = options;

  try {
    // heic2any returns Blob or Blob[]
    const result = await heic2any({
      blob: file,
      toType: "image/jpeg",
      quality,
    });

    // Handle both single and multiple results
    const convertedBlob = Array.isArray(result) ? result[0] : result;
    const originalName = removeFileExtension(file.name);

    const originalSize = file.size;
    const convertedSize = convertedBlob.size;
    const compressionRatio = originalSize > 0 
      ? Math.round((1 - convertedSize / originalSize) * 100) 
      : 0;

    return {
      success: true,
      file: convertedBlob,
      filename: `${originalName}.jpg`,
      originalSize,
      convertedSize,
      compressionRatio,
    };
  } catch (error) {
    console.error("HEIC conversion error:", error);
    
    // Provide more specific error messages
    let errorMessage = "Er ging iets mis bij het converteren";
    
    if (error instanceof Error) {
      if (error.message.includes("not a HEIC")) {
        errorMessage = "Dit bestand is geen geldig HEIC/HEIF bestand";
      } else if (error.message.includes("could not be decoded")) {
        errorMessage = "Dit bestand kon niet worden gelezen";
      } else {
        errorMessage = error.message;
      }
    }

    return {
      success: false,
      error: errorMessage,
      originalSize: file.size,
    };
  }
}

export interface BatchConversionProgress {
  completed: number;
  total: number;
  currentFile: string;
}

export async function convertMultipleHeicToJpg(
  files: File[],
  options: HeicConversionOptions = {},
  onProgress?: (progress: BatchConversionProgress) => void,
  concurrency: number = 2 // Process 2 files at a time
): Promise<HeicConversionResultWithMeta[]> {
  const results: HeicConversionResultWithMeta[] = new Array(files.length);
  let completed = 0;

  // Process files in batches for better performance
  const processBatch = async (startIndex: number): Promise<void> => {
    const batch: Promise<void>[] = [];

    for (let i = startIndex; i < Math.min(startIndex + concurrency, files.length); i++) {
      const index = i;
      batch.push(
        (async () => {
          onProgress?.({
            completed,
            total: files.length,
            currentFile: files[index].name,
          });

          const result = await convertHeicToJpg(files[index], options);
          results[index] = result;
          completed++;

          onProgress?.({
            completed,
            total: files.length,
            currentFile: files[index].name,
          });
        })()
      );
    }

    await Promise.all(batch);
  };

  // Process all batches
  for (let i = 0; i < files.length; i += concurrency) {
    await processBatch(i);
  }

  return results;
}
