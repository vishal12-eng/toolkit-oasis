import { useState, useRef } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "sonner";
import { Upload, Download, Minimize2 } from "lucide-react";
import { Slider } from "@/components/ui/slider";

const ImageCompressor = () => {
  const [image, setImage] = useState<string | null>(null);
  const [compressed, setCompressed] = useState<string | null>(null);
  const [quality, setQuality] = useState([80]);
  const [originalSize, setOriginalSize] = useState(0);
  const [compressedSize, setCompressedSize] = useState(0);
  const [fileName, setFileName] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setFileName(file.name.replace(/\.[^.]+$/, ""));
    setOriginalSize(file.size);
    const reader = new FileReader();
    reader.onload = () => {
      setImage(reader.result as string);
      setCompressed(null);
    };
    reader.readAsDataURL(file);
  };

  const compress = () => {
    if (!image) return;

    const img = new window.Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      ctx.drawImage(img, 0, 0);
      const compressedDataUrl = canvas.toDataURL("image/jpeg", quality[0] / 100);
      setCompressed(compressedDataUrl);
      
      // Calculate compressed size
      const base64Length = compressedDataUrl.split(",")[1].length;
      const newSize = (base64Length * 3) / 4;
      setCompressedSize(newSize);
      
      toast.success("Image compressed successfully!");
    };
    img.src = image;
  };

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(2)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  const download = () => {
    if (!compressed) return;
    const link = document.createElement("a");
    link.download = `${fileName || "compressed"}_q${quality[0]}.jpg`;
    link.href = compressed;
    link.click();
  };

  const savings = originalSize && compressedSize ? 
    Math.round((1 - compressedSize / originalSize) * 100) : 0;

  return (
    <>
      <Helmet>
        <title>Image Compressor - Compress Images Online | ToolBox Pro</title>
        <meta name="description" content="Compress images for web use. Reduce file size while maintaining quality with adjustable compression." />
      </Helmet>
      <ToolLayout
        title="Image Compressor"
        description="Compress images for web use"
        category="Image Tools"
        categoryPath="/category/image"
        keywords={["compress", "image", "optimize", "size"]}
      >
        <div className="space-y-6">
          <div>
            <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
            <Button onClick={() => fileInputRef.current?.click()} variant="outline" className="w-full h-32 border-dashed">
              <div className="flex flex-col items-center gap-2">
                <Upload className="h-8 w-8" />
                <span>Click to upload image</span>
              </div>
            </Button>
          </div>

          {image && (
            <>
              <div className="text-sm text-muted-foreground">
                Original size: {formatSize(originalSize)}
              </div>

              <div>
                <Label className="mb-2 block">Quality: {quality[0]}%</Label>
                <Slider value={quality} onValueChange={setQuality} min={10} max={100} step={5} />
              </div>

              <Button onClick={compress} className="w-full">
                <Minimize2 className="h-4 w-4 mr-2" />Compress Image
              </Button>
            </>
          )}

          {compressed && (
            <Card className="border-green-500">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <Label className="block">Compressed Image</Label>
                    <span className="text-sm text-muted-foreground">
                      {formatSize(compressedSize)} ({savings}% smaller)
                    </span>
                  </div>
                  <Button onClick={download}>
                    <Download className="h-4 w-4 mr-2" />Download
                  </Button>
                </div>
                <img src={compressed} alt="Compressed" className="max-h-64 mx-auto rounded" />
              </CardContent>
            </Card>
          )}
        </div>
      </ToolLayout>
    </>
  );
};

export default ImageCompressor;
