import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { ExternalLink, Smartphone, CheckCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const MobileFriendlyTest = () => {
  const [url, setUrl] = useState("");

  const openMobileTest = () => {
    if (!url) return;
    window.open(`https://search.google.com/test/mobile-friendly?url=${encodeURIComponent(url)}`, "_blank");
  };

  const openRichResults = () => {
    if (!url) return;
    window.open(`https://search.google.com/test/rich-results?url=${encodeURIComponent(url)}`, "_blank");
  };

  return (
    <>
      <Helmet>
        <title>Mobile-Friendly Test Link - Check Mobile Responsiveness | ToolBox Pro</title>
        <meta name="description" content="Quick link to Google's Mobile-Friendly Test. Check if your website is mobile-responsive and optimized for mobile users." />
      </Helmet>
      <ToolLayout
        title="Mobile-Friendly Test Link"
        description="Quick link to Google's Mobile-Friendly Test"
        category="SEO Tools"
        categoryPath="/category/seo"
        keywords={["mobile", "friendly", "responsive", "test"]}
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
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Smartphone className="h-5 w-5" />
                  Mobile-Friendly Test
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">
                  Test if your page is mobile-friendly and get improvement suggestions
                </p>
                <Button onClick={openMobileTest} disabled={!url} className="w-full">
                  <ExternalLink className="h-4 w-4 mr-2" />Open Mobile Test
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <CheckCircle className="h-5 w-5" />
                  Rich Results Test
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">
                  Test structured data and rich snippet eligibility
                </p>
                <Button onClick={openRichResults} disabled={!url} className="w-full">
                  <ExternalLink className="h-4 w-4 mr-2" />Open Rich Results Test
                </Button>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Mobile-Friendly Best Practices</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <p><strong>Responsive Design:</strong> Use CSS media queries to adapt to screen sizes</p>
              <p><strong>Viewport Meta Tag:</strong> Include proper viewport settings</p>
              <p><strong>Touch Targets:</strong> Buttons should be at least 48x48 pixels</p>
              <p><strong>Font Sizes:</strong> Use readable font sizes (16px+ for body text)</p>
              <p><strong>No Horizontal Scroll:</strong> Content should fit within viewport width</p>
              <p><strong>Fast Loading:</strong> Optimize images and minimize render-blocking resources</p>
            </CardContent>
          </Card>
        </div>
      </ToolLayout>
    </>
  );
};

export default MobileFriendlyTest;
