import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { toast } from "sonner";
import { Copy, Download } from "lucide-react";

const RobotsTxtGenerator = () => {
  const [sitemapUrl, setSitemapUrl] = useState("");
  const [allowAll, setAllowAll] = useState(true);
  const [disallowPaths, setDisallowPaths] = useState("/admin/\n/private/");
  const [crawlDelay, setCrawlDelay] = useState("");

  const generate = (): string => {
    let content = "User-agent: *\n";
    
    if (allowAll) {
      content += "Allow: /\n";
    } else {
      content += "Disallow: /\n";
    }

    const paths = disallowPaths.split("\n").filter(p => p.trim());
    paths.forEach(path => {
      content += `Disallow: ${path.trim()}\n`;
    });

    if (crawlDelay) {
      content += `Crawl-delay: ${crawlDelay}\n`;
    }

    if (sitemapUrl) {
      content += `\nSitemap: ${sitemapUrl}\n`;
    }

    return content;
  };

  const output = generate();

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    toast.success("Copied to clipboard!");
  };

  const handleDownload = () => {
    const blob = new Blob([output], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'robots.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <Helmet>
        <title>Robots.txt Generator - Create Robots.txt Files | ToolBox Pro</title>
        <meta name="description" content="Generate robots.txt files for your website. Control how search engines crawl your site." />
      </Helmet>
      <ToolLayout
        title="Robots.txt Generator"
        description="Generate robots.txt files"
        category="SEO Tools"
        categoryPath="/category/seo"
        keywords={["robots", "txt", "seo", "crawl"]}
      >
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <Switch checked={allowAll} onCheckedChange={setAllowAll} id="allow" />
            <Label htmlFor="allow">Allow all crawling (recommended)</Label>
          </div>

          <div>
            <Label htmlFor="disallow" className="mb-2 block">Disallowed Paths (one per line)</Label>
            <Textarea
              id="disallow"
              value={disallowPaths}
              onChange={(e) => setDisallowPaths(e.target.value)}
              rows={4}
              placeholder="/admin/&#10;/private/&#10;/api/"
              className="font-mono"
            />
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="sitemap" className="mb-2 block">Sitemap URL</Label>
              <Input
                id="sitemap"
                value={sitemapUrl}
                onChange={(e) => setSitemapUrl(e.target.value)}
                placeholder="https://example.com/sitemap.xml"
              />
            </div>
            <div>
              <Label htmlFor="delay" className="mb-2 block">Crawl Delay (seconds, optional)</Label>
              <Input
                id="delay"
                type="number"
                value={crawlDelay}
                onChange={(e) => setCrawlDelay(e.target.value)}
                placeholder="10"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <Label>Generated robots.txt</Label>
              <div className="flex gap-2">
                <Button variant="ghost" size="sm" onClick={handleCopy}>
                  <Copy className="w-4 h-4 mr-2" />Copy
                </Button>
                <Button variant="ghost" size="sm" onClick={handleDownload}>
                  <Download className="w-4 h-4 mr-2" />Download
                </Button>
              </div>
            </div>
            <Textarea value={output} readOnly rows={10} className="font-mono bg-secondary" />
          </div>
        </div>
      </ToolLayout>
    </>
  );
};

export default RobotsTxtGenerator;
