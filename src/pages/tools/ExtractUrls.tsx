import { useState, useMemo } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { toast } from "sonner";
import { Copy } from "lucide-react";

const ExtractUrls = () => {
  const [input, setInput] = useState("");
  const [uniqueOnly, setUniqueOnly] = useState(true);

  const urls = useMemo(() => {
    const urlRegex = /https?:\/\/[^\s<>"{}|\\^`\[\]]+/gi;
    const matches = input.match(urlRegex) || [];
    
    if (uniqueOnly) {
      return [...new Set(matches)];
    }
    return matches;
  }, [input, uniqueOnly]);

  const output = urls.join("\n");

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    toast.success(`${urls.length} URLs copied to clipboard!`);
  };

  return (
    <>
      <Helmet>
        <title>URL Extractor - Extract URLs from Text | ToolBox Pro</title>
        <meta name="description" content="Extract all URLs and links from any text instantly. Free online URL extractor tool." />
        <meta name="keywords" content="url extractor, extract links, find urls, link finder" />
      </Helmet>
      <ToolLayout
        title="URL Extractor"
        description="Extract URLs from text"
        category="Text Tools"
        categoryPath="/category/text"
        keywords={["url", "link", "extract", "find"]}
      >
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <Switch checked={uniqueOnly} onCheckedChange={setUniqueOnly} id="unique" />
            <Label htmlFor="unique">Unique URLs only</Label>
          </div>

          <div>
            <Label htmlFor="input" className="mb-2 block">Input Text</Label>
            <Textarea
              id="input"
              placeholder="Paste text containing URLs..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              rows={6}
            />
          </div>

          <div className="p-4 bg-secondary/50 rounded-lg">
            <p className="text-sm">
              Found <span className="font-medium text-primary">{urls.length}</span> URL{urls.length !== 1 ? 's' : ''}
            </p>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <Label>Extracted URLs</Label>
              <Button variant="ghost" size="sm" onClick={handleCopy} disabled={!output}>
                <Copy className="w-4 h-4 mr-2" />
                Copy All
              </Button>
            </div>
            <Textarea
              value={output}
              readOnly
              rows={8}
              className="font-mono bg-secondary text-sm"
              placeholder="Extracted URLs will appear here..."
            />
          </div>
        </div>
      </ToolLayout>
    </>
  );
};

export default ExtractUrls;
