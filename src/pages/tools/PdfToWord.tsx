import { useState, useCallback, useRef } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Upload, FileText, Download, X, Loader2 } from "lucide-react";
import { toast } from "sonner";
import * as pdfjsLib from "pdfjs-dist";

pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;

const PdfToWord = () => {
  const [file, setFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [textContent, setTextContent] = useState<string | null>(null);
  const [totalPages, setTotalPages] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = useCallback(async (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile && selectedFile.type === "application/pdf") {
      setFile(selectedFile);
      setTextContent(null);
      try {
        const ab = await selectedFile.arrayBuffer();
        const pdf = await pdfjsLib.getDocument({ data: ab }).promise;
        setTotalPages(pdf.numPages);
        toast.success(`PDF uploaded: ${pdf.numPages} pages`);
      } catch {
        toast.error("Failed to read PDF");
      }
    } else {
      toast.error("Please select a valid PDF file");
    }
  }, []);

  const handleConvert = async () => {
    if (!file) { toast.error("Please upload a PDF file first"); return; }

    setIsProcessing(true);
    try {
      const arrayBuffer = await file.arrayBuffer();
      const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
      
      // Extract text from all pages
      const pageTexts: string[] = [];
      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const content = await page.getTextContent();
        const strings = content.items
          .filter((item: any) => 'str' in item)
          .map((item: any) => item.str);
        pageTexts.push(strings.join(' '));
      }
      
      const extractedText = pageTexts.join('\n\n');
      
      if (!extractedText.trim()) {
        toast.error("No extractable text found. This PDF may contain only images (scanned document).");
        setIsProcessing(false);
        return;
      }

      // Build RTF document with extracted text
      let rtf = `{\\rtf1\\ansi\\deff0\n{\\fonttbl{\\f0 Arial;}}\n`;
      rtf += `\\f0\\fs24\n`;
      rtf += `\\b ${file.name.replace('.pdf', '').replace(/[\\{}]/g, '')}\\b0\\par\n\\par\n`;
      
      pageTexts.forEach((text, i) => {
        if (text.trim()) {
          rtf += `\\b --- Page ${i + 1} ---\\b0\\par\n`;
          // Escape RTF special chars and add text
          const escaped = text
            .replace(/\\/g, '\\\\')
            .replace(/\{/g, '\\{')
            .replace(/\}/g, '\\}')
            .replace(/\n/g, '\\par\n');
          rtf += `${escaped}\\par\n\\par\n`;
        }
      });
      
      rtf += `}`;
      
      setTextContent(rtf);
      toast.success("PDF text extracted and converted to Word format!");
    } catch (error) {
      console.error('Convert error:', error);
      toast.error("Failed to process PDF");
    } finally {
      setIsProcessing(false);
    }
  };

  const downloadResult = () => {
    if (!textContent) return;
    const blob = new Blob([textContent], { type: 'application/rtf' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${file?.name.replace('.pdf', '') || 'document'}.rtf`;
    link.click();
    URL.revokeObjectURL(url);
    toast.success("File downloaded!");
  };

  const clearFile = () => { setFile(null); setTextContent(null); setTotalPages(0); };

  const faqs = [
    { question: "Can this tool extract all text from my PDF?", answer: "Yes, it extracts all selectable text from your PDF. Scanned/image-only PDFs require OCR which needs server-side processing." },
    { question: "What format is the output?", answer: "RTF (Rich Text Format), which opens in Microsoft Word, Google Docs, LibreOffice, and most word processors." },
    { question: "Is my PDF data secure?", answer: "All processing happens locally in your browser. Your files never leave your device." },
    { question: "Can it handle scanned PDFs?", answer: "Scanned PDFs contain images, not text. This tool works best with digitally-created PDFs that have selectable text." }
  ];

  const howItWorks = [
    { step: 1, title: "Upload PDF", description: "Select the PDF file you want to convert to Word format." },
    { step: 2, title: "Extract & Convert", description: "Text is extracted from every page and formatted into a Word-compatible document." },
    { step: 3, title: "Download RTF", description: "Download the file and open it in any word processor." }
  ];

  return (
    <ToolLayout
      title="PDF to Word"
      description="Extract text from PDF documents and convert to Word-compatible RTF files. Processed securely in your browser."
      category="PDF Tools"
      categoryPath="/category/pdf"
      keywords={["pdf to word", "pdf to docx", "convert pdf", "pdf converter", "pdf to rtf"]}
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
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-destructive/20 rounded-lg"><FileText className="w-6 h-6 text-destructive" /></div>
                  <span className="text-lg font-medium">PDF</span>
                </div>
                <span className="text-muted-foreground">→</span>
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-primary/20 rounded-lg"><FileText className="w-6 h-6 text-primary" /></div>
                  <span className="text-lg font-medium">RTF (Word)</span>
                </div>
              </div>
              <Button onClick={handleConvert} disabled={!file || isProcessing} className="w-full">
                {isProcessing ? <><Loader2 className="w-4 h-4 animate-spin mr-2" /> Extracting text...</> : <><Download className="w-4 h-4 mr-2" /> Convert to Word</>}
              </Button>
            </CardContent>
          </Card>
        )}

        {textContent && (
          <div className="p-6 rounded-xl bg-primary/10 border border-primary/20 text-center">
            <FileText className="w-12 h-12 mx-auto text-primary mb-3" />
            <h3 className="text-lg font-semibold mb-2">Conversion Complete!</h3>
            <p className="text-sm text-muted-foreground mb-4">Text extracted from {totalPages} pages into a Word-compatible RTF file.</p>
            <Button onClick={downloadResult} className="btn-primary">
              <Download className="w-4 h-4 mr-2" /> Download RTF File
            </Button>
          </div>
        )}
      </div>
    </ToolLayout>
  );
};

export default PdfToWord;
