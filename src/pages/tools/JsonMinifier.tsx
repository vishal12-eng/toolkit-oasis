import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Copy, Minimize2 } from "lucide-react";
import { toast } from "sonner";

const JsonMinifier = () => {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [savings, setSavings] = useState(0);

  const minify = () => {
    if (!input.trim()) {
      toast.error("Please enter JSON to minify");
      return;
    }

    try {
      const parsed = JSON.parse(input);
      const minified = JSON.stringify(parsed);
      setOutput(minified);
      
      const saved = input.length - minified.length;
      setSavings(Math.round((saved / input.length) * 100));
      
      toast.success(`Minified! Saved ${saved} characters`);
    } catch {
      toast.error("Invalid JSON");
    }
  };

  const copy = () => {
    navigator.clipboard.writeText(output);
    toast.success("Copied!");
  };

  return (
    <ToolLayout
      title="JSON Minifier"
      description="Compress JSON by removing whitespace and line breaks"
      category="Developer Tools"
      categoryPath="/category/developer"
      keywords={["json minifier", "compress json", "minify json", "json compressor"]}
      faqs={[
        { question: "Why minify JSON?", answer: "Smaller file size means faster transfer over networks and reduced storage." },
        { question: "Is the data preserved?", answer: "Yes, only whitespace is removed. Data remains identical." }
      ]}
      howItWorks={[
        { step: 1, title: "Paste JSON", description: "Enter your formatted JSON" },
        { step: 2, title: "Minify", description: "Remove all unnecessary whitespace" },
        { step: 3, title: "Copy", description: "Use the compressed JSON" }
      ]}
    >
      <div className="space-y-6">
        <div>
          <Label>Input JSON</Label>
          <Textarea
            placeholder='{\n  "key": "value"\n}'
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="min-h-[200px] mt-2 font-mono text-sm"
          />
        </div>

        <Button onClick={minify}>
          <Minimize2 className="w-4 h-4 mr-2" />
          Minify JSON
        </Button>

        {output && (
          <div>
            <div className="flex justify-between items-center mb-2">
              <Label>Minified JSON</Label>
              <div className="flex items-center gap-4">
                <span className="text-sm text-muted-foreground">
                  {savings}% smaller
                </span>
                <Button variant="outline" size="sm" onClick={copy}>
                  <Copy className="w-4 h-4 mr-2" />
                  Copy
                </Button>
              </div>
            </div>
            <Textarea value={output} readOnly className="min-h-[100px] font-mono text-sm" />
          </div>
        )}
      </div>
    </ToolLayout>
  );
};

export default JsonMinifier;
