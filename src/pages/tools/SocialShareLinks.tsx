import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Copy, ExternalLink } from "lucide-react";

const SocialShareLinks = () => {
  const [url, setUrl] = useState("");
  const [title, setTitle] = useState("");

  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  const shareLinks = [
    { name: "Facebook", link: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`, color: "bg-blue-600" },
    { name: "Twitter/X", link: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`, color: "bg-black" },
    { name: "LinkedIn", link: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`, color: "bg-blue-700" },
    { name: "Reddit", link: `https://reddit.com/submit?url=${encodedUrl}&title=${encodedTitle}`, color: "bg-orange-600" },
    { name: "Pinterest", link: `https://pinterest.com/pin/create/button/?url=${encodedUrl}&description=${encodedTitle}`, color: "bg-red-600" },
    { name: "WhatsApp", link: `https://api.whatsapp.com/send?text=${encodedTitle}%20${encodedUrl}`, color: "bg-green-500" },
    { name: "Telegram", link: `https://t.me/share/url?url=${encodedUrl}&text=${encodedTitle}`, color: "bg-sky-500" },
    { name: "Email", link: `mailto:?subject=${encodedTitle}&body=${encodedUrl}`, color: "bg-gray-600" },
  ];

  const copyLink = (link: string) => {
    navigator.clipboard.writeText(link);
    toast.success("Link copied to clipboard!");
  };

  return (
    <>
      <Helmet>
        <title>Social Share Link Generator - Create Share URLs</title>
        <meta name="description" content="Generate social media sharing links for Facebook, Twitter, LinkedIn, and more." />
      </Helmet>
      <ToolLayout
        title="Social Share Link Generator"
        description="Create sharing links for all major social platforms"
        category="Social Media Tools"
        categoryPath="/category/social"
      >
        <div className="space-y-6">
          <div className="grid gap-4">
            <div>
              <Label htmlFor="url">URL to Share</Label>
              <Input
                id="url"
                placeholder="https://example.com"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="title">Title/Text (optional)</Label>
              <Input
                id="title"
                placeholder="Check out this awesome page!"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>
          </div>
          
          <div className="grid sm:grid-cols-2 gap-4">
            {shareLinks.map((share) => (
              <Card key={share.name}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className={`px-3 py-1 rounded text-white text-sm ${share.color}`}>
                      {share.name}
                    </span>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => copyLink(share.link)}
                        disabled={!url}
                      >
                        <Copy className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => window.open(share.link, '_blank')}
                        disabled={!url}
                      >
                        <ExternalLink className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </ToolLayout>
    </>
  );
};

export default SocialShareLinks;
