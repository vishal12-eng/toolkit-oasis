import { useState, useCallback, useRef } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Upload, Scissors, Download, FileText, X, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { PDFDocument } from "pdf-lib";

const SplitPdf = () => {
  const [file, setFile] = useState<File | null>(null);
  const [pageRange, setPageRange] = useState("");
  const [totalPages, setTotalPages] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);
  const [splitBlob, setSplitBlob] = useState<Blob | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = useCallback(async (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile && selectedFile.type === "application/pdf") {
      setFile(selectedFile);
      setSplitBlob(null);
      try {
        const arrayBuffer = await selectedFile.arrayBuffer();
        const pdf = await PDFDocument.load(arrayBuffer);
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

  const parsePageRange = (range: string, total: number): number[] => {
    const pages = new Set<number>();
    const parts = range.split(',').map(s => s.trim());
    for (const part of parts) {
      if (part.includes('-')) {
        const [start, end] = part.split('-').map(Number);
        if (!isNaN(start) && !isNaN(end)) {
          for (let i = Math.max(1, start); i <= Math.min(total, end); i++) {
            pages.add(i - 1); // 0-indexed
          }
        }
      } else {
        const num = parseInt(part);
        if (!isNaN(num) && num >= 1 && num <= total) {
          pages.add(num - 1);
        }
      }
    }
    return Array.from(pages).sort((a, b) => a - b);
  };

  const handleSplit = async () => {
    if (!file) { toast.error("Please upload a PDF file first"); return; }
    if (!pageRange.trim()) { toast.error("Please specify page range (e.g., 1-3, 5, 7-10)"); return; }

    const pageIndices = parsePageRange(pageRange, totalPages);
    if (pageIndices.length === 0) { toast.error("No valid pages in the specified range"); return; }

    setIsProcessing(true);
    try {
      const arrayBuffer = await file.arrayBuffer();
      const sourcePdf = await PDFDocument.load(arrayBuffer);
      const newPdf = await PDFDocument.create();
      const copiedPages = await newPdf.copyPages(sourcePdf, pageIndices);
      copiedPages.forEach(page => newPdf.addPage(page));

      const pdfBytes = await newPdf.save();
      const blob = new Blob([pdfBytes.buffer as ArrayBuffer], { type: 'application/pdf' });
      setSplitBlob(blob);
      toast.success(`Extracted ${pageIndices.length} pages successfully!`);
    } catch (error) {
      console.error('Split error:', error);
      toast.error("Failed to split PDF");
    } finally {
      setIsProcessing(false);
    }
  };

  const downloadSplit = () => {
    if (!splitBlob) return;
    const url = URL.createObjectURL(splitBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `split_${file?.name || 'document.pdf'}`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const clearFile = () => { setFile(null); setPageRange(""); setTotalPages(0); setSplitBlob(null); };

  const faqs = [
    { question: "How do I specify which pages to extract?", answer: "Use page numbers separated by commas and ranges with dashes. For example: '1-3, 5, 7-10' extracts pages 1, 2, 3, 5, 7, 8, 9, and 10." },
    { question: "Will the split PDF maintain quality?", answer: "Yes! The tool copies pages exactly as they are — all text, images, and formatting are perfectly preserved." },
    { question: "Is there a page limit?", answer: "There's no hard limit. The tool processes PDFs entirely in your browser, so very large files may take a bit longer." },
    { question: "Is my PDF data secure?", answer: "Absolutely. All processing happens locally in your browser. Your files are never uploaded to any server." }
  ];

  const howItWorks = [
    { step: 1, title: "Upload Your PDF", description: "Select a PDF file from your device. The tool will detect the total number of pages." },
    { step: 2, title: "Specify Page Range", description: "Enter the pages you want to extract using numbers and ranges (e.g., 1-3, 5, 7-10)." },
    { step: 3, title: "Split & Download", description: "Click Split PDF and download your new document with only the selected pages." }
  ];

  return (
    <ToolLayout
      title="Split PDF"
      description="Extract specific pages or page ranges from your PDF documents. All processing happens in your browser."
      category="PDF Tools"
      categoryPath="/category/pdf"
      keywords={["split pdf", "extract pdf pages", "pdf splitter", "divide pdf", "separate pdf pages"]}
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
              <div>
                <Label htmlFor="page-range">Page Range (1-{totalPages})</Label>
                <Input id="page-range" value={pageRange} onChange={(e) => setPageRange(e.target.value)} placeholder="e.g., 1-3, 5, 7-10" className="mt-2" />
                <p className="text-sm text-muted-foreground mt-2">Enter page numbers or ranges separated by commas.</p>
              </div>
              <Button onClick={handleSplit} disabled={!file || !pageRange.trim() || isProcessing} className="w-full">
                {isProcessing ? <><Loader2 className="w-4 h-4 animate-spin mr-2" /> Splitting...</> : <><Scissors className="w-4 h-4 mr-2" /> Split PDF</>}
              </Button>
            </CardContent>
          </Card>
        )}

        {splitBlob && (
          <div className="p-6 rounded-xl bg-primary/10 border border-primary/20 text-center">
            <FileText className="w-12 h-12 mx-auto text-primary mb-3" />
            <h3 className="text-lg font-semibold mb-2">PDF Split Successfully!</h3>
            <p className="text-sm text-muted-foreground mb-4">{(splitBlob.size / 1024 / 1024).toFixed(2)} MB</p>
            <Button onClick={downloadSplit} className="btn-primary">
              <Download className="w-4 h-4 mr-2" /> Download Split PDF
            </Button>
          </div>
        )}
      </div>
    </ToolLayout>
  );
};

export default SplitPdf;
