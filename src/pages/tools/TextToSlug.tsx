import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Copy } from "lucide-react";

const TextToSlug = () => {
  const [input, setInput] = useState("");

  const generateSlug = (text: string): string => {
    return text
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, "")
      .replace(/[\s_-]+/g, "-")
      .replace(/^-+|-+$/g, "");
  };

  const output = generateSlug(input);

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    toast.success("Slug copied to clipboard!");
  };

  return (
    <>
      <Helmet>
        <title>Text to Slug Converter - URL-Friendly Slugs | ToolBox Pro</title>
        <meta name="description" content="Convert any text to URL-friendly slugs. Perfect for creating SEO-friendly URLs for your website." />
        <meta name="keywords" content="text to slug, slug generator, url slug, seo url, friendly url" />
      </Helmet>
      <ToolLayout
        title="Text to Slug"
        description="Convert text to URL-friendly slugs"
        category="Text Tools"
        categoryPath="/category/text"
        keywords={["slug", "url", "seo", "convert"]}
      >
        <div className="space-y-6">
          <div>
            <Label htmlFor="input" className="mb-2 block">Enter Text</Label>
            <Textarea
              id="input"
              placeholder="Enter text to convert to slug..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              rows={4}
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <Label>Generated Slug</Label>
              <Button variant="ghost" size="sm" onClick={handleCopy} disabled={!output}>
                <Copy className="w-4 h-4 mr-2" />
                Copy
              </Button>
            </div>
            <div className="p-4 bg-secondary rounded-lg font-mono text-sm break-all min-h-[60px]">
              {output || <span className="text-muted-foreground">Slug will appear here...</span>}
            </div>
          </div>

          <div className="text-sm text-muted-foreground">
            <p><strong>Tips:</strong></p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>Spaces and underscores are converted to hyphens</li>
              <li>Special characters are removed</li>
              <li>All text is converted to lowercase</li>
              <li>Perfect for SEO-friendly URLs</li>
            </ul>
          </div>
        </div>
      </ToolLayout>
    </>
  );
};

export default TextToSlug;
