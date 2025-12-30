import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { ExternalLink, Search, Globe } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const GoogleIndexChecker = () => {
  const [url, setUrl] = useState("");
  const [domain, setDomain] = useState("");

  const checkSinglePage = () => {
    if (!url) return;
    window.open(`https://www.google.com/search?q=site:${encodeURIComponent(url)}`, "_blank");
  };

  const checkEntireSite = () => {
    if (!domain) return;
    const cleanDomain = domain.replace(/^https?:\/\//, "").replace(/\/$/, "");
    window.open(`https://www.google.com/search?q=site:${encodeURIComponent(cleanDomain)}`, "_blank");
  };

  const checkCache = () => {
    if (!url) return;
    window.open(`https://webcache.googleusercontent.com/search?q=cache:${encodeURIComponent(url)}`, "_blank");
  };

  return (
    <>
      <Helmet>
        <title>Google Index Checker - Check Indexing Status | ToolBox Pro</title>
        <meta name="description" content="Check if your pages are indexed by Google. Quick links to search for site indexing status and cached versions." />
      </Helmet>
      <ToolLayout
        title="Google Index Checker"
        description="Quick links to check Google indexing status"
        category="SEO Tools"
        categoryPath="/category/seo"
        keywords={["google", "index", "search", "check"]}
      >
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Search className="h-5 w-5" />
                Check Single Page
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Page URL</Label>
                <Input
                  type="url"
                  placeholder="https://example.com/page"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                />
              </div>
              <div className="flex gap-2">
                <Button onClick={checkSinglePage} disabled={!url}>
                  <ExternalLink className="h-4 w-4 mr-2" />Check Index Status
                </Button>
                <Button variant="outline" onClick={checkCache} disabled={!url}>
                  View Cached Version
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="h-5 w-5" />
                Check Entire Domain
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Domain</Label>
                <Input
                  type="text"
                  placeholder="example.com"
                  value={domain}
                  onChange={(e) => setDomain(e.target.value)}
                />
              </div>
              <Button onClick={checkEntireSite} disabled={!domain}>
                <ExternalLink className="h-4 w-4 mr-2" />Check All Indexed Pages
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>How to Read Results</CardTitle>
            </CardHeader>
            <CardContent className="text-sm space-y-2">
              <p><strong>Page is indexed:</strong> You'll see the page in search results</p>
              <p><strong>Page not indexed:</strong> No results found for that specific URL</p>
              <p><strong>Site search:</strong> Shows approximate number of indexed pages for the domain</p>
              <p className="text-muted-foreground mt-4">
                Note: For more detailed indexing information, use Google Search Console.
              </p>
            </CardContent>
          </Card>
        </div>
      </ToolLayout>
    </>
  );
};

export default GoogleIndexChecker;
