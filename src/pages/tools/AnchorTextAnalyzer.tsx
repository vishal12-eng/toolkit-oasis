import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";
import { Link, Search, Copy } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface AnchorResult {
  text: string;
  href: string;
  type: string;
}

const AnchorTextAnalyzer = () => {
  const [html, setHtml] = useState("");
  const [anchors, setAnchors] = useState<AnchorResult[]>([]);
  const [stats, setStats] = useState<Record<string, number>>({});

  const categorizeAnchor = (text: string, href: string): string => {
    const lowerText = text.toLowerCase();
    if (!text.trim()) return "Empty";
    if (/^https?:\/\//.test(text) || text === href) return "Naked URL";
    if (/click here|read more|learn more|here|link/i.test(lowerText)) return "Generic";
    if (/^[a-z0-9]+$/i.test(text.replace(/\s/g, ""))) return "Branded";
    return "Keyword-rich";
  };

  const analyze = () => {
    if (!html.trim()) {
      toast.error("Please enter HTML content");
      return;
    }

    const parser = new DOMParser();
    const doc = parser.parseFromString(html, "text/html");
    const links = doc.querySelectorAll("a");

    const results: AnchorResult[] = [];
    const typeStats: Record<string, number> = {};

    links.forEach((link) => {
      const text = link.textContent?.trim() || "";
      const href = link.getAttribute("href") || "";
      const type = categorizeAnchor(text, href);

      results.push({ text, href, type });
      typeStats[type] = (typeStats[type] || 0) + 1;
    });

    setAnchors(results);
    setStats(typeStats);
  };

  const copyAnchors = () => {
    const text = anchors.map(a => `${a.text} -> ${a.href}`).join("\n");
    navigator.clipboard.writeText(text);
    toast.success("Copied to clipboard!");
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "Keyword-rich": return "bg-green-500/10 text-green-600 border-green-500/30";
      case "Branded": return "bg-blue-500/10 text-blue-600 border-blue-500/30";
      case "Generic": return "bg-yellow-500/10 text-yellow-600 border-yellow-500/30";
      case "Naked URL": return "bg-orange-500/10 text-orange-600 border-orange-500/30";
      case "Empty": return "bg-red-500/10 text-red-600 border-red-500/30";
      default: return "";
    }
  };

  return (
    <>
      <Helmet>
        <title>Anchor Text Analyzer - Analyze Link Anchor Texts | ToolBox Pro</title>
        <meta name="description" content="Analyze anchor text distribution in your HTML. Categorize anchors as keyword-rich, branded, generic, or naked URLs." />
      </Helmet>
      <ToolLayout
        title="Anchor Text Analyzer"
        description="Analyze anchor text distribution in HTML"
        category="SEO Tools"
        categoryPath="/category/seo"
        keywords={["anchor", "text", "links", "seo"]}
      >
        <div className="space-y-6">
          <div>
            <Label className="mb-2 block">HTML Content</Label>
            <Textarea
              placeholder='Paste your HTML with <a> tags...'
              value={html}
              onChange={(e) => setHtml(e.target.value)}
              rows={8}
              className="font-mono text-sm"
            />
          </div>

          <Button onClick={analyze} className="w-full">
            <Search className="h-4 w-4 mr-2" />Analyze Anchors
          </Button>

          {Object.keys(stats).length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Anchor Type Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {Object.entries(stats).map(([type, count]) => (
                    <Badge key={type} variant="outline" className={getTypeColor(type)}>
                      {type}: {count}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {anchors.length > 0 && (
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-4">
                  <Label className="flex items-center gap-2">
                    <Link className="h-4 w-4" />
                    Found {anchors.length} Link(s)
                  </Label>
                  <Button variant="outline" size="sm" onClick={copyAnchors}>
                    <Copy className="h-4 w-4 mr-2" />Copy All
                  </Button>
                </div>

                <div className="space-y-2 max-h-96 overflow-y-auto">
                  {anchors.map((a, i) => (
                    <div key={i} className="p-3 bg-muted rounded text-sm">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-medium">{a.text || "(empty)"}</span>
                        <Badge variant="outline" className={getTypeColor(a.type)}>{a.type}</Badge>
                      </div>
                      <span className="text-xs text-muted-foreground break-all">{a.href}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </ToolLayout>
    </>
  );
};

export default AnchorTextAnalyzer;
