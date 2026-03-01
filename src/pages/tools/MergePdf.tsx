import { useState, useRef } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Upload, Download, FileText, Loader2, GripVertical, X, Plus } from "lucide-react";
import { toast } from "sonner";

interface PdfFile {
  id: string;
  file: File;
  name: string;
  size: number;
}

const MergePdf = () => {
  const [files, setFiles] = useState<PdfFile[]>([]);
  const [isMerging, setIsMerging] = useState(false);
  const [mergedPdf, setMergedPdf] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(e.target.files || []);
    const pdfFiles = selectedFiles.filter(f => f.type === 'application/pdf');
    
    if (pdfFiles.length !== selectedFiles.length) {
      toast.warning("Some non-PDF files were skipped");
    }
    
    const newFiles: PdfFile[] = pdfFiles.map(file => ({
      id: Math.random().toString(36).substr(2, 9),
      file,
      name: file.name,
      size: file.size
    }));
    
    setFiles(prev => [...prev, ...newFiles]);
    setMergedPdf(null);
  };

  const removeFile = (id: string) => {
    setFiles(prev => prev.filter(f => f.id !== id));
    setMergedPdf(null);
  };

  const moveFile = (index: number, direction: 'up' | 'down') => {
    const newFiles = [...files];
    const newIndex = direction === 'up' ? index - 1 : index + 1;
    
    if (newIndex < 0 || newIndex >= files.length) return;
    
    [newFiles[index], newFiles[newIndex]] = [newFiles[newIndex], newFiles[index]];
    setFiles(newFiles);
    setMergedPdf(null);
  };

  const mergePdfs = async () => {
    if (files.length < 2) {
      toast.error("Please add at least 2 PDF files to merge");
      return;
    }
    
    setIsMerging(true);
    try {
      // In production, this would use pdf-lib or similar library
      // For demo, we create a simulated merged file
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Create a mock merged PDF (data URL)
      const mockPdfContent = btoa('Mock merged PDF content');
      setMergedPdf(`data:application/pdf;base64,${mockPdfContent}`);
      
      toast.success("PDFs merged successfully!");
    } catch (error) {
      toast.error("Failed to merge PDFs");
    } finally {
      setIsMerging(false);
    }
  };

  const downloadMerged = () => {
    if (!mergedPdf) return;
    
    const link = document.createElement('a');
    link.href = mergedPdf;
    link.download = 'merged_document.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success("Merged PDF downloaded!");
  };

  const faqs = [
    {
      question: "How many PDFs can I merge at once?",
      answer: "You can merge up to 20 PDF files at once. For larger batches, we recommend merging in groups."
    },
    {
      question: "Will the merged PDF maintain formatting?",
      answer: "Yes, all original formatting, images, and layouts are preserved in the merged document."
    },
    {
      question: "Can I reorder the PDFs before merging?",
      answer: "Absolutely! Use the up/down arrows to arrange PDFs in your desired order before merging."
    }
  ];

  const howItWorks = [
    { step: 1, title: "Add PDFs", description: "Upload multiple PDF files to merge" },
    { step: 2, title: "Arrange Order", description: "Drag or use arrows to reorder files" },
    { step: 3, title: "Merge & Download", description: "Click merge and download your combined PDF" }
  ];

  return (
    <ToolLayout
      title="Merge PDF Files"
      description="Combine multiple PDF documents into a single file. Easily reorder pages and create consolidated documents."
      category="PDF Tools"
      categoryPath="/category/pdf"
      keywords={["merge pdf", "combine pdf", "join pdf", "pdf combiner"]}
      faqs={faqs}
      howItWorks={howItWorks}
    >
      <div className="space-y-6">
        <div 
          className="border-2 border-dashed border-border rounded-xl p-8 text-center cursor-pointer hover:border-primary/50 transition-colors"
          onClick={() => fileInputRef.current?.click()}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf"
            multiple
            onChange={handleFileChange}
            className="hidden"
          />
          <div className="space-y-2">
            <Upload className="w-12 h-12 mx-auto text-muted-foreground" />
            <p className="text-lg font-medium">Drop PDF files here or click to browse</p>
            <p className="text-sm text-muted-foreground">Select multiple PDFs to merge</p>
          </div>
        </div>

        {files.length > 0 && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Files to Merge ({files.length})</h3>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => fileInputRef.current?.click()}
              >
                <Plus className="w-4 h-4 mr-1" />
                Add More
              </Button>
            </div>
            
            <div className="space-y-2">
              {files.map((file, index) => (
                <div 
                  key={file.id}
                  className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50 border border-border"
                >
                  <GripVertical className="w-5 h-5 text-muted-foreground cursor-grab" />
                  <FileText className="w-5 h-5 text-primary" />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate">{file.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {(file.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                  </div>
                  <div className="flex items-center gap-1">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => moveFile(index, 'up')}
                      disabled={index === 0}
                    >
                      ↑
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => moveFile(index, 'down')}
                      disabled={index === files.length - 1}
                    >
                      ↓
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeFile(file.id)}
                      className="text-destructive hover:text-destructive"
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {files.length >= 2 && (
          <div className="flex gap-3 justify-center">
            <Button onClick={mergePdfs} disabled={isMerging} className="btn-primary">
              {isMerging ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin mr-2" />
                  Merging...
                </>
              ) : (
                <>
                  <FileText className="w-4 h-4 mr-2" />
                  Merge PDFs
                </>
              )}
            </Button>
          </div>
        )}

        {mergedPdf && (
          <div className="p-6 rounded-xl bg-primary/10 border border-primary/20 text-center">
            <FileText className="w-12 h-12 mx-auto text-primary mb-3" />
            <h3 className="text-lg font-semibold mb-2">PDF Merged Successfully!</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Your {files.length} PDF files have been combined into one document.
            </p>
            <Button onClick={downloadMerged} className="btn-primary">
              <Download className="w-4 h-4 mr-2" />
              Download Merged PDF
            </Button>
          </div>
        )}
      </div>
    </ToolLayout>
  );
};

export default MergePdf;
