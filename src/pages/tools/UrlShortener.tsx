import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Copy, Link2 } from "lucide-react";
import { toast } from "sonner";

const UrlShortener = () => {
  const [url, setUrl] = useState("");
  const [shortCode, setShortCode] = useState("");

  const generateShortCode = () => {
    if (!url.trim()) {
      toast.error("Please enter a URL");
      return;
    }

    try {
      new URL(url);
    } catch {
      toast.error("Please enter a valid URL");
      return;
    }

    // Generate a random short code
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    let code = "";
    for (let i = 0; i < 6; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setShortCode(code);
    toast.success("Short URL generated!");
  };

  const copyShortUrl = () => {
    navigator.clipboard.writeText(`https://tnx.io/${shortCode}`);
    toast.success("Copied to clipboard!");
  };

  return (
    <ToolLayout
      title="URL Shortener"
      description="Generate short URL codes for your links"
      category="Developer Tools"
      categoryPath="/category/developer"
      keywords={["url shortener", "short link", "link shortener", "url generator"]}
      faqs={[
        { question: "Does this create real short links?", answer: "This generates codes. For real redirection, you'd need a URL shortening service." },
        { question: "How short are the codes?", answer: "Codes are 6 characters using letters and numbers." }
      ]}
      howItWorks={[
        { step: 1, title: "Enter URL", description: "Paste your long URL" },
        { step: 2, title: "Generate", description: "Create a short code" },
        { step: 3, title: "Use", description: "Copy and share the short link" }
      ]}
    >
      <div className="space-y-6">
        <div>
          <Label>Long URL</Label>
          <Input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://example.com/very/long/url/path"
            className="mt-2"
          />
        </div>

        <Button onClick={generateShortCode}>
          <Link2 className="w-4 h-4 mr-2" />
          Generate Short URL
        </Button>

        {shortCode && (
          <div className="p-6 bg-primary/10 rounded-lg">
            <p className="text-sm text-muted-foreground mb-2">Your Short URL</p>
            <div className="flex items-center gap-4">
              <code className="text-xl font-mono bg-background px-4 py-2 rounded flex-1">
                https://tnx.io/{shortCode}
              </code>
              <Button onClick={copyShortUrl}>
                <Copy className="w-4 h-4 mr-2" />
                Copy
              </Button>
            </div>
            <p className="text-xs text-muted-foreground mt-4">
              Note: This is a demo generator. For actual URL shortening with redirection, 
              use a service like bit.ly or create your own backend.
            </p>
          </div>
        )}

        <div className="p-4 bg-muted/50 rounded-lg">
          <h4 className="font-semibold mb-2">Original URL</h4>
          <p className="text-sm text-muted-foreground break-all">{url || "Enter a URL above"}</p>
        </div>
      </div>
    </ToolLayout>
  );
};

export default UrlShortener;
