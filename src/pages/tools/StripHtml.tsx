import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Copy } from "lucide-react";

const StripHtml = () => {
  const [input, setInput] = useState("");

  const stripHtml = (html: string): string => {
    const doc = new DOMParser().parseFromString(html, 'text/html');
    return doc.body.textContent || "";
  };

  const output = stripHtml(input);

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    toast.success("Copied to clipboard!");
  };

  return (
    <>
      <Helmet>
        <title>Strip HTML Tags - Remove HTML Online | ToolBox Pro</title>
        <meta name="description" content="Remove all HTML tags from text instantly. Extract plain text from HTML code with this free online tool." />
        <meta name="keywords" content="strip html, remove html tags, html to text, extract text from html" />
      </Helmet>
      <ToolLayout
        title="Strip HTML Tags"
        description="Remove HTML tags from text"
        category="Text Tools"
        categoryPath="/category/text"
        keywords={["html", "strip", "remove", "tags"]}
      >
        <div className="space-y-6">
          <div>
            <Label htmlFor="input" className="mb-2 block">HTML Input</Label>
            <Textarea
              id="input"
              placeholder="<p>Paste your <strong>HTML</strong> here...</p>"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              rows={8}
              className="font-mono text-sm"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <Label>Plain Text Output</Label>
              <Button variant="ghost" size="sm" onClick={handleCopy} disabled={!output}>
                <Copy className="w-4 h-4 mr-2" />
                Copy
              </Button>
            </div>
            <Textarea
              value={output}
              readOnly
              rows={8}
              className="font-mono bg-secondary"
              placeholder="Plain text will appear here..."
            />
          </div>
        </div>
      </ToolLayout>
    </>
  );
};

export default StripHtml;
