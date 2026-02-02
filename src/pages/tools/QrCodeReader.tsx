import { useState, useRef } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Upload, Copy, ExternalLink, Image, ScanLine } from "lucide-react";
import { toast } from "sonner";

const QrCodeReader = () => {
  const [result, setResult] = useState("");
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Show preview
    const reader = new FileReader();
    reader.onload = (e) => {
      setImagePreview(e.target?.result as string);
    };
    reader.readAsDataURL(file);

    // Process QR code
    await processQRCode(file);
  };

  const processQRCode = async (file: File) => {
    setIsLoading(true);
    setResult("");

    try {
      // Create an image element
      const img = document.createElement("img");
      const imageUrl = URL.createObjectURL(file);
      
      img.onload = async () => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        canvas.width = img.width;
        canvas.height = img.height;
        ctx.drawImage(img, 0, 0);

        // Get image data
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        
        // Simple QR detection using browser's BarcodeDetector if available
        if ("BarcodeDetector" in window) {
          try {
            // @ts-ignore - BarcodeDetector is experimental
            const detector = new BarcodeDetector({ formats: ["qr_code"] });
            const barcodes = await detector.detect(img);
            if (barcodes.length > 0) {
              setResult(barcodes[0].rawValue);
              toast.success("QR code decoded successfully!");
            } else {
              toast.error("No QR code found in image");
            }
          } catch (err) {
            toast.error("Failed to decode QR code");
          }
        } else {
          // Fallback message for browsers without BarcodeDetector
          toast.info("QR scanning not supported in this browser. Try Chrome or Edge.");
          setResult("Browser doesn't support QR code detection. Please use Chrome, Edge, or another Chromium-based browser.");
        }
        
        URL.revokeObjectURL(imageUrl);
        setIsLoading(false);
      };

      img.onerror = () => {
        toast.error("Failed to load image");
        setIsLoading(false);
        URL.revokeObjectURL(imageUrl);
      };

      img.src = imageUrl;
    } catch (error) {
      toast.error("Error processing image");
      setIsLoading(false);
    }
  };

  const copyResult = () => {
    navigator.clipboard.writeText(result);
    toast.success("Result copied to clipboard!");
  };

  const openLink = () => {
    if (result.startsWith("http://") || result.startsWith("https://")) {
      window.open(result, "_blank");
    }
  };

  const isUrl = result.startsWith("http://") || result.startsWith("https://");

  const faqItems = [
    {
      question: "How does QR code reading work?",
      answer: "Upload an image containing a QR code, and our tool uses browser APIs to detect and decode the QR pattern, extracting the embedded text, URL, or data."
    },
    {
      question: "What image formats are supported?",
      answer: "The tool supports common image formats including PNG, JPG, GIF, and WebP. For best results, use clear, high-contrast images with the QR code centered."
    },
    {
      question: "Is my uploaded image stored?",
      answer: "No, all processing happens locally in your browser. Your images are never uploaded to any server, ensuring complete privacy."
    }
  ];

  const howItWorks = [
    { step: 1, title: "Upload", description: "Click 'Upload Image' or drag and drop a QR code image" },
    { step: 2, title: "Scan", description: "The tool automatically scans for QR codes in the image" },
    { step: 3, title: "View", description: "View the decoded content (text, URL, or data)" },
    { step: 4, title: "Copy or open", description: "Copy the result or open links directly" }
  ];

  return (
    <ToolLayout
      title="QR Code Reader"
      description="Upload and decode QR code images to extract text, URLs, and data"
      category="generators"
      categoryPath="/category/generators"
      keywords={["qr code reader", "qr scanner", "decode qr", "qr code decoder", "scan qr code"]}
      faqs={faqItems}
      howItWorks={howItWorks}
    >
      <div className="space-y-6">
        <canvas ref={canvasRef} className="hidden" />
        
        <div
          onClick={() => fileInputRef.current?.click()}
          className="border-2 border-dashed border-border/50 rounded-lg p-8 text-center cursor-pointer hover:border-primary/50 transition-colors"
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />
          {imagePreview ? (
            <div className="space-y-4">
              <img
                src={imagePreview}
                alt="QR Code"
                className="max-h-64 mx-auto rounded-lg"
              />
              <p className="text-sm text-muted-foreground">Click to upload a different image</p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="w-16 h-16 mx-auto rounded-full bg-muted/50 flex items-center justify-center">
                <Upload className="h-8 w-8 text-muted-foreground" />
              </div>
              <div>
                <p className="font-medium">Upload QR Code Image</p>
                <p className="text-sm text-muted-foreground">
                  Click to browse or drag and drop
                </p>
              </div>
            </div>
          )}
        </div>

        {isLoading && (
          <div className="text-center py-4">
            <ScanLine className="h-8 w-8 mx-auto animate-pulse text-primary" />
            <p className="text-sm text-muted-foreground mt-2">Scanning QR code...</p>
          </div>
        )}

        {result && !isLoading && (
          <div className="space-y-4">
            <Label>Decoded Result</Label>
            <div className="p-4 rounded-lg bg-card border border-border/50">
              <p className="font-mono text-sm break-all">{result}</p>
            </div>
            <div className="flex gap-3">
              <Button onClick={copyResult} variant="outline" className="flex-1">
                <Copy className="mr-2 h-4 w-4" />
                Copy Result
              </Button>
              {isUrl && (
                <Button onClick={openLink} className="flex-1">
                  <ExternalLink className="mr-2 h-4 w-4" />
                  Open Link
                </Button>
              )}
            </div>
          </div>
        )}
      </div>
    </ToolLayout>
  );
};

export default QrCodeReader;
