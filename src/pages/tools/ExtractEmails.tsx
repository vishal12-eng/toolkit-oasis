import { useState, useMemo } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { toast } from "sonner";
import { Copy } from "lucide-react";

const ExtractEmails = () => {
  const [input, setInput] = useState("");
  const [uniqueOnly, setUniqueOnly] = useState(true);

  const emails = useMemo(() => {
    const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;
    const matches = input.match(emailRegex) || [];
    
    if (uniqueOnly) {
      return [...new Set(matches.map(e => e.toLowerCase()))];
    }
    return matches;
  }, [input, uniqueOnly]);

  const output = emails.join("\n");

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    toast.success(`${emails.length} emails copied to clipboard!`);
  };

  return (
    <>
      <Helmet>
        <title>Email Extractor - Extract Emails from Text | ToolBox Pro</title>
        <meta name="description" content="Extract all email addresses from any text instantly. Free online email extractor tool." />
        <meta name="keywords" content="email extractor, extract emails, find emails, email finder" />
      </Helmet>
      <ToolLayout
        title="Email Extractor"
        description="Extract email addresses from text"
        category="Text Tools"
        categoryPath="/category/text"
        keywords={["email", "extract", "find", "text"]}
      >
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <Switch checked={uniqueOnly} onCheckedChange={setUniqueOnly} id="unique" />
            <Label htmlFor="unique">Unique emails only</Label>
          </div>

          <div>
            <Label htmlFor="input" className="mb-2 block">Input Text</Label>
            <Textarea
              id="input"
              placeholder="Paste text containing email addresses..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              rows={6}
            />
          </div>

          <div className="p-4 bg-secondary/50 rounded-lg">
            <p className="text-sm">
              Found <span className="font-medium text-primary">{emails.length}</span> email{emails.length !== 1 ? 's' : ''}
            </p>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <Label>Extracted Emails</Label>
              <Button variant="ghost" size="sm" onClick={handleCopy} disabled={!output}>
                <Copy className="w-4 h-4 mr-2" />
                Copy All
              </Button>
            </div>
            <Textarea
              value={output}
              readOnly
              rows={8}
              className="font-mono bg-secondary"
              placeholder="Extracted emails will appear here..."
            />
          </div>
        </div>
      </ToolLayout>
    </>
  );
};

export default ExtractEmails;
