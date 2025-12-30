import { useState, useRef } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "sonner";
import { Upload, Download, RotateCw, RotateCcw } from "lucide-react";
import { Slider } from "@/components/ui/slider";

const ImageRotator = () => {
  const [image, setImage] = useState<string | null>(null);
  const [rotated, setRotated] = useState<string | null>(null);
  const [angle, setAngle] = useState([0]);
  const [fileName, setFileName] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setFileName(file.name.replace(/\.[^.]+$/, ""));
    const reader = new FileReader();
    reader.onload = () => {
      setImage(reader.result as string);
      setRotated(null);
      setAngle([0]);
    };
    reader.readAsDataURL(file);
  };

  const rotate = (degrees: number) => {
    if (!image) return;

    const img = new window.Image();
    img.onload = () => {
      const radians = (degrees * Math.PI) / 180;
      const sin = Math.abs(Math.sin(radians));
      const cos = Math.abs(Math.cos(radians));
      
      const newWidth = img.width * cos + img.height * sin;
      const newHeight = img.width * sin + img.height * cos;

      const canvas = document.createElement("canvas");
      canvas.width = newWidth;
      canvas.height = newHeight;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      ctx.translate(newWidth / 2, newHeight / 2);
      ctx.rotate(radians);
      ctx.drawImage(img, -img.width / 2, -img.height / 2);

      const rotatedDataUrl = canvas.toDataURL("image/png");
      setRotated(rotatedDataUrl);
    };
    img.src = image;
  };

  const handleRotate = () => {
    rotate(angle[0]);
    toast.success(`Image rotated ${angle[0]}°`);
  };

  const rotateQuick = (deg: number) => {
    setAngle([deg]);
    rotate(deg);
    toast.success(`Image rotated ${deg}°`);
  };

  const download = () => {
    if (!rotated) return;
    const link = document.createElement("a");
    link.download = `${fileName || "rotated"}_${angle[0]}deg.png`;
    link.href = rotated;
    link.click();
  };

  return (
    <>
      <Helmet>
        <title>Image Rotator - Rotate Images Online | ToolBox Pro</title>
        <meta name="description" content="Rotate images by any angle online. Quick rotate 90°, 180°, or set custom rotation degrees." />
      </Helmet>
      <ToolLayout
        title="Image Rotator"
        description="Rotate images by degrees"
        category="Image Tools"
        categoryPath="/category/image"
        keywords={["rotate", "image", "angle", "turn"]}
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
              <div className="flex gap-2 flex-wrap">
                <Button variant="outline" onClick={() => rotateQuick(90)}>
                  <RotateCw className="h-4 w-4 mr-2" />90°
                </Button>
                <Button variant="outline" onClick={() => rotateQuick(180)}>
                  <RotateCw className="h-4 w-4 mr-2" />180°
                </Button>
                <Button variant="outline" onClick={() => rotateQuick(270)}>
                  <RotateCw className="h-4 w-4 mr-2" />270°
                </Button>
                <Button variant="outline" onClick={() => rotateQuick(-90)}>
                  <RotateCcw className="h-4 w-4 mr-2" />-90°
                </Button>
              </div>

              <div>
                <Label className="mb-2 block">Custom Angle: {angle[0]}°</Label>
                <Slider value={angle} onValueChange={setAngle} min={-180} max={180} step={1} />
              </div>

              <Button onClick={handleRotate} className="w-full">
                <RotateCw className="h-4 w-4 mr-2" />Rotate Image
              </Button>

              <div className="grid sm:grid-cols-2 gap-4">
                <Card>
                  <CardContent className="p-4">
                    <Label className="mb-2 block">Original</Label>
                    <img src={image} alt="Original" className="max-h-48 mx-auto rounded" />
                  </CardContent>
                </Card>
                {rotated && (
                  <Card>
                    <CardContent className="p-4">
                      <Label className="mb-2 block">Rotated</Label>
                      <img src={rotated} alt="Rotated" className="max-h-48 mx-auto rounded" />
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

export default ImageRotator;
