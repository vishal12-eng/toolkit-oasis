import { useState, useRef } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "sonner";
import { Upload, Download, Image } from "lucide-react";

const JpgToPng = () => {
  const [image, setImage] = useState<string | null>(null);
  const [converted, setConverted] = useState<string | null>(null);
  const [fileName, setFileName] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image file");
      return;
    }

    setFileName(file.name.replace(/\.[^.]+$/, ""));
    const reader = new FileReader();
    reader.onload = () => {
      setImage(reader.result as string);
      setConverted(null);
    };
    reader.readAsDataURL(file);
  };

  const convert = () => {
    if (!image) return;

    const img = new window.Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      ctx.drawImage(img, 0, 0);
      const pngDataUrl = canvas.toDataURL("image/png");
      setConverted(pngDataUrl);
      toast.success("Image converted successfully!");
    };
    img.src = image;
  };

  const download = () => {
    if (!converted) return;
    const link = document.createElement("a");
    link.download = `${fileName || "converted"}.png`;
    link.href = converted;
    link.click();
  };

  return (
    <>
      <Helmet>
        <title>JPG to PNG Converter - Convert JPEG to PNG Online | ToolBox Pro</title>
        <meta name="description" content="Convert JPG/JPEG images to PNG format online for free. Preserve quality and add transparency support." />
      </Helmet>
      <ToolLayout
        title="JPG to PNG Converter"
        description="Convert JPG images to PNG format"
        category="Image Tools"
        categoryPath="/category/image"
        keywords={["jpg", "png", "convert", "image"]}
      >
        <div className="space-y-6">
          <div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
            <Button onClick={() => fileInputRef.current?.click()} variant="outline" className="w-full h-32 border-dashed">
              <div className="flex flex-col items-center gap-2">
                <Upload className="h-8 w-8" />
                <span>Click to upload JPG image</span>
              </div>
            </Button>
          </div>

          {image && (
            <Button onClick={convert} className="w-full">
              <Image className="h-4 w-4 mr-2" />Convert to PNG
            </Button>
          )}

          {image && (
            <div className="grid sm:grid-cols-2 gap-4">
              <Card>
                <CardContent className="p-4">
                  <Label className="mb-2 block">Original JPG</Label>
                  <img src={image} alt="Original" className="max-h-64 mx-auto rounded" />
                </CardContent>
              </Card>
              {converted && (
                <Card>
                  <CardContent className="p-4">
                    <Label className="mb-2 block">Converted PNG</Label>
                    <img src={converted} alt="Converted" className="max-h-64 mx-auto rounded" />
                    <Button onClick={download} className="w-full mt-4">
                      <Download className="h-4 w-4 mr-2" />Download PNG
                    </Button>
                  </CardContent>
                </Card>
              )}
            </div>
          )}
        </div>
      </ToolLayout>
    </>
  );
};

export default JpgToPng;
