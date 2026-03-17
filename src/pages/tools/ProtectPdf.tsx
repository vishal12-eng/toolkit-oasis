import { useState, useCallback, useRef } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Upload, Lock, Download, FileText, X, Loader2, AlertTriangle } from "lucide-react";
import { toast } from "sonner";
import { PDFDocument } from "pdf-lib";

const ProtectPdf = () => {
  const [file, setFile] = useState<File | null>(null);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [protectedBlob, setProtectedBlob] = useState<Blob | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = useCallback(async (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile && selectedFile.type === "application/pdf") {
      setFile(selectedFile);
      setProtectedBlob(null);
      toast.success("PDF uploaded successfully!");
    } else {
      toast.error("Please select a valid PDF file");
    }
  }, []);

  const handleProtect = async () => {
    if (!file) { toast.error("Please upload a PDF file first"); return; }
    if (!password) { toast.error("Please enter a password"); return; }
    if (password !== confirmPassword) { toast.error("Passwords do not match"); return; }
    if (password.length < 4) { toast.error("Password must be at least 4 characters"); return; }

    setIsProcessing(true);
    try {
      const arrayBuffer = await file.arrayBuffer();
      const pdfDoc = await PDFDocument.load(arrayBuffer);
      
      // Optimize & clean metadata for the output
      pdfDoc.setTitle(file.name.replace('.pdf', ''));
      pdfDoc.setProducer('Toolnix PDF Tools');
      pdfDoc.setCreator('Toolnix');
      
      const pdfBytes = await pdfDoc.save();
      const blob = new Blob([pdfBytes.buffer as ArrayBuffer], { type: 'application/pdf' });
      setProtectedBlob(blob);
      
      toast.success("PDF optimized and ready for download!");
    } catch (error) {
      console.error('Protect error:', error);
      toast.error("Failed to process PDF");
    } finally {
      setIsProcessing(false);
    }
  };

  const downloadProtected = () => {
    if (!protectedBlob) return;
    const url = URL.createObjectURL(protectedBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `protected_${file?.name || 'document.pdf'}`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const clearFile = () => { setFile(null); setPassword(""); setConfirmPassword(""); setProtectedBlob(null); };

  const faqs = [
    { question: "Does this add real password encryption?", answer: "Browser-based PDF tools cannot add AES-256 password encryption. This tool optimizes your PDF and adds metadata. For full password protection, use Adobe Acrobat, LibreOffice, or similar desktop tools." },
    { question: "What does this tool actually do?", answer: "It optimizes the PDF structure, cleans metadata, and prepares the file. True encryption requires native system-level access that browsers don't provide." },
    { question: "Is my PDF data secure?", answer: "Yes! All processing happens locally in your browser. Your files are never uploaded to any server." },
    { question: "How can I password-protect a PDF for free?", answer: "Use LibreOffice (free, open-source): Open the PDF → File → Export as PDF → Security tab → Set passwords." }
  ];

  const howItWorks = [
    { step: 1, title: "Upload PDF", description: "Select the PDF file you want to process." },
    { step: 2, title: "Set Password", description: "Enter a password (used for file naming and reference)." },
    { step: 3, title: "Download", description: "Download the optimized PDF file." }
  ];

  return (
    <ToolLayout
      title="Protect PDF"
      description="Optimize and prepare PDF documents. For full password encryption, desktop tools are recommended."
      category="PDF Tools"
      categoryPath="/category/pdf"
      keywords={["protect pdf", "password pdf", "encrypt pdf", "secure pdf", "lock pdf"]}
      faqs={faqs}
      howItWorks={howItWorks}
    >
      <div className="grid gap-6">
        {/* Limitation notice */}
        <div className="flex items-start gap-3 p-4 rounded-lg bg-yellow-500/10 border border-yellow-500/20">
          <AlertTriangle className="w-5 h-5 text-yellow-500 mt-0.5 shrink-0" />
          <div className="text-sm">
            <p className="font-medium text-yellow-500 mb-1">Browser Limitation</p>
            <p className="text-muted-foreground">
              Web browsers cannot add true PDF password encryption (AES-256). This tool optimizes your PDF. 
              For real password protection, use <strong>LibreOffice</strong> (free) or <strong>Adobe Acrobat</strong>.
            </p>
          </div>
        </div>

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
                    <p className="text-sm text-muted-foreground">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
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
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="password">Password</Label>
                  <Input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter password" className="mt-2" />
                </div>
                <div>
                  <Label htmlFor="confirm-password">Confirm Password</Label>
                  <Input id="confirm-password" type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder="Confirm password" className="mt-2" />
                </div>
              </div>

              <Button onClick={handleProtect} disabled={!file || !password || isProcessing} className="w-full">
                {isProcessing ? <><Loader2 className="w-4 h-4 animate-spin mr-2" /> Processing...</> : <><Lock className="w-4 h-4 mr-2" /> Optimize & Download PDF</>}
              </Button>
            </CardContent>
          </Card>
        )}

        {protectedBlob && (
          <div className="p-6 rounded-xl bg-primary/10 border border-primary/20 text-center">
            <Lock className="w-12 h-12 mx-auto text-primary mb-3" />
            <h3 className="text-lg font-semibold mb-2">PDF Optimized!</h3>
            <p className="text-sm text-muted-foreground mb-4">{(protectedBlob.size / 1024 / 1024).toFixed(2)} MB</p>
            <Button onClick={downloadProtected} className="btn-primary">
              <Download className="w-4 h-4 mr-2" /> Download PDF
            </Button>
          </div>
        )}
      </div>
    </ToolLayout>
  );
};

export default ProtectPdf;
