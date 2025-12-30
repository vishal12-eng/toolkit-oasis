import { useState, useRef } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "sonner";
import { Upload, Download, Image } from "lucide-react";
import { Slider } from "@/components/ui/slider";

const PngToJpg = () => {
  const [image, setImage] = useState<string | null>(null);
  const [converted, setConverted] = useState<string | null>(null);
  const [quality, setQuality] = useState([90]);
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

      // Fill with white background for transparency
      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0);

      const jpgDataUrl = canvas.toDataURL("image/jpeg", quality[0] / 100);
      setConverted(jpgDataUrl);
      toast.success("Image converted successfully!");
    };
    img.src = image;
  };

  const download = () => {
    if (!converted) return;
    const link = document.createElement("a");
    link.download = `${fileName || "converted"}.jpg`;
    link.href = converted;
    link.click();
  };

  return (
    <>
      <Helmet>
        <title>PNG to JPG Converter - Convert PNG to JPEG Online | ToolBox Pro</title>
        <meta name="description" content="Convert PNG images to JPG format online for free. Adjust quality and download instantly." />
      </Helmet>
      <ToolLayout
        title="PNG to JPG Converter"
        description="Convert PNG images to JPG format"
        category="Image Tools"
        categoryPath="/category/image"
        keywords={["png", "jpg", "convert", "image"]}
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
                <span>Click to upload PNG image</span>
              </div>
            </Button>
          </div>

          {image && (
            <>
              <div>
                <Label className="mb-2 block">Quality: {quality[0]}%</Label>
                <Slider value={quality} onValueChange={setQuality} min={10} max={100} step={5} />
              </div>

              <Button onClick={convert} className="w-full">
                <Image className="h-4 w-4 mr-2" />Convert to JPG
              </Button>
            </>
          )}

          {image && (
            <div className="grid sm:grid-cols-2 gap-4">
              <Card>
                <CardContent className="p-4">
                  <Label className="mb-2 block">Original PNG</Label>
                  <img src={image} alt="Original" className="max-h-64 mx-auto rounded" />
                </CardContent>
              </Card>
              {converted && (
                <Card>
                  <CardContent className="p-4">
                    <Label className="mb-2 block">Converted JPG</Label>
                    <img src={converted} alt="Converted" className="max-h-64 mx-auto rounded" />
                    <Button onClick={download} className="w-full mt-4">
                      <Download className="h-4 w-4 mr-2" />Download JPG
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

export default PngToJpg;
