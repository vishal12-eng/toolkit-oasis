import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { CheckCircle, XCircle, FileCode } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const XmlValidator = () => {
  const [input, setInput] = useState("");
  const [result, setResult] = useState<{ valid: boolean; message: string; details?: string[] } | null>(null);

  const validateXml = () => {
    if (!input.trim()) {
      toast.error("Please enter XML content");
      return;
    }

    try {
      const parser = new DOMParser();
      const doc = parser.parseFromString(input, "application/xml");
      const errors = doc.getElementsByTagName("parsererror");
      
      if (errors.length > 0) {
        setResult({
          valid: false,
          message: "Invalid XML",
          details: [errors[0].textContent || "Parse error occurred"]
        });
      } else {
        // Additional validation for sitemap
        const urlset = doc.getElementsByTagName("urlset");
        const sitemapindex = doc.getElementsByTagName("sitemapindex");
        const details: string[] = [];
        
        if (urlset.length > 0) {
          const urls = doc.getElementsByTagName("url");
          details.push(`Sitemap detected with ${urls.length} URL(s)`);
          
          for (let i = 0; i < Math.min(urls.length, 5); i++) {
            const loc = urls[i].getElementsByTagName("loc")[0];
            if (loc) {
              details.push(`  URL ${i + 1}: ${loc.textContent}`);
            }
          }
        } else if (sitemapindex.length > 0) {
          const sitemaps = doc.getElementsByTagName("sitemap");
          details.push(`Sitemap Index detected with ${sitemaps.length} sitemap(s)`);
        } else {
          details.push("Valid XML document (not a standard sitemap format)");
        }
        
        setResult({
          valid: true,
          message: "Valid XML",
          details
        });
      }
    } catch (error) {
      setResult({
        valid: false,
        message: "Invalid XML",
        details: [(error as Error).message]
      });
    }
  };

  const loadSample = () => {
    setInput(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://example.com/</loc>
    <lastmod>2024-01-01</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://example.com/about</loc>
    <lastmod>2024-01-01</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
</urlset>`);
    setResult(null);
  };

  return (
    <>
      <Helmet>
        <title>XML Sitemap Validator - Validate XML Structure | ToolBox Pro</title>
        <meta name="description" content="Validate XML sitemap structure and syntax. Check if your sitemap.xml is valid and properly formatted." />
      </Helmet>
      <ToolLayout
        title="XML Sitemap Validator"
        description="Validate XML sitemap structure and syntax"
        category="SEO Tools"
        categoryPath="/category/seo"
        keywords={["xml", "sitemap", "validate", "seo"]}
      >
        <div className="space-y-6">
          <div>
            <div className="flex items-center justify-between mb-2">
              <Label>XML Content</Label>
              <Button variant="outline" size="sm" onClick={loadSample}>
                <FileCode className="h-4 w-4 mr-2" />Load Sample
              </Button>
            </div>
            <Textarea
              placeholder="Paste your XML sitemap content here..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              rows={10}
              className="font-mono text-sm"
            />
          </div>
          
          <Button onClick={validateXml} className="w-full">Validate XML</Button>
          
          {result && (
            <Card className={result.valid ? "border-green-500" : "border-red-500"}>
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-3">
                  {result.valid ? (
                    <CheckCircle className="h-6 w-6 text-green-500" />
                  ) : (
                    <XCircle className="h-6 w-6 text-red-500" />
                  )}
                  <span className={`font-semibold text-lg ${result.valid ? "text-green-600" : "text-red-600"}`}>
                    {result.message}
                  </span>
                </div>
                {result.details && (
                  <div className="bg-muted p-3 rounded font-mono text-sm whitespace-pre-wrap">
                    {result.details.join("\n")}
                  </div>
                )}
              </CardContent>
            </Card>
          )}
        </div>
      </ToolLayout>
    </>
  );
};

export default XmlValidator;
