import { useState, useCallback, useRef } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Upload, FileText, Download, X, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { PDFDocument, rgb, StandardFonts } from "pdf-lib";

const WordToPdf = () => {
  const [file, setFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [pdfBlob, setPdfBlob] = useState<Blob | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = useCallback(async (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (!selectedFile) return;

    // Accept .doc, .docx, and .txt files
    const validTypes = [
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "application/msword",
      "text/plain"
    ];
    const validExts = ['.doc', '.docx', '.txt'];
    const ext = '.' + selectedFile.name.split('.').pop()?.toLowerCase();
    
    if (validTypes.includes(selectedFile.type) || validExts.includes(ext)) {
      setFile(selectedFile);
      setPdfBlob(null);
      toast.success("Document uploaded!");
    } else {
      toast.error("Please select a Word document (.doc, .docx) or text file (.txt)");
    }
  }, []);

  const handleConvert = async () => {
    if (!file) { toast.error("Please upload a document first"); return; }

    setIsProcessing(true);
    try {
      // Read file content
      let textContent = "";
      
      if (file.type === "text/plain" || file.name.endsWith('.txt')) {
        textContent = await file.text();
      } else {
        // For .docx files, extract text (basic extraction)
        const arrayBuffer = await file.arrayBuffer();
        const uint8Array = new Uint8Array(arrayBuffer);
        
        // Try to extract readable text from the binary
        const decoder = new TextDecoder('utf-8', { fatal: false });
        const rawText = decoder.decode(uint8Array);
        
        // Extract text between XML tags for DOCX (which is ZIP/XML)
        const textMatches = rawText.match(/<w:t[^>]*>([^<]*)<\/w:t>/g);
        if (textMatches) {
          textContent = textMatches.map(m => m.replace(/<[^>]+>/g, '')).join(' ');
        } else {
          // Fallback: extract printable characters
          textContent = rawText.replace(/[^\x20-\x7E\n\r\t]/g, '').replace(/\s+/g, ' ').trim();
          if (textContent.length < 50) {
            textContent = `Document: ${file.name}\n\nThis document's content could not be fully extracted in the browser.\nFor best results with .docx files, consider using Google Docs or Microsoft Word's built-in PDF export.`;
          }
        }
      }

      // Create PDF with the extracted text
      const pdfDoc = await PDFDocument.create();
      const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
      const boldFont = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
      const fontSize = 11;
      const margin = 50;
      const lineHeight = fontSize * 1.5;
      
      const pageWidth = 595.28; // A4
      const pageHeight = 841.89; // A4
      const maxWidth = pageWidth - margin * 2;
      
      // Word wrap text
      const lines: string[] = [];
      const paragraphs = textContent.split(/\n/);
      
      for (const paragraph of paragraphs) {
        if (paragraph.trim() === '') {
          lines.push('');
          continue;
        }
        
        const words = paragraph.split(' ');
        let currentLine = '';
        
        for (const word of words) {
          const testLine = currentLine ? `${currentLine} ${word}` : word;
          const width = font.widthOfTextAtSize(testLine, fontSize);
          
          if (width > maxWidth && currentLine) {
            lines.push(currentLine);
            currentLine = word;
          } else {
            currentLine = testLine;
          }
        }
        if (currentLine) lines.push(currentLine);
      }

      // Render lines to pages
      let page = pdfDoc.addPage([pageWidth, pageHeight]);
      let y = pageHeight - margin;
      
      // Add title
      page.drawText(file.name.replace(/\.[^.]+$/, ''), {
        x: margin,
        y: y,
        size: 16,
        font: boldFont,
        color: rgb(0.1, 0.1, 0.1),
      });
      y -= 30;
      
      for (const line of lines) {
        if (y < margin + lineHeight) {
          page = pdfDoc.addPage([pageWidth, pageHeight]);
          y = pageHeight - margin;
        }
        
        if (line.trim()) {
          page.drawText(line, {
            x: margin,
            y: y,
            size: fontSize,
            font: font,
            color: rgb(0.15, 0.15, 0.15),
          });
        }
        y -= lineHeight;
      }

      const pdfBytes = await pdfDoc.save();
      const blob = new Blob([pdfBytes.buffer as ArrayBuffer], { type: 'application/pdf' });
      setPdfBlob(blob);
      toast.success("Document converted to PDF!");
    } catch (error) {
      console.error('Convert error:', error);
      toast.error("Failed to convert document");
    } finally {
      setIsProcessing(false);
    }
  };

  const downloadPdf = () => {
    if (!pdfBlob) return;
    const url = URL.createObjectURL(pdfBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${file?.name.replace(/\.[^.]+$/, '') || 'document'}.pdf`;
    link.click();
    URL.revokeObjectURL(url);
    toast.success("PDF downloaded!");
  };

  const clearFile = () => { setFile(null); setPdfBlob(null); };

  const faqs = [
    { question: "What file formats are supported?", answer: "The tool supports .txt (plain text) files with full text preservation, and .docx files with basic text extraction. For complex Word documents with images and formatting, desktop tools provide better results." },
    { question: "Will my formatting be preserved?", answer: "Text content is preserved and formatted into a clean PDF with proper pagination. Complex formatting like tables, images, and styles require desktop conversion tools." },
    { question: "Is my document data secure?", answer: "Yes! All processing happens locally in your browser. Your files never leave your device." },
    { question: "What's the output PDF quality?", answer: "The PDF is created at A4 size with clean Helvetica typography. Text is sharp and readable at any zoom level." }
  ];

  const howItWorks = [
    { step: 1, title: "Upload Document", description: "Select a Word document (.docx) or text file (.txt) from your device." },
    { step: 2, title: "Convert to PDF", description: "Click Convert and our tool will extract text and create a properly formatted PDF." },
    { step: 3, title: "Download PDF", description: "Download your PDF file instantly. It's ready for sharing or printing." }
  ];

  return (
    <ToolLayout
      title="Word to PDF"
      description="Convert Word documents and text files to professional PDF files. All processing happens in your browser."
      category="PDF Tools"
      categoryPath="/category/pdf"
      keywords={["word to pdf", "docx to pdf", "convert word", "pdf converter", "text to pdf"]}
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
                <p className="text-lg font-medium mb-2">Drop your document here or click to upload</p>
                <p className="text-sm text-muted-foreground">Supports .doc, .docx, and .txt files (max 50MB)</p>
                <input ref={fileInputRef} type="file" accept=".doc,.docx,.txt" onChange={handleFileChange} className="hidden" />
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
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-primary/20 rounded-lg"><FileText className="w-6 h-6 text-primary" /></div>
                  <span className="text-lg font-medium">DOCX/TXT</span>
                </div>
                <span className="text-muted-foreground">→</span>
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-destructive/20 rounded-lg"><FileText className="w-6 h-6 text-destructive" /></div>
                  <span className="text-lg font-medium">PDF</span>
                </div>
              </div>
              <Button onClick={handleConvert} disabled={!file || isProcessing} className="w-full">
                {isProcessing ? <><Loader2 className="w-4 h-4 animate-spin mr-2" /> Converting...</> : <><Download className="w-4 h-4 mr-2" /> Convert to PDF</>}
              </Button>
            </CardContent>
          </Card>
        )}

        {pdfBlob && (
          <div className="p-6 rounded-xl bg-primary/10 border border-primary/20 text-center">
            <FileText className="w-12 h-12 mx-auto text-primary mb-3" />
            <h3 className="text-lg font-semibold mb-2">Conversion Complete!</h3>
            <p className="text-sm text-muted-foreground mb-4">{(pdfBlob.size / 1024 / 1024).toFixed(2)} MB</p>
            <Button onClick={downloadPdf} className="btn-primary">
              <Download className="w-4 h-4 mr-2" /> Download PDF
            </Button>
          </div>
        )}
      </div>
    </ToolLayout>
  );
};

export default WordToPdf;
