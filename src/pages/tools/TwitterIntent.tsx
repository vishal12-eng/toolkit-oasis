import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Copy, ExternalLink } from "lucide-react";

const TwitterIntent = () => {
  const [tweetText, setTweetText] = useState("");
  const [url, setUrl] = useState("");
  const [hashtags, setHashtags] = useState("");
  const [via, setVia] = useState("");

  const generateUrl = () => {
    const params = new URLSearchParams();
    if (tweetText) params.set("text", tweetText);
    if (url) params.set("url", url);
    if (hashtags) params.set("hashtags", hashtags.replace(/#/g, "").replace(/\s/g, ""));
    if (via) params.set("via", via.replace("@", ""));
    
    return `https://twitter.com/intent/tweet?${params.toString()}`;
  };

  const intentUrl = generateUrl();

  const copyToClipboard = () => {
    navigator.clipboard.writeText(intentUrl);
    toast.success("URL copied to clipboard!");
  };

  return (
    <>
      <Helmet>
        <title>Twitter Intent Generator - Create Tweet Links</title>
        <meta name="description" content="Generate Twitter/X intent URLs for pre-filled tweets. Create shareable tweet links easily." />
      </Helmet>
      <ToolLayout
        title="Twitter Intent Generator"
        description="Create pre-filled tweet links for easy sharing"
        category="Social Media Tools"
        categoryPath="/category/social"
      >
        <div className="space-y-6">
          <div className="grid gap-4">
            <div>
              <Label htmlFor="text">Tweet Text</Label>
              <Textarea
                id="text"
                placeholder="Enter your tweet text..."
                value={tweetText}
                onChange={(e) => setTweetText(e.target.value)}
                className="min-h-[100px]"
              />
              <p className="text-sm text-muted-foreground mt-1">
                {tweetText.length} / 280 characters
              </p>
            </div>
            
            <div>
              <Label htmlFor="url">URL to Include (optional)</Label>
              <Input
                id="url"
                placeholder="https://example.com"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
              />
            </div>
            
            <div>
              <Label htmlFor="hashtags">Hashtags (comma separated)</Label>
              <Input
                id="hashtags"
                placeholder="coding, webdev, javascript"
                value={hashtags}
                onChange={(e) => setHashtags(e.target.value)}
              />
            </div>
            
            <div>
              <Label htmlFor="via">Via (Twitter handle)</Label>
              <Input
                id="via"
                placeholder="@username"
                value={via}
                onChange={(e) => setVia(e.target.value)}
              />
            </div>
          </div>

          <Card>
            <CardContent className="p-4">
              <Label className="mb-2 block">Generated Intent URL</Label>
              <code className="text-sm break-all block bg-muted p-3 rounded">
                {intentUrl}
              </code>
            </CardContent>
          </Card>

          <div className="flex gap-4">
            <Button onClick={copyToClipboard}>
              <Copy className="h-4 w-4 mr-2" />
              Copy URL
            </Button>
            <Button variant="outline" onClick={() => window.open(intentUrl, '_blank')}>
              <ExternalLink className="h-4 w-4 mr-2" />
              Test Tweet
            </Button>
          </div>
        </div>
      </ToolLayout>
    </>
  );
};

export default TwitterIntent;
