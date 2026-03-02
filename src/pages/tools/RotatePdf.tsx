import { useState, useCallback, useRef } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Upload, RotateCw, Download, FileText, X, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { PDFDocument, degrees } from "pdf-lib";

const RotatePdf = () => {
  const [file, setFile] = useState<File | null>(null);
  const [rotation, setRotation] = useState(90);
  const [isProcessing, setIsProcessing] = useState(false);
  const [rotatedBlob, setRotatedBlob] = useState<Blob | null>(null);
  const [totalPages, setTotalPages] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = useCallback(async (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile && selectedFile.type === "application/pdf") {
      setFile(selectedFile);
      setRotatedBlob(null);
      try {
        const ab = await selectedFile.arrayBuffer();
        const pdf = await PDFDocument.load(ab);
        setTotalPages(pdf.getPageCount());
        toast.success(`PDF uploaded: ${pdf.getPageCount()} pages`);
      } catch {
        toast.error("Failed to read PDF");
        setFile(null);
      }
    } else {
      toast.error("Please select a valid PDF file");
    }
  }, []);

  const handleRotate = async () => {
    if (!file) { toast.error("Please upload a PDF file first"); return; }

    setIsProcessing(true);
    try {
      const arrayBuffer = await file.arrayBuffer();
      const pdf = await PDFDocument.load(arrayBuffer);
      const pages = pdf.getPages();
      
      pages.forEach(page => {
        const currentRotation = page.getRotation().angle;
        page.setRotation(degrees(currentRotation + rotation));
      });

      const pdfBytes = await pdf.save();
      const blob = new Blob([pdfBytes.buffer as ArrayBuffer], { type: 'application/pdf' });
      setRotatedBlob(blob);
      toast.success(`All ${pages.length} pages rotated ${rotation}°!`);
    } catch (error) {
      console.error('Rotate error:', error);
      toast.error("Failed to rotate PDF");
    } finally {
      setIsProcessing(false);
    }
  };

  const downloadRotated = () => {
    if (!rotatedBlob) return;
    const url = URL.createObjectURL(rotatedBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `rotated_${file?.name || 'document.pdf'}`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const clearFile = () => { setFile(null); setRotation(90); setRotatedBlob(null); setTotalPages(0); };

  const rotationOptions = [
    { value: 90, label: "90° Clockwise" },
    { value: 180, label: "180°" },
    { value: 270, label: "90° Counter-clockwise" },
  ];

  const faqs = [
    { question: "Can I rotate individual pages?", answer: "Currently the tool rotates all pages by the same angle. For individual page rotation, split the PDF first, rotate, then merge back." },
    { question: "Will rotation affect the content quality?", answer: "No! Rotation is lossless — all text, images, and formatting remain exactly the same." },
    { question: "What rotation angles are supported?", answer: "You can rotate by 90° clockwise, 180°, or 90° counter-clockwise (270°)." },
    { question: "Is my PDF processed securely?", answer: "Yes, all processing happens locally in your browser. Files never leave your device." }
  ];

  const howItWorks = [
    { step: 1, title: "Upload PDF", description: "Select the PDF file you want to rotate from your device." },
    { step: 2, title: "Choose Rotation", description: "Select the rotation angle: 90° clockwise, 180°, or 90° counter-clockwise." },
    { step: 3, title: "Rotate & Download", description: "Click Rotate PDF and download the rotated document instantly." }
  ];

  return (
    <ToolLayout
      title="Rotate PDF"
      description="Rotate PDF pages by 90, 180, or 270 degrees. All processing happens locally in your browser."
      category="PDF Tools"
      categoryPath="/category/pdf"
      keywords={["rotate pdf", "pdf rotation", "turn pdf pages", "flip pdf", "rotate pdf online"]}
      faqs={faqs}
      howItWorks={howItWorks}
    >
      <div className="grid gap-6">
        <Card className="bg-card/50 border-border">
          <CardContent className="p-6">
            {!file ? (
              <div
                className="border-2 border-dashed border-border rounded-xl p-12 text-center hover:border-primary/50 transition-colors cursor-pointer"
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                <p className="text-lg font-medium mb-2">Drop your PDF here or click to upload</p>
                <p className="text-sm text-muted-foreground">Maximum file size: 50MB</p>
                <input ref={fileInputRef} type="file" accept=".pdf" onChange={handleFileChange} className="hidden" />
              </div>
            ) : (
              <div className="flex items-center justify-between p-4 bg-primary/10 rounded-lg">
                <div className="flex items-center gap-3">
                  <FileText className="w-8 h-8 text-primary" />
                  <div>
                    <p className="font-medium">{file.name}</p>
                    <p className="text-sm text-muted-foreground">{(file.size / 1024 / 1024).toFixed(2)} MB • {totalPages} pages</p>
                  </div>
                </div>
                <Button variant="ghost" size="icon" onClick={clearFile}><X className="w-4 h-4" /></Button>
              </div>
            )}
          </CardContent>
        </Card>

        {file && (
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
                    <RotateCw className="w-6 h-6" style={{ transform: `rotate(${option.value}deg)` }} />
                    <span className="text-sm">{option.label}</span>
                  </Button>
                ))}
              </div>
              <Button onClick={handleRotate} disabled={!file || isProcessing} className="w-full">
                {isProcessing ? <><Loader2 className="w-4 h-4 animate-spin mr-2" /> Rotating...</> : <><RotateCw className="w-4 h-4 mr-2" /> Rotate PDF</>}
              </Button>
            </CardContent>
          </Card>
        )}

        {rotatedBlob && (
          <div className="p-6 rounded-xl bg-primary/10 border border-primary/20 text-center">
            <RotateCw className="w-12 h-12 mx-auto text-primary mb-3" />
            <h3 className="text-lg font-semibold mb-2">PDF Rotated Successfully!</h3>
            <p className="text-sm text-muted-foreground mb-4">{totalPages} pages rotated {rotation}° • {(rotatedBlob.size / 1024 / 1024).toFixed(2)} MB</p>
            <Button onClick={downloadRotated} className="btn-primary">
              <Download className="w-4 h-4 mr-2" /> Download Rotated PDF
            </Button>
          </div>
        )}
      </div>
    </ToolLayout>
  );
};

export default RotatePdf;
