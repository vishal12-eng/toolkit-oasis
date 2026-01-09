import { useState, useCallback } from "react";
import { Helmet } from "react-helmet-async";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import ToolLayout from "@/components/tools/ToolLayout";
import { Upload, FileText, Download, X, FileInput } from "lucide-react";
import { toast } from "sonner";

const WordToPdf = () => {
  const [file, setFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    const validTypes = [
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "application/msword"
    ];
    if (selectedFile && validTypes.includes(selectedFile.type)) {
      setFile(selectedFile);
      toast.success("Word document uploaded successfully!");
    } else {
      toast.error("Please select a valid Word document (.doc or .docx)");
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    const droppedFile = e.dataTransfer.files[0];
    const validTypes = [
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "application/msword"
    ];
    if (droppedFile && validTypes.includes(droppedFile.type)) {
      setFile(droppedFile);
      toast.success("Word document uploaded successfully!");
    } else {
      toast.error("Please drop a valid Word document");
    }
  }, []);

  const handleConvert = async () => {
    if (!file) {
      toast.error("Please upload a Word document first");
      return;
    }

    setIsProcessing(true);
    
    // Simulate processing
    setTimeout(() => {
      setIsProcessing(false);
      toast.success("Conversion complete! Download will start shortly.");
    }, 3000);
  };

  const clearFile = () => {
    setFile(null);
  };

  return (
    <>
      <Helmet>
        <title>Word to PDF - Convert DOCX to PDF Online | Toolnix</title>
        <meta name="description" content="Convert Word documents to PDF online for free. Preserve formatting and create professional PDFs from your DOCX files." />
        <meta name="keywords" content="word to pdf, docx to pdf, convert word, pdf converter, document to pdf" />
      </Helmet>
      <ToolLayout
        title="Word to PDF"
        description="Convert Word documents to professional PDF files"
        categoryPath="/category/pdf"
        toolName="Word to PDF"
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
                  onClick={() => document.getElementById("word-upload")?.click()}
                >
                  <Upload className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                  <p className="text-lg font-medium mb-2">Drop your Word document here or click to upload</p>
                  <p className="text-sm text-muted-foreground">Supports .doc and .docx files (max 50MB)</p>
                  <input
                    id="word-upload"
                    type="file"
                    accept=".doc,.docx"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </div>
              ) : (
                <div className="flex items-center justify-between p-4 bg-primary/10 rounded-lg">
                  <div className="flex items-center gap-3">
                    <FileText className="w-8 h-8 text-blue-500" />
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

          {/* Convert Button */}
          <Card className="bg-card/50 border-border">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-blue-500/20 rounded-lg">
                    <FileText className="w-6 h-6 text-blue-500" />
                  </div>
                  <span className="text-lg font-medium">DOCX</span>
                </div>
                <span className="text-muted-foreground">→</span>
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-red-500/20 rounded-lg">
                    <FileText className="w-6 h-6 text-red-500" />
                  </div>
                  <span className="text-lg font-medium">PDF</span>
                </div>
              </div>

              <Button
                onClick={handleConvert}
                disabled={!file || isProcessing}
                className="w-full"
              >
                {isProcessing ? (
                  "Converting..."
                ) : (
                  <>
                    <Download className="w-4 h-4 mr-2" />
                    Convert to PDF
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { title: "Perfect Layout", desc: "Maintains original formatting" },
              { title: "Universal Format", desc: "Works on any device" },
              { title: "Secure", desc: "Files processed securely" },
            ].map((feature) => (
              <Card key={feature.title} className="bg-card/50 border-border">
                <CardContent className="p-4 text-center">
                  <h3 className="font-medium mb-1">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </ToolLayout>
    </>
  );
};

export default WordToPdf;
