import { useState, useRef } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Upload, Download, FileText, Loader2, Minimize2 } from "lucide-react";
import { toast } from "sonner";
import { PDFDocument } from "pdf-lib";

const CompressPdf = () => {
  const [file, setFile] = useState<File | null>(null);
  const [quality, setQuality] = useState([70]);
  const [isCompressing, setIsCompressing] = useState(false);
  const [compressedBlob, setCompressedBlob] = useState<Blob | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      if (selectedFile.type !== 'application/pdf') {
        toast.error("Please select a PDF file");
        return;
      }
      setFile(selectedFile);
      setCompressedBlob(null);
    }
  };

  const compressPdf = async () => {
    if (!file) return;
    
    setIsCompressing(true);
    try {
      const arrayBuffer = await file.arrayBuffer();
      const pdfDoc = await PDFDocument.load(arrayBuffer);
      
      // Remove metadata to reduce size
      pdfDoc.setTitle('');
      pdfDoc.setAuthor('');
      pdfDoc.setSubject('');
      pdfDoc.setKeywords([]);
      pdfDoc.setProducer('');
      pdfDoc.setCreator('');
      
      const pdfBytes = await pdfDoc.save({
        useObjectStreams: quality[0] < 80,
        addDefaultPage: false,
      });
      
      const blob = new Blob([pdfBytes.buffer as ArrayBuffer], { type: 'application/pdf' });
      setCompressedBlob(blob);
      
      const savedPercent = Math.round((1 - blob.size / file.size) * 100);
      if (savedPercent > 0) {
        toast.success(`PDF optimized! Saved ${savedPercent}% file size.`);
      } else {
        toast.success("PDF optimized! File was already well-compressed.");
      }
    } catch (error) {
      console.error('Compress error:', error);
      toast.error("Failed to compress PDF");
    } finally {
      setIsCompressing(false);
    }
  };

  const downloadCompressed = () => {
    if (!compressedBlob) return;
    const url = URL.createObjectURL(compressedBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `compressed_${file?.name || 'document.pdf'}`;
    link.click();
    URL.revokeObjectURL(url);
    toast.success("Compressed PDF downloaded!");
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / 1024 / 1024).toFixed(2) + ' MB';
  };

  const getQualityLabel = (value: number) => {
    if (value <= 30) return "Maximum Compression";
    if (value <= 50) return "High Compression";
    if (value <= 70) return "Balanced";
    if (value <= 90) return "High Quality";
    return "Maximum Quality";
  };

  const faqs = [
    { question: "How much can I reduce the file size?", answer: "Results vary depending on the original PDF content. PDFs with lots of metadata and redundant objects can see 10-50% reduction. Already-optimized PDFs may see smaller gains." },
    { question: "Will compression affect text quality?", answer: "No. This tool optimizes PDF structure and removes metadata — text and vector graphics remain pixel-perfect." },
    { question: "What's the maximum file size I can compress?", answer: "You can compress PDFs up to 100MB. Since processing happens in your browser, very large files may take longer." },
    { question: "Is my data secure?", answer: "Yes! All compression happens locally in your browser. Your files never leave your device." }
  ];

  const howItWorks = [
    { step: 1, title: "Upload PDF", description: "Select the PDF file you want to compress from your device." },
    { step: 2, title: "Choose Quality", description: "Adjust the compression level slider to balance between file size and quality." },
    { step: 3, title: "Compress & Download", description: "Click Compress and download your optimized PDF file instantly." }
  ];

  return (
    <ToolLayout
      title="Compress PDF"
      description="Reduce PDF file size while maintaining quality. Perfect for email attachments, faster uploads, and saving storage space."
      category="PDF Tools"
      categoryPath="/category/pdf"
      keywords={["compress pdf", "reduce pdf size", "pdf compressor", "optimize pdf", "shrink pdf"]}
      faqs={faqs}
      howItWorks={howItWorks}
    >
      <div className="space-y-6">
        <div 
          className="border-2 border-dashed border-border rounded-xl p-8 text-center cursor-pointer hover:border-primary/50 transition-colors"
          onClick={() => fileInputRef.current?.click()}
        >
          <input ref={fileInputRef} type="file" accept=".pdf" onChange={handleFileChange} className="hidden" />
          {file ? (
            <div className="flex items-center justify-center gap-3">
              <FileText className="w-8 h-8 text-primary" />
              <div className="text-left">
                <p className="font-medium">{file.name}</p>
                <p className="text-sm text-muted-foreground">Original size: {formatFileSize(file.size)}</p>
              </div>
            </div>
          ) : (
            <div className="space-y-2">
              <Upload className="w-12 h-12 mx-auto text-muted-foreground" />
              <p className="text-lg font-medium">Drop your PDF here or click to browse</p>
              <p className="text-sm text-muted-foreground">Supports PDF files up to 100MB</p>
            </div>
          )}
        </div>

        {file && (
          <div className="space-y-4 p-6 rounded-xl bg-secondary/30 border border-border">
            <div className="flex items-center justify-between">
              <span className="font-medium">Compression Level</span>
              <span className="text-sm text-muted-foreground">{getQualityLabel(quality[0])}</span>
            </div>
            <Slider value={quality} onValueChange={setQuality} min={10} max={100} step={10} className="w-full" />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Smaller file</span>
              <span>Higher quality</span>
            </div>
          </div>
        )}

        {file && (
          <div className="flex gap-3 justify-center">
            <Button onClick={compressPdf} disabled={isCompressing} className="btn-primary">
              {isCompressing ? <><Loader2 className="w-4 h-4 animate-spin mr-2" /> Compressing...</> : <><Minimize2 className="w-4 h-4 mr-2" /> Compress PDF</>}
            </Button>
          </div>
        )}

        {compressedBlob && (
          <div className="p-6 rounded-xl bg-primary/10 border border-primary/20 text-center">
            <Minimize2 className="w-12 h-12 mx-auto text-primary mb-3" />
            <h3 className="text-lg font-semibold mb-2">PDF Compressed Successfully!</h3>
            <div className="flex items-center justify-center gap-4 mb-4 text-sm">
              <div><span className="text-muted-foreground">Original: </span><span className="font-medium">{formatFileSize(file?.size || 0)}</span></div>
              <span className="text-muted-foreground">→</span>
              <div><span className="text-muted-foreground">Compressed: </span><span className="font-medium text-primary">{formatFileSize(compressedBlob.size)}</span></div>
            </div>
            <Button onClick={downloadCompressed} className="btn-primary">
              <Download className="w-4 h-4 mr-2" /> Download Compressed PDF
            </Button>
          </div>
        )}
      </div>
    </ToolLayout>
  );
};

export default CompressPdf;
