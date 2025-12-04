declare module "heic2any" {
  interface HeicConvertOptions {
    blob: Blob;
    toType?: "image/jpeg" | "image/png" | "image/gif";
    quality?: number;
    gifInterval?: number;
  }

  function heic2any(options: HeicConvertOptions): Promise<Blob | Blob[]>;

  export default heic2any;
}


