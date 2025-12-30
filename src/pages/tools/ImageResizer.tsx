import { useState, useRef } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "sonner";
import { Upload, Download, Maximize, Lock, Unlock } from "lucide-react";
import { Switch } from "@/components/ui/switch";

const ImageResizer = () => {
  const [image, setImage] = useState<string | null>(null);
  const [resized, setResized] = useState<string | null>(null);
  const [originalSize, setOriginalSize] = useState({ width: 0, height: 0 });
  const [newWidth, setNewWidth] = useState(0);
  const [newHeight, setNewHeight] = useState(0);
  const [maintainRatio, setMaintainRatio] = useState(true);
  const [fileName, setFileName] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setFileName(file.name.replace(/\.[^.]+$/, ""));
    const reader = new FileReader();
    reader.onload = () => {
      const img = new window.Image();
      img.onload = () => {
        setOriginalSize({ width: img.width, height: img.height });
        setNewWidth(img.width);
        setNewHeight(img.height);
      };
      img.src = reader.result as string;
      setImage(reader.result as string);
      setResized(null);
    };
    reader.readAsDataURL(file);
  };

  const handleWidthChange = (w: number) => {
    setNewWidth(w);
    if (maintainRatio && originalSize.width) {
      const ratio = originalSize.height / originalSize.width;
      setNewHeight(Math.round(w * ratio));
    }
  };

  const handleHeightChange = (h: number) => {
    setNewHeight(h);
    if (maintainRatio && originalSize.height) {
      const ratio = originalSize.width / originalSize.height;
      setNewWidth(Math.round(h * ratio));
    }
  };

  const resize = () => {
    if (!image || !newWidth || !newHeight) return;

    const img = new window.Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = newWidth;
      canvas.height = newHeight;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      ctx.drawImage(img, 0, 0, newWidth, newHeight);
      const resizedDataUrl = canvas.toDataURL("image/png");
      setResized(resizedDataUrl);
      toast.success("Image resized successfully!");
    };
    img.src = image;
  };

  const download = () => {
    if (!resized) return;
    const link = document.createElement("a");
    link.download = `${fileName || "resized"}_${newWidth}x${newHeight}.png`;
    link.href = resized;
    link.click();
  };

  return (
    <>
      <Helmet>
        <title>Image Resizer - Resize Images Online | ToolBox Pro</title>
        <meta name="description" content="Resize images to any dimension online. Maintain aspect ratio or set custom width and height." />
      </Helmet>
      <ToolLayout
        title="Image Resizer"
        description="Resize images to specific dimensions"
        category="Image Tools"
        categoryPath="/category/image"
        keywords={["resize", "image", "dimensions", "scale"]}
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
                Original: {originalSize.width} × {originalSize.height} px
              </div>

              <div className="flex items-center gap-2">
                <Switch checked={maintainRatio} onCheckedChange={setMaintainRatio} />
                <Label className="flex items-center gap-2">
                  {maintainRatio ? <Lock className="h-4 w-4" /> : <Unlock className="h-4 w-4" />}
                  Maintain aspect ratio
                </Label>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <Label className="mb-2 block">Width (px)</Label>
                  <Input type="number" value={newWidth} onChange={(e) => handleWidthChange(Number(e.target.value))} />
                </div>
                <div>
                  <Label className="mb-2 block">Height (px)</Label>
                  <Input type="number" value={newHeight} onChange={(e) => handleHeightChange(Number(e.target.value))} />
                </div>
              </div>

              <Button onClick={resize} className="w-full">
                <Maximize className="h-4 w-4 mr-2" />Resize Image
              </Button>
            </>
          )}

          {resized && (
            <Card>
              <CardContent className="p-4">
                <Label className="mb-2 block">Resized Image ({newWidth} × {newHeight} px)</Label>
                <img src={resized} alt="Resized" className="max-h-64 mx-auto rounded" />
                <Button onClick={download} className="w-full mt-4">
                  <Download className="h-4 w-4 mr-2" />Download
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </ToolLayout>
    </>
  );
};

export default ImageResizer;
