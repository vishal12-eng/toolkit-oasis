import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Copy } from "lucide-react";

const HashGenerator = () => {
  const [input, setInput] = useState("");
  const [hashes, setHashes] = useState<Record<string, string>>({});

  const generateHashes = async () => {
    if (!input) return;
    const encoder = new TextEncoder();
    const data = encoder.encode(input);
    
    const algorithms = ['SHA-1', 'SHA-256', 'SHA-384', 'SHA-512'];
    const results: Record<string, string> = {};
    
    for (const algo of algorithms) {
      const hashBuffer = await crypto.subtle.digest(algo, data);
      const hashArray = Array.from(new Uint8Array(hashBuffer));
      results[algo] = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    }
    
    setHashes(results);
  };

  const handleCopy = (value: string) => {
    navigator.clipboard.writeText(value);
    toast.success("Copied to clipboard!");
  };

  return (
    <>
      <Helmet>
        <title>Hash Generator - Generate SHA Hashes Online | ToolBox Pro</title>
        <meta name="description" content="Generate SHA-1, SHA-256, SHA-384, SHA-512 hashes from any text. Free online hash generator." />
      </Helmet>
      <ToolLayout
        title="Hash Generator"
        description="Generate MD5, SHA hashes"
        category="Developer Tools"
        categoryPath="/category/developer"
        keywords={["hash", "md5", "sha", "generate"]}
      >
        <div className="space-y-6">
          <div>
            <Label htmlFor="input" className="mb-2 block">Input Text</Label>
            <Textarea
              id="input"
              placeholder="Enter text to hash..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              rows={4}
            />
          </div>

          <Button onClick={generateHashes} disabled={!input}>Generate Hashes</Button>

          {Object.keys(hashes).length > 0 && (
            <div className="space-y-4">
              {Object.entries(hashes).map(([algo, hash]) => (
                <div key={algo}>
                  <div className="flex items-center justify-between mb-1">
                    <Label>{algo}</Label>
                    <Button variant="ghost" size="sm" onClick={() => handleCopy(hash)}>
                      <Copy className="w-4 h-4 mr-2" />Copy
                    </Button>
                  </div>
                  <div className="p-3 bg-secondary rounded-lg font-mono text-xs break-all">
                    {hash}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </ToolLayout>
    </>
  );
};

export default HashGenerator;
