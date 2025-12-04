import { ConverterTool } from "@/types/converter";

export const converterTools: ConverterTool[] = [
  // Document Tools
  {
    id: "pdf-to-images",
    name: "PDF naar Afbeeldingen",
    description: "Converteer PDF pagina's naar JPG of PNG afbeeldingen",
    category: "document",
    icon: "FileImage",
    inputFormats: ["pdf"],
    outputFormats: ["jpg", "png"],
    href: "/tools/pdf-to-images",
  },
  {
    id: "images-to-pdf",
    name: "Afbeeldingen naar PDF",
    description: "Combineer meerdere afbeeldingen tot één PDF",
    category: "document",
    icon: "FileText",
    inputFormats: ["jpg", "jpeg", "png"],
    outputFormats: ["pdf"],
    href: "/tools/images-to-pdf",
  },
  {
    id: "merge-pdf",
    name: "PDF Samenvoegen",
    description: "Voeg meerdere PDF bestanden samen tot één document",
    category: "document",
    icon: "FilePlus",
    inputFormats: ["pdf"],
    outputFormats: ["pdf"],
    href: "/tools/merge-pdf",
  },
  {
    id: "split-pdf",
    name: "PDF Splitsen",
    description: "Splits een PDF in meerdere documenten",
    category: "document",
    icon: "FileOutput",
    inputFormats: ["pdf"],
    outputFormats: ["pdf"],
    href: "/tools/split-pdf",
  },
  {
    id: "compress-pdf",
    name: "PDF Comprimeren",
    description: "Verklein je PDF bestand voor email of upload",
    category: "document",
    icon: "FileArchive",
    inputFormats: ["pdf"],
    outputFormats: ["pdf"],
    href: "/tools/compress-pdf",
  },

  // Image Tools
  {
    id: "heic-to-jpg",
    name: "HEIC naar JPG",
    description: "Converteer iPhone HEIC foto's naar JPG",
    category: "image",
    icon: "Image",
    inputFormats: ["heic", "heif"],
    outputFormats: ["jpg"],
    href: "/tools/heic-to-jpg",
  },
  {
    id: "webp-converter",
    name: "WebP Converter",
    description: "Converteer van en naar WebP formaat",
    category: "image",
    icon: "ImagePlus",
    inputFormats: ["webp", "jpg", "jpeg", "png"],
    outputFormats: ["webp", "jpg", "png"],
    href: "/tools/webp-converter",
  },
  {
    id: "compress-image",
    name: "Afbeelding Comprimeren",
    description: "Verklein afbeeldingen met behoud van kwaliteit",
    category: "image",
    icon: "Minimize2",
    inputFormats: ["jpg", "jpeg", "png", "webp"],
    outputFormats: ["jpg", "png", "webp"],
    href: "/tools/compress-image",
  },
  {
    id: "resize-image",
    name: "Afbeelding Formaat Wijzigen",
    description: "Pas de afmetingen van je afbeelding aan",
    category: "image",
    icon: "Maximize2",
    inputFormats: ["jpg", "jpeg", "png", "webp"],
    outputFormats: ["jpg", "png", "webp"],
    href: "/tools/resize-image",
  },
  {
    id: "svg-to-png",
    name: "SVG naar PNG",
    description: "Converteer vector SVG naar PNG raster",
    category: "image",
    icon: "Shapes",
    inputFormats: ["svg"],
    outputFormats: ["png"],
    href: "/tools/svg-to-png",
  },

  // Video Tools
  {
    id: "video-to-gif",
    name: "Video naar GIF",
    description: "Maak een GIF van je video",
    category: "video",
    icon: "Film",
    inputFormats: ["mp4", "webm", "mov"],
    outputFormats: ["gif"],
    href: "/tools/video-to-gif",
  },
  {
    id: "video-compress",
    name: "Video Comprimeren",
    description: "Verklein video's voor WhatsApp of email",
    category: "video",
    icon: "FileVideo",
    inputFormats: ["mp4", "webm", "mov", "avi"],
    outputFormats: ["mp4", "webm"],
    href: "/tools/video-compress",
  },
  {
    id: "video-crop",
    name: "Video Bijsnijden",
    description: "Crop video voor TikTok, Reels of YouTube",
    category: "video",
    icon: "Crop",
    inputFormats: ["mp4", "webm", "mov"],
    outputFormats: ["mp4"],
    href: "/tools/video-crop",
  },
  {
    id: "video-trim",
    name: "Video Trimmen",
    description: "Knip het begin of einde van je video",
    category: "video",
    icon: "Scissors",
    inputFormats: ["mp4", "webm", "mov"],
    outputFormats: ["mp4"],
    href: "/tools/video-trim",
  },
  {
    id: "extract-audio",
    name: "Audio uit Video",
    description: "Haal de audio uit een video bestand",
    category: "video",
    icon: "Music",
    inputFormats: ["mp4", "webm", "mov", "avi"],
    outputFormats: ["mp3", "wav"],
    href: "/tools/extract-audio",
  },

  // Audio Tools
  {
    id: "audio-convert",
    name: "Audio Converter",
    description: "Converteer tussen MP3, WAV, FLAC en meer",
    category: "audio",
    icon: "Headphones",
    inputFormats: ["mp3", "wav", "flac", "aac", "ogg"],
    outputFormats: ["mp3", "wav", "flac", "aac", "ogg"],
    href: "/tools/audio-convert",
  },
  {
    id: "audio-trim",
    name: "Audio Trimmen",
    description: "Knip audio fragmenten bij",
    category: "audio",
    icon: "ScissorsLineDashed",
    inputFormats: ["mp3", "wav", "flac"],
    outputFormats: ["mp3", "wav"],
    href: "/tools/audio-trim",
  },

  // Archive Tools
  {
    id: "create-zip",
    name: "ZIP Maken",
    description: "Comprimeer bestanden naar een ZIP archief",
    category: "archive",
    icon: "FolderArchive",
    inputFormats: ["*"],
    outputFormats: ["zip"],
    href: "/tools/create-zip",
  },
  {
    id: "extract-zip",
    name: "ZIP Uitpakken",
    description: "Pak ZIP bestanden uit in je browser",
    category: "archive",
    icon: "FolderOpen",
    inputFormats: ["zip"],
    outputFormats: ["*"],
    href: "/tools/extract-zip",
  },
];

export const categories = [
  { id: "document", name: "Documenten", icon: "FileText" },
  { id: "image", name: "Afbeeldingen", icon: "Image" },
  { id: "video", name: "Video", icon: "Video" },
  { id: "audio", name: "Audio", icon: "Music" },
  { id: "archive", name: "Archief", icon: "Archive" },
] as const;

export function getToolsByCategory(category: string): ConverterTool[] {
  return converterTools.filter((tool) => tool.category === category);
}

export function getToolById(id: string): ConverterTool | undefined {
  return converterTools.find((tool) => tool.id === id);
}
