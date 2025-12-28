import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Copy, Info } from "lucide-react";
import { toast } from "sonner";

const CanonicalTagGenerator = () => {
  const [canonicalUrl, setCanonicalUrl] = useState("");
  const [output, setOutput] = useState("");

  const generateTag = () => {
    if (!canonicalUrl) {
      toast.error("Please enter a URL");
      return;
    }
    setOutput(`<link rel="canonical" href="${canonicalUrl}" />`);
  };

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(output);
    toast.success("Copied to clipboard!");
  };

  return (
    <ToolLayout
      title="Canonical Tag Generator"
      description="Generate canonical link tags to prevent duplicate content issues"
      category="SEO Tools"
      categoryPath="/category/seo"
      keywords={["canonical", "tag", "duplicate content", "seo", "url"]}
    >
      <div className="space-y-6">
        <div className="p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg flex items-start gap-3">
          <Info className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
          <div className="text-sm">
            <p className="font-medium text-blue-500">What is a Canonical Tag?</p>
            <p className="text-muted-foreground mt-1">
              A canonical tag tells search engines which version of a URL is the "master" copy. 
              Use it when the same content is accessible via multiple URLs to prevent duplicate content issues.
            </p>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Canonical URL</label>
          <Input
            placeholder="https://example.com/preferred-page-url"
            value={canonicalUrl}
            onChange={(e) => setCanonicalUrl(e.target.value)}
            className="bg-secondary"
          />
          <p className="text-xs text-muted-foreground mt-1">
            Enter the preferred URL that should be indexed by search engines
          </p>
        </div>
        
        <Button onClick={generateTag} className="w-full">
          Generate Canonical Tag
        </Button>

        {output && (
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-medium">HTML Tag</label>
              <Button size="sm" variant="ghost" onClick={copyToClipboard}>
                <Copy className="w-4 h-4 mr-2" />
                Copy
              </Button>
            </div>
            <Textarea
              value={output}
              readOnly
              rows={2}
              className="bg-secondary font-mono text-sm"
            />
            <p className="text-xs text-muted-foreground mt-2">
              Add this tag inside the &lt;head&gt; section of your HTML
            </p>
          </div>
        )}

        {/* Use Cases */}
        <div className="p-4 bg-secondary rounded-lg">
          <h4 className="font-medium mb-3">When to Use Canonical Tags</h4>
          <ul className="text-sm text-muted-foreground space-y-2">
            <li>• Same content accessible via HTTP and HTTPS</li>
            <li>• URLs with and without trailing slashes</li>
            <li>• Product pages accessible through multiple category URLs</li>
            <li>• Print versions of pages</li>
            <li>• Pages with URL parameters (sorting, filtering)</li>
            <li>• Syndicated or cross-posted content</li>
          </ul>
        </div>
      </div>
    </ToolLayout>
  );
};

export default CanonicalTagGenerator;
