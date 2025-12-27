import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Copy, Upload } from "lucide-react";

const ImageToBase64 = () => {
  const [base64, setBase64] = useState("");
  const [preview, setPreview] = useState("");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image file");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      setBase64(result);
      setPreview(result);
    };
    reader.readAsDataURL(file);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(base64);
    toast.success("Copied to clipboard!");
  };

  return (
    <>
      <Helmet>
        <title>Image to Base64 Converter | ToolBox Pro</title>
        <meta name="description" content="Convert images to Base64 encoding instantly. Free online image to base64 converter." />
      </Helmet>
      <ToolLayout
        title="Image to Base64"
        description="Convert images to Base64 encoding"
        category="Image Tools"
        categoryPath="/category/image"
        keywords={["image", "base64", "encode", "convert"]}
      >
        <div className="space-y-6">
          <div>
            <Label className="mb-2 block">Upload Image</Label>
            <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-border rounded-lg cursor-pointer hover:bg-secondary/50 transition-colors">
              <Upload className="w-8 h-8 text-muted-foreground mb-2" />
              <span className="text-sm text-muted-foreground">Click to upload image</span>
              <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
            </label>
          </div>

          {preview && (
            <div>
              <Label className="mb-2 block">Preview</Label>
              <img src={preview} alt="Preview" className="max-w-full max-h-48 rounded-lg" />
            </div>
          )}

          {base64 && (
            <div>
              <div className="flex items-center justify-between mb-2">
                <Label>Base64 Output</Label>
                <Button variant="ghost" size="sm" onClick={handleCopy}>
                  <Copy className="w-4 h-4 mr-2" />
                  Copy
                </Button>
              </div>
              <Textarea
                value={base64}
                readOnly
                rows={6}
                className="font-mono text-xs bg-secondary"
              />
            </div>
          )}
        </div>
      </ToolLayout>
    </>
  );
};

export default ImageToBase64;
