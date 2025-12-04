import Link from "next/link";
import { LucideIcon } from "lucide-react";
import * as Icons from "lucide-react";
import { ConverterTool } from "@/types/converter";
import { cn } from "@/lib/utils";

interface ToolCardProps {
  tool: ConverterTool;
  className?: string;
}

const iconMap: Record<string, LucideIcon> = {
  FileImage: Icons.FileImage,
  FileText: Icons.FileText,
  FilePlus: Icons.FilePlus,
  FileOutput: Icons.FileOutput,
  FileArchive: Icons.FileArchive,
  Image: Icons.Image,
  ImagePlus: Icons.ImagePlus,
  Minimize2: Icons.Minimize2,
  Maximize2: Icons.Maximize2,
  Shapes: Icons.Shapes,
  Film: Icons.Film,
  FileVideo: Icons.FileVideo,
  Crop: Icons.Crop,
  Scissors: Icons.Scissors,
  Music: Icons.Music,
  Headphones: Icons.Headphones,
  ScissorsLineDashed: Icons.ScissorsLineDashed,
  FolderArchive: Icons.FolderArchive,
  FolderOpen: Icons.FolderOpen,
  File: Icons.File,
};

export function ToolCard({ tool, className }: ToolCardProps) {
  const IconComponent = iconMap[tool.icon] || Icons.File;

  const categoryColors = {
    document: "bg-red-100 text-red-600 dark:bg-red-900 dark:text-red-300",
    image: "bg-purple-100 text-purple-600 dark:bg-purple-900 dark:text-purple-300",
    video: "bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-300",
    audio: "bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-300",
    archive: "bg-yellow-100 text-yellow-600 dark:bg-yellow-900 dark:text-yellow-300",
  };

  return (
    <Link
      href={tool.href}
      className={cn(
        "group block p-6 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700",
        "hover:shadow-lg hover:border-blue-300 dark:hover:border-blue-600 transition-all duration-200",
        "focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2",
        className
      )}
    >
      <div className="flex items-start gap-4">
        <div className={cn("p-3 rounded-lg", categoryColors[tool.category])}>
          <IconComponent className="w-6 h-6" />
        </div>

        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
            {tool.name}
          </h3>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            {tool.description}
          </p>
          <div className="mt-3 flex flex-wrap gap-1">
            {tool.inputFormats.slice(0, 4).map((format) => (
              <span
                key={format}
                className="px-2 py-0.5 text-xs font-medium bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded"
              >
                .{format}
              </span>
            ))}
            {tool.inputFormats.length > 4 && (
              <span className="px-2 py-0.5 text-xs text-gray-400">
                +{tool.inputFormats.length - 4}
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
