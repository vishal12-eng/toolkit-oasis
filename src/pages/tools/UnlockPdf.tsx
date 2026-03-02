import { useState, useCallback, useRef } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Upload, Unlock, Download, FileText, X, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { PDFDocument } from "pdf-lib";

const UnlockPdf = () => {
  const [file, setFile] = useState<File | null>(null);
  const [password, setPassword] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [unlockedBlob, setUnlockedBlob] = useState<Blob | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = useCallback(async (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile && selectedFile.type === "application/pdf") {
      setFile(selectedFile);
      setUnlockedBlob(null);
      toast.success("PDF uploaded!");
    } else {
      toast.error("Please select a valid PDF file");
    }
  }, []);

  const handleUnlock = async () => {
    if (!file) { toast.error("Please upload a PDF file first"); return; }

    setIsProcessing(true);
    try {
      const arrayBuffer = await file.arrayBuffer();
      
      // Try to load with password if provided
      const loadOptions: any = {};
      if (password) {
        loadOptions.password = password;
      }
      loadOptions.ignoreEncryption = true;
      
      const pdfDoc = await PDFDocument.load(arrayBuffer, loadOptions);
      
      // Re-save without encryption
      const pdfBytes = await pdfDoc.save();
      const blob = new Blob([pdfBytes.buffer as ArrayBuffer], { type: 'application/pdf' });
      setUnlockedBlob(blob);
      toast.success("PDF processed successfully!");
    } catch (error: any) {
      console.error('Unlock error:', error);
      if (error.message?.includes('encrypted') || error.message?.includes('password')) {
        toast.error("This PDF is encrypted. Please provide the correct password.");
      } else {
        toast.error("Failed to process PDF. It may require a specific password.");
      }
    } finally {
      setIsProcessing(false);
    }
  };

  const downloadUnlocked = () => {
    if (!unlockedBlob) return;
    const url = URL.createObjectURL(unlockedBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `unlocked_${file?.name || 'document.pdf'}`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const clearFile = () => { setFile(null); setPassword(""); setUnlockedBlob(null); };

  const faqs = [
    { question: "Can I unlock any encrypted PDF?", answer: "This tool can remove restrictions from PDFs with owner-level passwords (print/copy restrictions). User-password protected PDFs require the correct password to unlock." },
    { question: "Is it legal to unlock a PDF?", answer: "This tool is intended for unlocking PDFs you own or have authorization to modify. Only use it for documents you have legal access to." },
    { question: "What if I don't know the password?", answer: "If the PDF has only restriction-level protection (preventing printing/copying), the tool may remove those without a password. User-level encryption requires the correct password." },
    { question: "Is my PDF processed securely?", answer: "Yes! All processing happens locally in your browser. Files never leave your device." }
  ];

  const howItWorks = [
    { step: 1, title: "Upload Protected PDF", description: "Select the password-protected or restricted PDF from your device." },
    { step: 2, title: "Enter Password (Optional)", description: "If you know the PDF password, enter it. Otherwise, leave blank to attempt removing restrictions." },
    { step: 3, title: "Unlock & Download", description: "Click Unlock PDF and download the processed document." }
  ];

  return (
    <ToolLayout
      title="Unlock PDF"
      description="Remove password protection from PDF documents. Process PDFs securely in your browser."
      category="PDF Tools"
      categoryPath="/category/pdf"
      keywords={["unlock pdf", "remove pdf password", "decrypt pdf", "pdf unlocker", "remove pdf protection"]}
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
                <p className="text-lg font-medium mb-2">Drop your protected PDF here or click to upload</p>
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
              <div>
                <Label htmlFor="password">PDF Password (if known)</Label>
                <Input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter PDF password (optional)" className="mt-2" />
                <p className="text-sm text-muted-foreground mt-2">Leave blank to attempt removing restrictions without password</p>
              </div>
              <Button onClick={handleUnlock} disabled={!file || isProcessing} className="w-full">
                {isProcessing ? <><Loader2 className="w-4 h-4 animate-spin mr-2" /> Processing...</> : <><Unlock className="w-4 h-4 mr-2" /> Unlock PDF</>}
              </Button>
            </CardContent>
          </Card>
        )}

        {unlockedBlob && (
          <div className="p-6 rounded-xl bg-primary/10 border border-primary/20 text-center">
            <Unlock className="w-12 h-12 mx-auto text-primary mb-3" />
            <h3 className="text-lg font-semibold mb-2">PDF Processed!</h3>
            <p className="text-sm text-muted-foreground mb-4">{(unlockedBlob.size / 1024 / 1024).toFixed(2)} MB</p>
            <Button onClick={downloadUnlocked} className="btn-primary">
              <Download className="w-4 h-4 mr-2" /> Download Unlocked PDF
            </Button>
          </div>
        )}
      </div>
    </ToolLayout>
  );
};

export default UnlockPdf;
