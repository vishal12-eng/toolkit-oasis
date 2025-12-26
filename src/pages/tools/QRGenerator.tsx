import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Helmet } from "react-helmet-async";
import { toast } from "sonner";
import { QRCodeSVG } from "qrcode.react";
import { Download, Copy, RefreshCw } from "lucide-react";

const QRGenerator = () => {
  const [text, setText] = useState("");
  const [size, setSize] = useState(256);
  const [fgColor, setFgColor] = useState("#000000");
  const [bgColor, setBgColor] = useState("#ffffff");

  const downloadQR = () => {
    if (!text.trim()) {
      toast.error("Please enter text or URL first");
      return;
    }

    const svg = document.getElementById("qr-code");
    if (!svg) return;

    const svgData = new XMLSerializer().serializeToString(svg);
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    const img = new Image();
    
    canvas.width = size;
    canvas.height = size;

    img.onload = () => {
      ctx?.drawImage(img, 0, 0);
      const pngFile = canvas.toDataURL("image/png");
      const downloadLink = document.createElement("a");
      downloadLink.download = "qrcode.png";
      downloadLink.href = pngFile;
      downloadLink.click();
      toast.success("QR Code downloaded!");
    };

    img.src = "data:image/svg+xml;base64," + btoa(svgData);
  };

  const copySVG = async () => {
    if (!text.trim()) {
      toast.error("Please enter text or URL first");
      return;
    }

    const svg = document.getElementById("qr-code");
    if (!svg) return;

    const svgData = new XMLSerializer().serializeToString(svg);
    await navigator.clipboard.writeText(svgData);
    toast.success("SVG copied to clipboard!");
  };

  return (
    <>
      <Helmet>
        <title>QR Code Generator - Create QR Codes Free Online | ToolHub</title>
        <meta name="description" content="Generate QR codes for URLs, text, and more. Customize colors and download as PNG. Free online QR code generator." />
        <meta name="keywords" content="qr code generator, create qr code, qr maker, barcode generator, free qr" />
      </Helmet>
      <ToolLayout
        title="QR Code Generator"
        description="Create QR codes for URLs, text, and more"
        category="Generators"
        categoryPath="/category/generators"
        keywords={["qr code", "barcode", "generator"]}
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Input Side */}
          <div className="space-y-6">
            {/* Text Input */}
            <div>
              <label className="block text-sm font-medium mb-2">Text or URL</label>
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Enter text or URL to generate QR code..."
                className="input-field min-h-[120px] resize-y"
              />
            </div>

            {/* Size */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-medium">Size</label>
                <span className="text-sm text-muted-foreground">{size}px</span>
              </div>
              <input
                type="range"
                min={128}
                max={512}
                step={32}
                value={size}
                onChange={(e) => setSize(parseInt(e.target.value))}
                className="w-full h-2 bg-secondary rounded-lg appearance-none cursor-pointer accent-primary"
              />
            </div>

            {/* Colors */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Foreground Color</label>
                <div className="flex gap-2">
                  <input
                    type="color"
                    value={fgColor}
                    onChange={(e) => setFgColor(e.target.value)}
                    className="w-12 h-10 rounded cursor-pointer"
                  />
                  <input
                    type="text"
                    value={fgColor}
                    onChange={(e) => setFgColor(e.target.value)}
                    className="input-field flex-1 font-mono text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Background Color</label>
                <div className="flex gap-2">
                  <input
                    type="color"
                    value={bgColor}
                    onChange={(e) => setBgColor(e.target.value)}
                    className="w-12 h-10 rounded cursor-pointer"
                  />
                  <input
                    type="text"
                    value={bgColor}
                    onChange={(e) => setBgColor(e.target.value)}
                    className="input-field flex-1 font-mono text-sm"
                  />
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <button onClick={downloadQR} className="btn-primary flex-1">
                <Download className="w-4 h-4" />
                Download PNG
              </button>
              <button onClick={copySVG} className="btn-secondary">
                <Copy className="w-4 h-4" />
                Copy SVG
              </button>
            </div>
          </div>

          {/* Preview Side */}
          <div className="flex items-center justify-center">
            <div 
              className="p-8 bg-white rounded-2xl shadow-lg"
              style={{ backgroundColor: bgColor }}
            >
              {text.trim() ? (
                <QRCodeSVG
                  id="qr-code"
                  value={text}
                  size={size}
                  fgColor={fgColor}
                  bgColor={bgColor}
                  level="M"
                />
              ) : (
                <div 
                  className="flex items-center justify-center text-center text-muted-foreground"
                  style={{ width: size, height: size }}
                >
                  <p>Enter text or URL to generate QR code</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </ToolLayout>
    </>
  );
};

export default QRGenerator;
