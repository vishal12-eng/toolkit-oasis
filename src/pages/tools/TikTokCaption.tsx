import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Copy, Sparkles } from "lucide-react";

const TikTokCaption = () => {
  const [caption, setCaption] = useState("");
  
  const maxLength = 2200;
  const remaining = maxLength - caption.length;

  const trendingHashtags = [
    "#fyp", "#foryou", "#viral", "#trending", "#tiktok",
    "#explore", "#foryoupage", "#fy", "#trend", "#viralvideo"
  ];

  const addHashtag = (tag: string) => {
    setCaption(prev => prev + " " + tag);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(caption);
    toast.success("Caption copied!");
  };

  return (
    <>
      <Helmet>
        <title>TikTok Caption Generator - Create Viral Captions</title>
        <meta name="description" content="Create engaging TikTok captions with trending hashtags. Optimize your videos for the FYP." />
      </Helmet>
      <ToolLayout
        title="TikTok Caption Generator"
        description="Create engaging captions for your TikTok videos"
        category="Social Media Tools"
        categoryPath="/category/social"
      >
        <div className="space-y-6">
          <div>
            <Label htmlFor="caption">Your Caption</Label>
            <Textarea
              id="caption"
              placeholder="Write your TikTok caption here..."
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              className="min-h-[150px]"
            />
            <p className={`text-sm mt-2 ${remaining < 0 ? 'text-destructive' : 'text-muted-foreground'}`}>
              {caption.length} / {maxLength} characters
            </p>
          </div>

          <Card>
            <CardContent className="p-4">
              <Label className="mb-2 block">
                <Sparkles className="h-4 w-4 inline mr-2" />
                Trending Hashtags
              </Label>
              <div className="flex flex-wrap gap-2">
                {trendingHashtags.map((tag) => (
                  <Button
                    key={tag}
                    variant="outline"
                    size="sm"
                    onClick={() => addHashtag(tag)}
                  >
                    {tag}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>

          <Button onClick={copyToClipboard}>
            <Copy className="h-4 w-4 mr-2" />
            Copy Caption
          </Button>

          <Card>
            <CardContent className="p-4">
              <Label className="mb-2 block">Caption Tips</Label>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Hook viewers in the first line</li>
                <li>• Use 3-5 relevant hashtags</li>
                <li>• Include a call to action</li>
                <li>• Add emojis for engagement</li>
                <li>• Keep it short and punchy</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </ToolLayout>
    </>
  );
};

export default TikTokCaption;
