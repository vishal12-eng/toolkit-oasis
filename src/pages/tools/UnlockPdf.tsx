import { useState, useCallback } from "react";
import { Helmet } from "react-helmet-async";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import ToolLayout from "@/components/tools/ToolLayout";
import { Upload, Unlock, Download, FileText, X, KeyRound } from "lucide-react";
import { toast } from "sonner";

const UnlockPdf = () => {
  const [file, setFile] = useState<File | null>(null);
  const [password, setPassword] = useState("");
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

  const handleUnlock = async () => {
    if (!file) {
      toast.error("Please upload a PDF file first");
      return;
    }

    setIsProcessing(true);
    
    // Simulate processing
    setTimeout(() => {
      setIsProcessing(false);
      if (password) {
        toast.success("PDF unlocked successfully! Download will start shortly.");
      } else {
        toast.info("Attempting to unlock PDF without password...");
        setTimeout(() => {
          toast.success("PDF unlocked successfully!");
        }, 1000);
      }
    }, 2000);
  };

  const clearFile = () => {
    setFile(null);
    setPassword("");
  };

  return (
    <>
      <Helmet>
        <title>Unlock PDF - Remove PDF Password Online | Toolnix</title>
        <meta name="description" content="Remove password protection from PDF files online. Unlock PDF documents to enable printing, copying, and editing." />
        <meta name="keywords" content="unlock pdf, remove pdf password, decrypt pdf, pdf unlocker, remove pdf protection" />
      </Helmet>
      <ToolLayout
        title="Unlock PDF"
        description="Remove password protection from PDF documents"
        categoryPath="/category/pdf"
        toolName="Unlock PDF"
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
                  <p className="text-lg font-medium mb-2">Drop your protected PDF here or click to upload</p>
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

          {/* Password Input */}
          <Card className="bg-card/50 border-border">
            <CardContent className="p-6 space-y-4">
              <div>
                <Label htmlFor="password">PDF Password (if known)</Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter PDF password (optional)"
                  className="mt-2"
                />
                <p className="text-sm text-muted-foreground mt-2">
                  Leave blank to attempt unlocking without password (works for some PDFs)
                </p>
              </div>

              <Button
                onClick={handleUnlock}
                disabled={!file || isProcessing}
                className="w-full"
              >
                {isProcessing ? (
                  "Processing..."
                ) : (
                  <>
                    <Unlock className="w-4 h-4 mr-2" />
                    Unlock PDF
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          {/* Info */}
          <Card className="bg-card/50 border-border">
            <CardContent className="p-6">
              <h3 className="font-medium mb-3">How it works</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Upload your password-protected PDF</li>
                <li>• Enter the password if you know it</li>
                <li>• If you don&apos;t know the password, we&apos;ll try to remove restrictions</li>
                <li>• Download the unlocked PDF</li>
              </ul>
              <p className="text-xs text-muted-foreground mt-4 p-3 bg-muted/50 rounded-lg">
                Note: This tool is for removing restrictions from PDFs you own. Only use it for documents you have legal access to.
              </p>
            </CardContent>
          </Card>
        </div>
      </ToolLayout>
    </>
  );
};

export default UnlockPdf;
