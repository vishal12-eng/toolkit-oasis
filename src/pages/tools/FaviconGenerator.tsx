import { useState, useRef } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "sonner";
import { Upload, Download, Image } from "lucide-react";

const FaviconGenerator = () => {
  const [image, setImage] = useState<string | null>(null);
  const [favicons, setFavicons] = useState<{ size: number; data: string }[]>([]);
  const [fileName, setFileName] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const sizes = [16, 32, 48, 64, 128, 180, 192, 512];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setFileName(file.name.replace(/\.[^.]+$/, ""));
    const reader = new FileReader();
    reader.onload = () => {
      setImage(reader.result as string);
      setFavicons([]);
    };
    reader.readAsDataURL(file);
  };

  const generate = () => {
    if (!image) return;

    const img = new window.Image();
    img.onload = () => {
      const generated: { size: number; data: string }[] = [];

      sizes.forEach((size) => {
        const canvas = document.createElement("canvas");
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        ctx.drawImage(img, 0, 0, size, size);
        generated.push({
          size,
          data: canvas.toDataURL("image/png")
        });
      });

      setFavicons(generated);
      toast.success("Favicons generated!");
    };
    img.src = image;
  };

  const download = (size: number, data: string) => {
    const link = document.createElement("a");
    link.download = `favicon-${size}x${size}.png`;
    link.href = data;
    link.click();
  };

  const downloadAll = () => {
    favicons.forEach((f) => download(f.size, f.data));
    toast.success("All favicons downloaded!");
  };

  return (
    <>
      <Helmet>
        <title>Favicon Generator - Create Favicons from Image | ToolBox Pro</title>
        <meta name="description" content="Generate favicons in all sizes from any image. Create 16x16, 32x32, 180x180, 512x512 and more." />
      </Helmet>
      <ToolLayout
        title="Favicon Generator"
        description="Generate favicons in all sizes from any image"
        category="Image Tools"
        categoryPath="/category/image"
        keywords={["favicon", "icon", "website", "generate"]}
      >
        <div className="space-y-6">
          <div>
            <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
            <Button onClick={() => fileInputRef.current?.click()} variant="outline" className="w-full h-32 border-dashed">
              <div className="flex flex-col items-center gap-2">
                <Upload className="h-8 w-8" />
                <span>Click to upload image (square works best)</span>
              </div>
            </Button>
          </div>

          {image && (
            <>
              <Card>
                <CardContent className="p-4">
                  <Label className="mb-2 block">Source Image</Label>
                  <img src={image} alt="Source" className="max-h-32 mx-auto rounded" />
                </CardContent>
              </Card>

              <Button onClick={generate} className="w-full">
                <Image className="h-4 w-4 mr-2" />Generate Favicons
              </Button>
            </>
          )}

          {favicons.length > 0 && (
            <>
              <div className="flex justify-end">
                <Button onClick={downloadAll}>
                  <Download className="h-4 w-4 mr-2" />Download All
                </Button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {favicons.map((f) => (
                  <Card key={f.size} className="cursor-pointer hover:border-primary" onClick={() => download(f.size, f.data)}>
                    <CardContent className="p-4 text-center">
                      <img src={f.data} alt={`${f.size}x${f.size}`} className="mx-auto mb-2 border rounded" style={{ width: Math.min(f.size, 64), height: Math.min(f.size, 64) }} />
                      <span className="text-sm font-medium">{f.size}x{f.size}</span>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </>
          )}
        </div>
      </ToolLayout>
    </>
  );
};

export default FaviconGenerator;
