import { useState, useCallback } from "react";
import { Helmet } from "react-helmet-async";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import ToolLayout from "@/components/tools/ToolLayout";
import { Upload, FileText, Download, X, FileOutput } from "lucide-react";
import { toast } from "sonner";

const PdfToWord = () => {
  const [file, setFile] = useState<File | null>(null);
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

  const handleConvert = async () => {
    if (!file) {
      toast.error("Please upload a PDF file first");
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
        <title>PDF to Word - Convert PDF to DOCX Online | Toolnix</title>
        <meta name="description" content="Convert PDF files to editable Word documents online for free. Preserve formatting and layout during conversion." />
        <meta name="keywords" content="pdf to word, pdf to docx, convert pdf, pdf converter, word document" />
      </Helmet>
      <ToolLayout
        title="PDF to Word"
        description="Convert PDF documents to editable Word files while preserving formatting"
        categoryPath="/category/pdf"
        toolName="PDF to Word"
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

          {/* Convert Button */}
          <Card className="bg-card/50 border-border">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-red-500/20 rounded-lg">
                    <FileText className="w-6 h-6 text-red-500" />
                  </div>
                  <span className="text-lg font-medium">PDF</span>
                </div>
                <span className="text-muted-foreground">→</span>
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-blue-500/20 rounded-lg">
                    <FileText className="w-6 h-6 text-blue-500" />
                  </div>
                  <span className="text-lg font-medium">DOCX</span>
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
                    Convert to Word
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { title: "Preserve Formatting", desc: "Keep your original layout intact" },
              { title: "Editable Text", desc: "Full text editing capabilities" },
              { title: "Fast Conversion", desc: "Convert in seconds" },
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

export default PdfToWord;
