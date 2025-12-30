import { useState, useRef } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "sonner";
import { Upload, Download, FlipHorizontal, FlipVertical } from "lucide-react";

const ImageFlipper = () => {
  const [image, setImage] = useState<string | null>(null);
  const [flipped, setFlipped] = useState<string | null>(null);
  const [fileName, setFileName] = useState("");
  const [flipType, setFlipType] = useState<"horizontal" | "vertical" | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setFileName(file.name.replace(/\.[^.]+$/, ""));
    const reader = new FileReader();
    reader.onload = () => {
      setImage(reader.result as string);
      setFlipped(null);
      setFlipType(null);
    };
    reader.readAsDataURL(file);
  };

  const flip = (direction: "horizontal" | "vertical") => {
    if (!image) return;

    const img = new window.Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      if (direction === "horizontal") {
        ctx.translate(img.width, 0);
        ctx.scale(-1, 1);
      } else {
        ctx.translate(0, img.height);
        ctx.scale(1, -1);
      }
      ctx.drawImage(img, 0, 0);

      const flippedDataUrl = canvas.toDataURL("image/png");
      setFlipped(flippedDataUrl);
      setFlipType(direction);
      toast.success(`Image flipped ${direction}ly!`);
    };
    img.src = image;
  };

  const download = () => {
    if (!flipped) return;
    const link = document.createElement("a");
    link.download = `${fileName || "flipped"}_${flipType}.png`;
    link.href = flipped;
    link.click();
  };

  return (
    <>
      <Helmet>
        <title>Image Flipper - Flip Images Online | ToolBox Pro</title>
        <meta name="description" content="Flip images horizontally or vertically online. Mirror your images instantly." />
      </Helmet>
      <ToolLayout
        title="Image Flipper"
        description="Flip images horizontally or vertically"
        category="Image Tools"
        categoryPath="/category/image"
        keywords={["flip", "image", "mirror", "rotate"]}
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
              <div className="grid sm:grid-cols-2 gap-4">
                <Button onClick={() => flip("horizontal")} className="h-20">
                  <FlipHorizontal className="h-6 w-6 mr-2" />
                  Flip Horizontal
                </Button>
                <Button onClick={() => flip("vertical")} className="h-20">
                  <FlipVertical className="h-6 w-6 mr-2" />
                  Flip Vertical
                </Button>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <Card>
                  <CardContent className="p-4">
                    <Label className="mb-2 block">Original</Label>
                    <img src={image} alt="Original" className="max-h-48 mx-auto rounded" />
                  </CardContent>
                </Card>
                {flipped && (
                  <Card>
                    <CardContent className="p-4">
                      <Label className="mb-2 block">Flipped ({flipType})</Label>
                      <img src={flipped} alt="Flipped" className="max-h-48 mx-auto rounded" />
                      <Button onClick={download} className="w-full mt-4">
                        <Download className="h-4 w-4 mr-2" />Download
                      </Button>
                    </CardContent>
                  </Card>
                )}
              </div>
            </>
          )}
        </div>
      </ToolLayout>
    </>
  );
};

export default ImageFlipper;
