import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "sonner";
import { Copy, Code } from "lucide-react";

const SvgToCss = () => {
  const [svg, setSvg] = useState("");

  const encodeSvg = (svgString: string): string => {
    return svgString
      .replace(/\s+/g, " ")
      .replace(/"/g, "'")
      .replace(/%/g, "%25")
      .replace(/#/g, "%23")
      .replace(/{/g, "%7B")
      .replace(/}/g, "%7D")
      .replace(/</g, "%3C")
      .replace(/>/g, "%3E");
  };

  const cssOutput = svg ? `background-image: url("data:image/svg+xml,${encodeSvg(svg.trim())}");` : "";
  const base64Output = svg ? `background-image: url("data:image/svg+xml;base64,${btoa(svg.trim())}");` : "";

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    toast.success(`${label} copied!`);
  };

  const loadSample = () => {
    setSvg(`<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100">
  <circle cx="50" cy="50" r="40" fill="#3b82f6" />
  <path d="M30 50 L45 65 L70 40" stroke="white" stroke-width="6" fill="none" />
</svg>`);
  };

  return (
    <>
      <Helmet>
        <title>SVG to CSS Background Converter | ToolBox Pro</title>
        <meta name="description" content="Convert SVG images to CSS background data URIs. Inline SVG in CSS without external files." />
      </Helmet>
      <ToolLayout
        title="SVG to CSS Background"
        description="Convert SVG to CSS background data URI"
        category="Image Tools"
        categoryPath="/category/image"
        keywords={["svg", "css", "background", "convert"]}
      >
        <div className="space-y-6">
          <div>
            <div className="flex items-center justify-between mb-2">
              <Label>SVG Code</Label>
              <Button variant="outline" size="sm" onClick={loadSample}>
                <Code className="h-4 w-4 mr-2" />Load Sample
              </Button>
            </div>
            <Textarea
              placeholder="Paste your SVG code here..."
              value={svg}
              onChange={(e) => setSvg(e.target.value)}
              rows={8}
              className="font-mono text-sm"
            />
          </div>

          {svg && (
            <>
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <Label>URL Encoded (smaller)</Label>
                    <Button variant="outline" size="sm" onClick={() => handleCopy(cssOutput, "CSS")}>
                      <Copy className="h-4 w-4 mr-2" />Copy
                    </Button>
                  </div>
                  <Textarea value={cssOutput} readOnly rows={3} className="font-mono text-sm" />
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <Label>Base64 Encoded</Label>
                    <Button variant="outline" size="sm" onClick={() => handleCopy(base64Output, "Base64 CSS")}>
                      <Copy className="h-4 w-4 mr-2" />Copy
                    </Button>
                  </div>
                  <Textarea value={base64Output} readOnly rows={3} className="font-mono text-sm" />
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <Label className="mb-2 block">Preview</Label>
                  <div 
                    className="w-32 h-32 mx-auto rounded border"
                    style={{ backgroundImage: `url("data:image/svg+xml,${encodeSvg(svg.trim())}")`, backgroundSize: "contain", backgroundRepeat: "no-repeat", backgroundPosition: "center" }}
                  />
                </CardContent>
              </Card>
            </>
          )}
        </div>
      </ToolLayout>
    </>
  );
};

export default SvgToCss;
