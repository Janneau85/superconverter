export type ConverterCategory =
  | "document"
  | "image"
  | "video"
  | "audio"
  | "archive";

export interface ConverterTool {
  id: string;
  name: string;
  description: string;
  category: ConverterCategory;
  icon: string;
  inputFormats: string[];
  outputFormats: string[];
  href: string;
}

export interface ConversionResult {
  success: boolean;
  file?: Blob;
  filename?: string;
  error?: string;
}

export interface FileWithPreview extends File {
  preview?: string;
}
