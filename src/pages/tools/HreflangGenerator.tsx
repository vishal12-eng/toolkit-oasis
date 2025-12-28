import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Copy, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";

interface LanguageEntry {
  language: string;
  url: string;
}

const languages = [
  { code: "en", name: "English" },
  { code: "es", name: "Spanish" },
  { code: "fr", name: "French" },
  { code: "de", name: "German" },
  { code: "it", name: "Italian" },
  { code: "pt", name: "Portuguese" },
  { code: "ru", name: "Russian" },
  { code: "zh", name: "Chinese" },
  { code: "ja", name: "Japanese" },
  { code: "ko", name: "Korean" },
  { code: "ar", name: "Arabic" },
  { code: "hi", name: "Hindi" },
  { code: "nl", name: "Dutch" },
  { code: "pl", name: "Polish" },
  { code: "tr", name: "Turkish" },
  { code: "x-default", name: "Default/Fallback" },
];

const HreflangGenerator = () => {
  const [entries, setEntries] = useState<LanguageEntry[]>([
    { language: "en", url: "https://example.com/" },
    { language: "es", url: "https://example.com/es/" },
  ]);
  const [output, setOutput] = useState("");

  const addEntry = () => {
    setEntries([...entries, { language: "fr", url: "" }]);
  };

  const removeEntry = (index: number) => {
    setEntries(entries.filter((_, i) => i !== index));
  };

  const updateEntry = (index: number, field: keyof LanguageEntry, value: string) => {
    const newEntries = [...entries];
    newEntries[index][field] = value;
    setEntries(newEntries);
  };

  const generateTags = () => {
    let tags = "<!-- Hreflang Tags for International SEO -->\n";
    entries.forEach(entry => {
      tags += `<link rel="alternate" hreflang="${entry.language}" href="${entry.url}" />\n`;
    });
    setOutput(tags);
  };

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(output);
    toast.success("Copied to clipboard!");
  };

  return (
    <ToolLayout
      title="Hreflang Generator"
      description="Generate hreflang tags for international SEO and multilingual websites"
      category="SEO Tools"
      categoryPath="/category/seo"
      keywords={["hreflang", "international", "seo", "multilingual", "language"]}
    >
      <div className="space-y-6">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <label className="block text-sm font-medium">Language Versions</label>
            <Button size="sm" variant="outline" onClick={addEntry}>
              <Plus className="w-4 h-4 mr-2" />
              Add Language
            </Button>
          </div>

          {entries.map((entry, i) => (
            <div key={i} className="flex gap-3 items-start">
              <Select value={entry.language} onValueChange={(v) => updateEntry(i, 'language', v)}>
                <SelectTrigger className="w-40 bg-secondary">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {languages.map(lang => (
                    <SelectItem key={lang.code} value={lang.code}>{lang.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Input
                placeholder="https://example.com/page"
                value={entry.url}
                onChange={(e) => updateEntry(i, 'url', e.target.value)}
                className="flex-1 bg-secondary"
              />
              <Button size="icon" variant="ghost" onClick={() => removeEntry(i)}>
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          ))}
        </div>
        
        <Button onClick={generateTags} className="w-full">
          Generate Hreflang Tags
        </Button>

        {output && (
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-medium">Hreflang Tags</label>
              <Button size="sm" variant="ghost" onClick={copyToClipboard}>
                <Copy className="w-4 h-4 mr-2" />
                Copy
              </Button>
            </div>
            <Textarea
              value={output}
              readOnly
              rows={Math.min(entries.length + 2, 12)}
              className="bg-secondary font-mono text-sm"
            />
          </div>
        )}

        {/* Tips */}
        <div className="p-4 bg-secondary rounded-lg">
          <h4 className="font-medium mb-3">Hreflang Best Practices</h4>
          <ul className="text-sm text-muted-foreground space-y-2">
            <li>• Include hreflang tags on ALL language versions of a page</li>
            <li>• Always include a self-referencing hreflang</li>
            <li>• Use x-default for default or language selector pages</li>
            <li>• Ensure URLs are absolute, not relative</li>
            <li>• Use consistent language codes (ISO 639-1)</li>
          </ul>
        </div>
      </div>
    </ToolLayout>
  );
};

export default HreflangGenerator;
