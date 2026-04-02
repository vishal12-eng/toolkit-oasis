import { useState, useEffect, useRef } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "sonner";
import { Download, Copy } from "lucide-react";

const BarcodeGenerator = () => {
  const [text, setText] = useState("");
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const code128Patterns: Record<string, string> = {
    " ": "11011001100", "!": "11001101100", '"': "11001100110",
    "#": "10010011000", "$": "10010001100", "%": "10001001100",
    "&": "10011001000", "'": "10011000100", "(": "10001100100",
    ")": "11001001000", "*": "11001000100", "+": "11000100100",
    ",": "10110011100", "-": "10011011100", ".": "10011001110",
    "/": "10111001100", "0": "10011101100", "1": "10011100110",
    "2": "11001110010", "3": "11001011100", "4": "11001001110",
    "5": "11011100100", "6": "11001110100", "7": "11101101110",
    "8": "11101001100", "9": "11100101100", ":": "11100100110",
    ";": "11101100100", "<": "11100110100", "=": "11100110010",
    ">": "11011011000", "?": "11011000110", "@": "11000110110",
    "A": "10100011000", "B": "10001011000", "C": "10001000110",
    "D": "10110001000", "E": "10001101000", "F": "10001100010",
    "G": "11010001000", "H": "11000101000", "I": "11000100010",
    "J": "10110111000", "K": "10110001110", "L": "10001101110",
    "M": "10111011000", "N": "10111000110", "O": "10001110110",
    "P": "11101110110", "Q": "11010001110", "R": "11000101110",
    "S": "11011101000", "T": "11011100010", "U": "11011101110",
    "V": "11101011000", "W": "11101000110", "X": "11100010110",
    "Y": "11101101000", "Z": "11101100010",
    "[": "11100010110", "\\": "11101101000", "]": "11101100010",
    "^": "11100011010", "_": "11101111010",
    "a": "10100110000", "b": "10100001100", "c": "10010110000",
    "d": "10010000110", "e": "10000101100", "f": "10000100110",
    "g": "10110010000", "h": "10110000100", "i": "10011010000",
    "j": "10011000010", "k": "10000110100", "l": "10000110010",
    "m": "11000010010", "n": "11001010000", "o": "11110111010",
    "p": "11000010100", "q": "10001111010", "r": "10100111100",
    "s": "10010111100", "t": "10010011110", "u": "10111100100",
    "v": "10011110100", "w": "10011110010", "x": "11110100100",
    "y": "11110010100", "z": "11110010010"
  };

  const generateBarcode = () => {
    if (!text || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const barWidth = 2;
    const height = 100;
    let barcodeString = "11010010000"; // Start Code B

    // Generate pattern for each character
    for (const char of text) {
      const pattern = code128Patterns[char];
      if (pattern) {
        barcodeString += pattern;
      }
    }

    barcodeString += "1100011101011"; // Stop pattern

    canvas.width = barcodeString.length * barWidth + 40;
    canvas.height = height + 30;

    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#000000";
    for (let i = 0; i < barcodeString.length; i++) {
      if (barcodeString[i] === "1") {
        ctx.fillRect(20 + i * barWidth, 10, barWidth, height);
      }
    }

    // Add text below barcode
    ctx.font = "14px monospace";
    ctx.textAlign = "center";
    ctx.fillText(text, canvas.width / 2, height + 25);
  };

  useEffect(() => {
    if (text) generateBarcode();
  }, [text]);

  const download = () => {
    if (!canvasRef.current) return;
    const link = document.createElement("a");
    link.download = `barcode-${text}.png`;
    link.href = canvasRef.current.toDataURL("image/png");
    link.click();
    toast.success("Barcode downloaded!");
  };

  const copyToClipboard = async () => {
    if (!canvasRef.current) return;
    try {
      const blob = await new Promise<Blob>((resolve) => 
        canvasRef.current!.toBlob((b) => resolve(b!), "image/png")
      );
      await navigator.clipboard.write([
        new ClipboardItem({ "image/png": blob })
      ]);
      toast.success("Copied to clipboard!");
    } catch {
      toast.error("Failed to copy");
    }
  };

  return (
    <>
      <Helmet>
        <title>Barcode Generator - Create Barcodes Online | Toolnix</title>
        <meta name="description" content="Generate Code 128 barcodes from text. Create scannable barcodes for products, inventory, and more." />
      </Helmet>
      <ToolLayout
        title="Barcode Generator"
        description="Generate Code 128 barcodes from text"
        category="Generators"
        categoryPath="/category/generators"
        keywords={["barcode", "generate", "product", "scan"]}
      >
        <div className="space-y-6">
          <div>
            <Label className="mb-2 block">Text to Encode</Label>
            <Input
              placeholder="Enter text for barcode..."
              value={text}
              onChange={(e) => setText(e.target.value)}
              maxLength={40}
            />
            <p className="text-xs text-muted-foreground mt-1">Supports alphanumeric characters, symbols, and lowercase</p>
          </div>

          {text && (
            <Card>
              <CardContent className="p-4">
                <Label className="mb-2 block">Generated Barcode</Label>
                <div className="flex justify-center mb-4">
                  <canvas ref={canvasRef} className="border rounded" />
                </div>
                <div className="flex gap-2 justify-center">
                  <Button onClick={download}>
                    <Download className="h-4 w-4 mr-2" />Download
                  </Button>
                  <Button variant="outline" onClick={copyToClipboard}>
                    <Copy className="h-4 w-4 mr-2" />Copy
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </ToolLayout>
    </>
  );
};

export default BarcodeGenerator;
