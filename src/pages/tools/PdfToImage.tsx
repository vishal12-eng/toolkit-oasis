import { useState, useRef } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Upload, Download, FileImage, Loader2, File } from "lucide-react";
import { toast } from "sonner";
import * as pdfjsLib from "pdfjs-dist";

pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;

const PdfToImage = () => {
  const [file, setFile] = useState<File | null>(null);
  const [images, setImages] = useState<string[]>([]);
  const [isConverting, setIsConverting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      if (selectedFile.type !== 'application/pdf') {
        toast.error("Please select a PDF file");
        return;
      }
      setFile(selectedFile);
      setImages([]);
    }
  };

  const convertToImages = async () => {
    if (!file) return;
    
    setIsConverting(true);
    try {
      const arrayBuffer = await file.arrayBuffer();
      const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
      const pageCount = pdf.numPages;
      const renderedImages: string[] = [];
      
      for (let i = 1; i <= pageCount; i++) {
        const page = await pdf.getPage(i);
        const scale = 2; // 2x for high quality
        const viewport = page.getViewport({ scale });
        
        const canvas = document.createElement('canvas');
        canvas.width = viewport.width;
        canvas.height = viewport.height;
        const ctx = canvas.getContext('2d');
        
        if (ctx) {
          // White background
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          
          await page.render({
            canvasContext: ctx,
            viewport: viewport,
          }).promise;
          
          renderedImages.push(canvas.toDataURL('image/png'));
        }
      }
      
      setImages(renderedImages);
      toast.success(`Converted ${pageCount} pages to images!`);
    } catch (error) {
      console.error('Conversion error:', error);
      toast.error("Failed to convert PDF");
    } finally {
      setIsConverting(false);
    }
  };

  const downloadImage = (imageUrl: string, index: number) => {
    const link = document.createElement('a');
    link.href = imageUrl;
    link.download = `${file?.name.replace('.pdf', '')}_page_${index + 1}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const downloadAll = () => {
    images.forEach((img, index) => {
      setTimeout(() => downloadImage(img, index), index * 200);
    });
    toast.success(`Downloading ${images.length} images...`);
  };

  const faqs = [
    { question: "What image format are pages exported as?", answer: "Pages are exported as high-quality PNG images with lossless compression." },
    { question: "Is there a page limit?", answer: "No hard limit. Very large documents (50+ pages) may take longer since everything runs in your browser." },
    { question: "What resolution are the output images?", answer: "Images are rendered at 2x scale for crisp quality, approximately 150 DPI." },
    { question: "Is my PDF data secure?", answer: "All processing happens directly in your browser. Your PDF files never leave your device." },
    { question: "Can I convert password-protected PDFs?", answer: "Use our PDF Unlock tool first to remove protection, then convert to images." },
  ];

  const howItWorks = [
    { step: 1, title: "Upload Your PDF File", description: "Click or drag and drop your PDF document. Supports files up to 50MB." },
    { step: 2, title: "Convert to Images", description: "Each page is rendered as a high-quality PNG image with full content." },
    { step: 3, title: "Download Your Images", description: "Download individual pages or all at once in PNG format." },
  ];

  return (
    <ToolLayout
      title="PDF to Image Converter"
      description="Convert PDF pages to high-quality PNG images instantly. Perfect for presentations, social media, or document sharing."
      category="PDF Tools"
      categoryPath="/category/pdf"
      keywords={["pdf to image", "pdf to png", "convert pdf", "pdf converter", "pdf to jpg", "extract images from pdf"]}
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
              <File className="w-8 h-8 text-primary" />
              <div className="text-left">
                <p className="font-medium">{file.name}</p>
                <p className="text-sm text-muted-foreground">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
              </div>
            </div>
          ) : (
            <div className="space-y-2">
              <Upload className="w-12 h-12 mx-auto text-muted-foreground" />
              <p className="text-lg font-medium">Drop your PDF here or click to browse</p>
              <p className="text-sm text-muted-foreground">Supports PDF files up to 50MB</p>
            </div>
          )}
        </div>

        {file && (
          <div className="flex gap-3 justify-center">
            <Button onClick={convertToImages} disabled={isConverting} className="btn-primary">
              {isConverting ? (
                <><Loader2 className="w-4 h-4 animate-spin mr-2" /> Converting...</>
              ) : (
                <><FileImage className="w-4 h-4 mr-2" /> Convert to Images</>
              )}
            </Button>
          </div>
        )}

        {images.length > 0 && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Converted Pages ({images.length})</h3>
              <Button onClick={downloadAll} variant="outline">
                <Download className="w-4 h-4 mr-2" /> Download All
              </Button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {images.map((img, index) => (
                <div key={index} className="relative group rounded-lg overflow-hidden border border-border">
                  <img src={img} alt={`Page ${index + 1}`} className="w-full" />
                  <div className="absolute inset-0 bg-background/80 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Button size="sm" onClick={() => downloadImage(img, index)}>
                      <Download className="w-4 h-4 mr-1" /> Page {index + 1}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </ToolLayout>
  );
};

export default PdfToImage;
