import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "sonner";
import { Copy, Download, RefreshCw, Image as ImageIcon } from "lucide-react";

const LoremPicsumImage = () => {
  const [width, setWidth] = useState("800");
  const [height, setHeight] = useState("600");
  const [grayscale, setGrayscale] = useState(false);
  const [blur, setBlur] = useState("0");
  const [seed, setSeed] = useState("");
  const [imageId, setImageId] = useState<string>("");

  const generateUrl = () => {
    let url = "https://picsum.photos";
    
    if (seed) {
      url += `/seed/${seed}`;
    } else if (imageId) {
      url += `/id/${imageId}`;
    }
    
    url += `/${width}/${height}`;
    
    const params = [];
    if (grayscale) params.push("grayscale");
    if (parseInt(blur) > 0) params.push(`blur=${blur}`);
    
    if (params.length > 0) {
      url += `?${params.join("&")}`;
    }
    
    return url;
  };

  const [previewUrl, setPreviewUrl] = useState(generateUrl() + `&random=${Date.now()}`);

  const refreshImage = () => {
    setPreviewUrl(generateUrl() + `&random=${Date.now()}`);
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success("URL copied to clipboard!");
  };

  const handleDownload = async () => {
    try {
      const response = await fetch(previewUrl);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `picsum-${width}x${height}.jpg`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
      toast.success("Image downloaded!");
    } catch {
      toast.error("Failed to download image");
    }
  };

  const handleGenerateNew = () => {
    setSeed("");
    setImageId("");
    refreshImage();
  };

  const faqs = [
    { question: "What is Lorem Picsum?", answer: "Lorem Picsum is a free service that provides random placeholder images for developers and designers, similar to 'Lorem Ipsum' for text." },
    { question: "Can I use these images in production?", answer: "Lorem Picsum images are meant for mockups and development. For production, use properly licensed stock photos or original content." },
    { question: "How do I get the same image every time?", answer: "Use the 'seed' parameter with any word or number. The same seed always returns the same image." },
    { question: "What's the maximum image size?", answer: "Lorem Picsum supports images up to 5000x5000 pixels, though larger sizes may be slower to load." },
  ];

  const howItWorks = [
    { step: 1, title: "Set Dimensions", description: "Enter your desired width and height in pixels." },
    { step: 2, title: "Apply Effects", description: "Optionally add grayscale or blur effects." },
    { step: 3, title: "Get Image", description: "Copy the URL or download the image directly." },
  ];

  return (
    <>
      <Helmet>
        <title>Lorem Picsum Image Generator - Placeholder Images | Toolnix</title>
        <meta name="description" content="Generate random placeholder images from Lorem Picsum. Customizable dimensions, grayscale, and blur effects for mockups." />
      </Helmet>
      <ToolLayout
        title="Lorem Picsum Image Generator"
        description="Generate random placeholder images for mockups and development"
        category="Image Tools"
        categoryPath="/category/image"
        keywords={["placeholder image", "lorem picsum", "random image", "mockup", "dummy image"]}
        faqs={faqs}
        howItWorks={howItWorks}
      >
        <div className="space-y-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="space-y-2">
              <Label htmlFor="width">Width (px)</Label>
              <Input
                id="width"
                type="number"
                value={width}
                onChange={(e) => setWidth(e.target.value)}
                min="10"
                max="5000"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="height">Height (px)</Label>
              <Input
                id="height"
                type="number"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                min="10"
                max="5000"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="seed">Seed (optional)</Label>
              <Input
                id="seed"
                type="text"
                value={seed}
                onChange={(e) => setSeed(e.target.value)}
                placeholder="e.g., picsum"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="blur">Blur (0-10)</Label>
              <Input
                id="blur"
                type="number"
                value={blur}
                onChange={(e) => setBlur(e.target.value)}
                min="0"
                max="10"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Switch id="grayscale" checked={grayscale} onCheckedChange={setGrayscale} />
              <Label htmlFor="grayscale">Grayscale</Label>
            </div>
            <Button onClick={refreshImage} variant="outline" className="gap-2">
              <RefreshCw className="w-4 h-4" />
              Apply
            </Button>
            <Button onClick={handleGenerateNew} variant="outline" className="gap-2">
              <ImageIcon className="w-4 h-4" />
              Random Image
            </Button>
          </div>

          <Card className="bg-secondary/50 overflow-hidden">
            <CardContent className="p-0">
              <div className="relative bg-muted flex items-center justify-center min-h-[300px]">
                <img
                  src={previewUrl}
                  alt="Generated placeholder"
                  className="max-w-full max-h-[400px] object-contain"
                  onError={() => toast.error("Failed to load image")}
                />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-secondary/30">
            <CardContent className="pt-4">
              <div className="flex items-center justify-between gap-4">
                <code className="text-sm bg-muted px-3 py-2 rounded flex-1 overflow-x-auto">
                  {generateUrl()}
                </code>
                <div className="flex gap-2">
                  <Button variant="outline" size="icon" onClick={() => handleCopy(generateUrl())}>
                    <Copy className="w-4 h-4" />
                  </Button>
                  <Button variant="outline" size="icon" onClick={handleDownload}>
                    <Download className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid sm:grid-cols-2 gap-4">
            <Card className="bg-secondary/30">
              <CardContent className="pt-4">
                <h3 className="font-semibold mb-2">HTML</h3>
                <code className="text-xs bg-muted px-2 py-1 rounded block overflow-x-auto">
                  {`<img src="${generateUrl()}" alt="Placeholder" />`}
                </code>
              </CardContent>
            </Card>
            <Card className="bg-secondary/30">
              <CardContent className="pt-4">
                <h3 className="font-semibold mb-2">Markdown</h3>
                <code className="text-xs bg-muted px-2 py-1 rounded block overflow-x-auto">
                  {`![Placeholder](${generateUrl()})`}
                </code>
              </CardContent>
            </Card>
          </div>

          <div className="text-sm text-muted-foreground text-center">
            Images provided by <a href="https://picsum.photos" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Lorem Picsum</a>
          </div>
        </div>
      </ToolLayout>
    </>
  );
};

export default LoremPicsumImage;
