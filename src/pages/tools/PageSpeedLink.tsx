import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { ExternalLink, Zap, Smartphone, Monitor } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const PageSpeedLink = () => {
  const [url, setUrl] = useState("");

  const getPageSpeedUrl = (strategy: "mobile" | "desktop") => {
    const encodedUrl = encodeURIComponent(url);
    return `https://pagespeed.web.dev/analysis?url=${encodedUrl}&form_factor=${strategy}`;
  };

  const openPageSpeed = (strategy: "mobile" | "desktop") => {
    if (!url) return;
    window.open(getPageSpeedUrl(strategy), "_blank");
  };

  return (
    <>
      <Helmet>
        <title>PageSpeed Insights Link - Test Page Performance | ToolBox Pro</title>
        <meta name="description" content="Quick link to Google PageSpeed Insights. Test your website's performance, Core Web Vitals, and get optimization suggestions." />
      </Helmet>
      <ToolLayout
        title="PageSpeed Insights Link"
        description="Quick link to Google PageSpeed Insights for performance testing"
        category="SEO Tools"
        categoryPath="/category/seo"
        keywords={["pagespeed", "performance", "speed", "test"]}
      >
        <div className="space-y-6">
          <div>
            <Label htmlFor="url" className="mb-2 block">Website URL</Label>
            <Input
              id="url"
              type="url"
              placeholder="https://example.com"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <Card className="cursor-pointer hover:border-primary transition-colors" onClick={() => openPageSpeed("mobile")}>
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Smartphone className="h-5 w-5" />
                  Mobile Test
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">
                  Test mobile performance and Core Web Vitals
                </p>
                <Button disabled={!url} className="w-full">
                  <ExternalLink className="h-4 w-4 mr-2" />Open Mobile Test
                </Button>
              </CardContent>
            </Card>

            <Card className="cursor-pointer hover:border-primary transition-colors" onClick={() => openPageSpeed("desktop")}>
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Monitor className="h-5 w-5" />
                  Desktop Test
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">
                  Test desktop performance and Core Web Vitals
                </p>
                <Button disabled={!url} className="w-full">
                  <ExternalLink className="h-4 w-4 mr-2" />Open Desktop Test
                </Button>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="h-5 w-5" />
                What PageSpeed Insights Measures
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <p><strong>Performance Score:</strong> Overall score from 0-100 based on lab data</p>
              <p><strong>First Contentful Paint (FCP):</strong> Time until first content is visible</p>
              <p><strong>Largest Contentful Paint (LCP):</strong> Time until largest content is visible</p>
              <p><strong>Total Blocking Time (TBT):</strong> Time the main thread was blocked</p>
              <p><strong>Cumulative Layout Shift (CLS):</strong> Measures visual stability</p>
              <p><strong>Speed Index:</strong> How quickly content is visually displayed</p>
            </CardContent>
          </Card>
        </div>
      </ToolLayout>
    </>
  );
};

export default PageSpeedLink;
