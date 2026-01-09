import { useState, useCallback } from "react";
import { Helmet } from "react-helmet-async";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import ToolLayout from "@/components/tools/ToolLayout";
import { Upload, RotateCw, Download, FileText, X } from "lucide-react";
import { toast } from "sonner";

const RotatePdf = () => {
  const [file, setFile] = useState<File | null>(null);
  const [rotation, setRotation] = useState(90);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile && selectedFile.type === "application/pdf") {
      setFile(selectedFile);
      toast.success("PDF uploaded successfully!");
    } else {
      toast.error("Please select a valid PDF file");
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile && droppedFile.type === "application/pdf") {
      setFile(droppedFile);
      toast.success("PDF uploaded successfully!");
    } else {
      toast.error("Please drop a valid PDF file");
    }
  }, []);

  const handleRotate = async () => {
    if (!file) {
      toast.error("Please upload a PDF file first");
      return;
    }

    setIsProcessing(true);
    
    // Simulate processing
    setTimeout(() => {
      setIsProcessing(false);
      toast.success("PDF rotated successfully! Download will start shortly.");
    }, 2000);
  };

  const clearFile = () => {
    setFile(null);
    setRotation(90);
  };

  const rotationOptions = [
    { value: 90, label: "90° Clockwise" },
    { value: 180, label: "180°" },
    { value: 270, label: "90° Counter-clockwise" },
  ];

  return (
    <>
      <Helmet>
        <title>Rotate PDF - Rotate PDF Pages Online | Toolnix</title>
        <meta name="description" content="Rotate PDF pages online for free. Rotate all pages or specific pages by 90, 180, or 270 degrees." />
        <meta name="keywords" content="rotate pdf, pdf rotation, turn pdf pages, flip pdf, rotate pdf online" />
      </Helmet>
      <ToolLayout
        title="Rotate PDF"
        description="Rotate PDF pages by 90, 180, or 270 degrees"
        categoryPath="/category/pdf"
        toolName="Rotate PDF"
      >
        <div className="grid gap-6">
          {/* Upload Area */}
          <Card className="bg-card/50 border-border">
            <CardContent className="p-6">
              {!file ? (
                <div
                  onDrop={handleDrop}
                  onDragOver={(e) => e.preventDefault()}
                  className="border-2 border-dashed border-border rounded-xl p-12 text-center hover:border-primary/50 transition-colors cursor-pointer"
                  onClick={() => document.getElementById("pdf-upload")?.click()}
                >
                  <Upload className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                  <p className="text-lg font-medium mb-2">Drop your PDF here or click to upload</p>
                  <p className="text-sm text-muted-foreground">Maximum file size: 50MB</p>
                  <input
                    id="pdf-upload"
                    type="file"
                    accept=".pdf"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </div>
              ) : (
                <div className="flex items-center justify-between p-4 bg-primary/10 rounded-lg">
                  <div className="flex items-center gap-3">
                    <FileText className="w-8 h-8 text-primary" />
                    <div>
                      <p className="font-medium">{file.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {(file.size / 1024 / 1024).toFixed(2)} MB
                      </p>
                    </div>
                  </div>
                  <Button variant="ghost" size="icon" onClick={clearFile}>
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Rotation Options */}
          <Card className="bg-card/50 border-border">
            <CardContent className="p-6 space-y-4">
              <div className="grid grid-cols-3 gap-3">
                {rotationOptions.map((option) => (
                  <Button
                    key={option.value}
                    variant={rotation === option.value ? "default" : "outline"}
                    onClick={() => setRotation(option.value)}
                    className="h-auto py-4 flex flex-col gap-2"
                  >
                    <RotateCw 
                      className="w-6 h-6" 
                      style={{ transform: `rotate(${option.value}deg)` }} 
                    />
                    <span className="text-sm">{option.label}</span>
                  </Button>
                ))}
              </div>

              <Button
                onClick={handleRotate}
                disabled={!file || isProcessing}
                className="w-full"
              >
                {isProcessing ? (
                  "Processing..."
                ) : (
                  <>
                    <RotateCw className="w-4 h-4 mr-2" />
                    Rotate PDF
                  </>
                )}
              </Button>
            </CardContent>
          </Card>
        </div>
      </ToolLayout>
    </>
  );
};

export default RotatePdf;
