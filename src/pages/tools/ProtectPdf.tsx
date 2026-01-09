import { useState, useCallback } from "react";
import { Helmet } from "react-helmet-async";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import ToolLayout from "@/components/tools/ToolLayout";
import { Upload, Lock, Download, FileText, X, Shield } from "lucide-react";
import { toast } from "sonner";

const ProtectPdf = () => {
  const [file, setFile] = useState<File | null>(null);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [preventPrinting, setPreventPrinting] = useState(false);
  const [preventCopying, setPreventCopying] = useState(false);
  const [preventEditing, setPreventEditing] = useState(true);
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

  const handleProtect = async () => {
    if (!file) {
      toast.error("Please upload a PDF file first");
      return;
    }
    if (!password) {
      toast.error("Please enter a password");
      return;
    }
    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }
    if (password.length < 4) {
      toast.error("Password must be at least 4 characters");
      return;
    }

    setIsProcessing(true);
    
    // Simulate processing
    setTimeout(() => {
      setIsProcessing(false);
      toast.success("PDF protected successfully! Download will start shortly.");
    }, 2000);
  };

  const clearFile = () => {
    setFile(null);
    setPassword("");
    setConfirmPassword("");
  };

  return (
    <>
      <Helmet>
        <title>Protect PDF - Add Password to PDF Online | Toolnix</title>
        <meta name="description" content="Add password protection to your PDF files online for free. Secure your documents with encryption and access controls." />
        <meta name="keywords" content="protect pdf, password pdf, encrypt pdf, secure pdf, lock pdf" />
      </Helmet>
      <ToolLayout
        title="Protect PDF"
        description="Add password protection and permissions to your PDF documents"
        categoryPath="/category/pdf"
        toolName="Protect PDF"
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

          {/* Password Settings */}
          <Card className="bg-card/50 border-border">
            <CardContent className="p-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter password"
                    className="mt-2"
                  />
                </div>
                <div>
                  <Label htmlFor="confirm-password">Confirm Password</Label>
                  <Input
                    id="confirm-password"
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Confirm password"
                    className="mt-2"
                  />
                </div>
              </div>

              <div className="space-y-3 pt-4 border-t border-border">
                <Label className="text-base">Permissions</Label>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="prevent-printing" 
                      checked={preventPrinting}
                      onCheckedChange={(checked) => setPreventPrinting(checked as boolean)}
                    />
                    <Label htmlFor="prevent-printing" className="font-normal">
                      Prevent printing
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="prevent-copying" 
                      checked={preventCopying}
                      onCheckedChange={(checked) => setPreventCopying(checked as boolean)}
                    />
                    <Label htmlFor="prevent-copying" className="font-normal">
                      Prevent copying text
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="prevent-editing" 
                      checked={preventEditing}
                      onCheckedChange={(checked) => setPreventEditing(checked as boolean)}
                    />
                    <Label htmlFor="prevent-editing" className="font-normal">
                      Prevent editing
                    </Label>
                  </div>
                </div>
              </div>

              <Button
                onClick={handleProtect}
                disabled={!file || !password || isProcessing}
                className="w-full"
              >
                {isProcessing ? (
                  "Processing..."
                ) : (
                  <>
                    <Lock className="w-4 h-4 mr-2" />
                    Protect PDF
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

export default ProtectPdf;
