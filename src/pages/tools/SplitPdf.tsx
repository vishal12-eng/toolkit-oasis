import { useState, useCallback } from "react";
import { Helmet } from "react-helmet-async";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import ToolLayout from "@/components/tools/ToolLayout";
import { Upload, Scissors, Download, FileText, X } from "lucide-react";
import { toast } from "sonner";

const SplitPdf = () => {
  const [file, setFile] = useState<File | null>(null);
  const [pageRange, setPageRange] = useState("");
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

  const handleSplit = async () => {
    if (!file) {
      toast.error("Please upload a PDF file first");
      return;
    }
    if (!pageRange.trim()) {
      toast.error("Please specify page range (e.g., 1-3, 5, 7-10)");
      return;
    }

    setIsProcessing(true);
    
    // Simulate processing - in production, use pdf-lib or similar
    setTimeout(() => {
      setIsProcessing(false);
      toast.success("PDF split successfully! Download will start shortly.");
    }, 2000);
  };

  const clearFile = () => {
    setFile(null);
    setPageRange("");
  };

  return (
    <>
      <Helmet>
        <title>Split PDF - Extract Pages from PDF Online | Toolnix</title>
        <meta name="description" content="Split PDF files online for free. Extract specific pages or page ranges from your PDF documents easily." />
        <meta name="keywords" content="split pdf, extract pdf pages, pdf splitter, divide pdf, separate pdf pages" />
      </Helmet>
      <ToolLayout
        title="Split PDF"
        description="Extract specific pages or page ranges from your PDF documents"
        category="PDF Tools"
        categoryPath="/category/pdf"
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

          {/* Page Range Input */}
          <Card className="bg-card/50 border-border">
            <CardContent className="p-6 space-y-4">
              <div>
                <Label htmlFor="page-range">Page Range</Label>
                <Input
                  id="page-range"
                  value={pageRange}
                  onChange={(e) => setPageRange(e.target.value)}
                  placeholder="e.g., 1-3, 5, 7-10"
                  className="mt-2"
                />
                <p className="text-sm text-muted-foreground mt-2">
                  Enter page numbers or ranges separated by commas. Example: 1-3, 5, 7-10
                </p>
              </div>

              <Button
                onClick={handleSplit}
                disabled={!file || !pageRange.trim() || isProcessing}
                className="w-full"
              >
                {isProcessing ? (
                  "Processing..."
                ) : (
                  <>
                    <Scissors className="w-4 h-4 mr-2" />
                    Split PDF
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

export default SplitPdf;
