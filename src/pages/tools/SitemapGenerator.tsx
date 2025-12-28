import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Copy, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";

interface UrlEntry {
  loc: string;
  changefreq: string;
  priority: string;
}

const SitemapGenerator = () => {
  const [baseUrl, setBaseUrl] = useState("");
  const [urls, setUrls] = useState<UrlEntry[]>([
    { loc: "/", changefreq: "weekly", priority: "1.0" }
  ]);
  const [output, setOutput] = useState("");

  const addUrl = () => {
    setUrls([...urls, { loc: "/new-page", changefreq: "monthly", priority: "0.5" }]);
  };

  const removeUrl = (index: number) => {
    setUrls(urls.filter((_, i) => i !== index));
  };

  const updateUrl = (index: number, field: keyof UrlEntry, value: string) => {
    const newUrls = [...urls];
    newUrls[index][field] = value;
    setUrls(newUrls);
  };

  const generateSitemap = () => {
    const today = new Date().toISOString().split('T')[0];
    const base = baseUrl.replace(/\/$/, '');
    
    let xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`;

    urls.forEach(url => {
      xml += `
  <url>
    <loc>${base}${url.loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${url.changefreq}</changefreq>
    <priority>${url.priority}</priority>
  </url>`;
    });

    xml += `
</urlset>`;

    setOutput(xml);
  };

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(output);
    toast.success("Copied to clipboard!");
  };

  return (
    <ToolLayout
      title="Sitemap Generator"
      description="Generate XML sitemaps for better search engine indexing"
      category="SEO Tools"
      categoryPath="/category/seo"
      keywords={["sitemap", "xml", "seo", "google", "indexing"]}
    >
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium mb-2">Base URL</label>
          <Input
            placeholder="https://example.com"
            value={baseUrl}
            onChange={(e) => setBaseUrl(e.target.value)}
            className="bg-secondary"
          />
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <label className="block text-sm font-medium">URLs</label>
            <Button size="sm" variant="outline" onClick={addUrl}>
              <Plus className="w-4 h-4 mr-2" />
              Add URL
            </Button>
          </div>

          {urls.map((url, i) => (
            <div key={i} className="p-4 bg-secondary rounded-lg space-y-3">
              <div className="flex items-center gap-2">
                <Input
                  placeholder="/page-path"
                  value={url.loc}
                  onChange={(e) => updateUrl(i, 'loc', e.target.value)}
                  className="flex-1"
                />
                <Button size="icon" variant="ghost" onClick={() => removeUrl(i)}>
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <Select value={url.changefreq} onValueChange={(v) => updateUrl(i, 'changefreq', v)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Change Frequency" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="always">Always</SelectItem>
                    <SelectItem value="hourly">Hourly</SelectItem>
                    <SelectItem value="daily">Daily</SelectItem>
                    <SelectItem value="weekly">Weekly</SelectItem>
                    <SelectItem value="monthly">Monthly</SelectItem>
                    <SelectItem value="yearly">Yearly</SelectItem>
                    <SelectItem value="never">Never</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={url.priority} onValueChange={(v) => updateUrl(i, 'priority', v)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Priority" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1.0">1.0 (Highest)</SelectItem>
                    <SelectItem value="0.9">0.9</SelectItem>
                    <SelectItem value="0.8">0.8</SelectItem>
                    <SelectItem value="0.7">0.7</SelectItem>
                    <SelectItem value="0.6">0.6</SelectItem>
                    <SelectItem value="0.5">0.5 (Default)</SelectItem>
                    <SelectItem value="0.4">0.4</SelectItem>
                    <SelectItem value="0.3">0.3</SelectItem>
                    <SelectItem value="0.2">0.2</SelectItem>
                    <SelectItem value="0.1">0.1 (Lowest)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          ))}
        </div>
        
        <Button onClick={generateSitemap} className="w-full">
          Generate Sitemap
        </Button>

        {output && (
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-medium">sitemap.xml</label>
              <Button size="sm" variant="ghost" onClick={copyToClipboard}>
                <Copy className="w-4 h-4 mr-2" />
                Copy
              </Button>
            </div>
            <Textarea
              value={output}
              readOnly
              rows={15}
              className="bg-secondary font-mono text-sm"
            />
          </div>
        )}
      </div>
    </ToolLayout>
  );
};

export default SitemapGenerator;
