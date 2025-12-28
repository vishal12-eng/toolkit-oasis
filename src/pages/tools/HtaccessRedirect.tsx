import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Copy, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";

interface RedirectEntry {
  type: string;
  from: string;
  to: string;
}

const HtaccessRedirect = () => {
  const [redirects, setRedirects] = useState<RedirectEntry[]>([
    { type: "301", from: "/old-page", to: "/new-page" }
  ]);
  const [output, setOutput] = useState("");

  const addRedirect = () => {
    setRedirects([...redirects, { type: "301", from: "", to: "" }]);
  };

  const removeRedirect = (index: number) => {
    setRedirects(redirects.filter((_, i) => i !== index));
  };

  const updateRedirect = (index: number, field: keyof RedirectEntry, value: string) => {
    const newRedirects = [...redirects];
    newRedirects[index][field] = value;
    setRedirects(newRedirects);
  };

  const generateRules = () => {
    let rules = "# Redirect Rules\nRewriteEngine On\n\n";
    
    redirects.forEach(redirect => {
      if (redirect.from && redirect.to) {
        rules += `# Redirect ${redirect.from} to ${redirect.to}\n`;
        rules += `Redirect ${redirect.type} ${redirect.from} ${redirect.to}\n\n`;
      }
    });
    
    setOutput(rules);
  };

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(output);
    toast.success("Copied to clipboard!");
  };

  return (
    <ToolLayout
      title="HTAccess Redirect Generator"
      description="Generate .htaccess redirect rules for Apache servers"
      category="SEO Tools"
      categoryPath="/category/seo"
      keywords={["htaccess", "redirect", "301", "302", "apache", "seo"]}
    >
      <div className="space-y-6">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <label className="block text-sm font-medium">Redirect Rules</label>
            <Button size="sm" variant="outline" onClick={addRedirect}>
              <Plus className="w-4 h-4 mr-2" />
              Add Redirect
            </Button>
          </div>

          {redirects.map((redirect, i) => (
            <div key={i} className="p-4 bg-secondary rounded-lg space-y-3">
              <div className="flex gap-3">
                <Select value={redirect.type} onValueChange={(v) => updateRedirect(i, 'type', v)}>
                  <SelectTrigger className="w-24">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="301">301 (Permanent)</SelectItem>
                    <SelectItem value="302">302 (Temporary)</SelectItem>
                    <SelectItem value="307">307 (Temporary)</SelectItem>
                  </SelectContent>
                </Select>
                <Button size="icon" variant="ghost" onClick={() => removeRedirect(i)} className="ml-auto">
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
              <div className="grid md:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-muted-foreground">From Path</label>
                  <Input
                    placeholder="/old-page"
                    value={redirect.from}
                    onChange={(e) => updateRedirect(i, 'from', e.target.value)}
                  />
                </div>
                <div>
                  <label className="text-xs text-muted-foreground">To URL</label>
                  <Input
                    placeholder="/new-page or https://..."
                    value={redirect.to}
                    onChange={(e) => updateRedirect(i, 'to', e.target.value)}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <Button onClick={generateRules} className="w-full">
          Generate .htaccess Rules
        </Button>

        {output && (
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-medium">.htaccess Code</label>
              <Button size="sm" variant="ghost" onClick={copyToClipboard}>
                <Copy className="w-4 h-4 mr-2" />
                Copy
              </Button>
            </div>
            <Textarea
              value={output}
              readOnly
              rows={10}
              className="bg-secondary font-mono text-sm"
            />
          </div>
        )}

        {/* Reference */}
        <div className="p-4 bg-secondary rounded-lg">
          <h4 className="font-medium mb-3">Redirect Types</h4>
          <ul className="text-sm text-muted-foreground space-y-2">
            <li><strong>301:</strong> Permanent redirect - use for moved content, passes SEO value</li>
            <li><strong>302:</strong> Temporary redirect - use for temporary moves</li>
            <li><strong>307:</strong> Temporary redirect - preserves request method</li>
          </ul>
        </div>
      </div>
    </ToolLayout>
  );
};

export default HtaccessRedirect;
