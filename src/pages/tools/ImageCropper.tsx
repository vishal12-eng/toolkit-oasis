import { useState, useRef } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "sonner";
import { Upload, Download, Crop, RotateCcw } from "lucide-react";

const ImageCropper = () => {
  const [image, setImage] = useState<string | null>(null);
  const [cropped, setCropped] = useState<string | null>(null);
  const [originalSize, setOriginalSize] = useState({ width: 0, height: 0 });
  const [cropX, setCropX] = useState(0);
  const [cropY, setCropY] = useState(0);
  const [cropWidth, setCropWidth] = useState(100);
  const [cropHeight, setCropHeight] = useState(100);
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
        setCropWidth(Math.min(100, img.width));
        setCropHeight(Math.min(100, img.height));
        setCropX(0);
        setCropY(0);
      };
      img.src = reader.result as string;
      setImage(reader.result as string);
      setCropped(null);
    };
    reader.readAsDataURL(file);
  };

  const crop = () => {
    if (!image) return;

    const img = new window.Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = cropWidth;
      canvas.height = cropHeight;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      ctx.drawImage(img, cropX, cropY, cropWidth, cropHeight, 0, 0, cropWidth, cropHeight);
      const croppedDataUrl = canvas.toDataURL("image/png");
      setCropped(croppedDataUrl);
      toast.success("Image cropped successfully!");
    };
    img.src = image;
  };

  const resetCrop = () => {
    setCropX(0);
    setCropY(0);
    setCropWidth(originalSize.width);
    setCropHeight(originalSize.height);
  };

  const download = () => {
    if (!cropped) return;
    const link = document.createElement("a");
    link.download = `${fileName || "cropped"}_${cropWidth}x${cropHeight}.png`;
    link.href = cropped;
    link.click();
  };

  return (
    <>
      <Helmet>
        <title>Image Cropper - Crop Images Online | ToolBox Pro</title>
        <meta name="description" content="Crop images to specific areas online. Set custom coordinates and dimensions for precise cropping." />
      </Helmet>
      <ToolLayout
        title="Image Cropper"
        description="Crop images to specific areas"
        category="Image Tools"
        categoryPath="/category/image"
        keywords={["crop", "image", "cut", "trim"]}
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

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div>
                  <Label className="mb-2 block">X Position</Label>
                  <Input type="number" value={cropX} onChange={(e) => setCropX(Number(e.target.value))} min={0} max={originalSize.width} />
                </div>
                <div>
                  <Label className="mb-2 block">Y Position</Label>
                  <Input type="number" value={cropY} onChange={(e) => setCropY(Number(e.target.value))} min={0} max={originalSize.height} />
                </div>
                <div>
                  <Label className="mb-2 block">Width</Label>
                  <Input type="number" value={cropWidth} onChange={(e) => setCropWidth(Number(e.target.value))} min={1} />
                </div>
                <div>
                  <Label className="mb-2 block">Height</Label>
                  <Input type="number" value={cropHeight} onChange={(e) => setCropHeight(Number(e.target.value))} min={1} />
                </div>
              </div>

              <div className="flex gap-2">
                <Button onClick={crop} className="flex-1">
                  <Crop className="h-4 w-4 mr-2" />Crop Image
                </Button>
                <Button onClick={resetCrop} variant="outline">
                  <RotateCcw className="h-4 w-4 mr-2" />Reset
                </Button>
              </div>

              <Card>
                <CardContent className="p-4">
                  <Label className="mb-2 block">Preview</Label>
                  <img src={image} alt="Original" className="max-h-48 mx-auto rounded" />
                </CardContent>
              </Card>
            </>
          )}

          {cropped && (
            <Card>
              <CardContent className="p-4">
                <Label className="mb-2 block">Cropped Image ({cropWidth} × {cropHeight} px)</Label>
                <img src={cropped} alt="Cropped" className="max-h-48 mx-auto rounded" />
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

export default ImageCropper;
