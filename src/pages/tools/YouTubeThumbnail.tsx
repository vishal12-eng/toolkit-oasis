import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Download, ExternalLink } from "lucide-react";

const YouTubeThumbnail = () => {
  const [videoUrl, setVideoUrl] = useState("");
  const [videoId, setVideoId] = useState("");

  const extractVideoId = (url: string) => {
    const patterns = [
      /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/,
      /^([a-zA-Z0-9_-]{11})$/,
    ];

    for (const pattern of patterns) {
      const match = url.match(pattern);
      if (match) return match[1];
    }
    return null;
  };

  const handleSubmit = () => {
    const id = extractVideoId(videoUrl);
    if (id) {
      setVideoId(id);
    } else {
      toast.error("Invalid YouTube URL");
    }
  };

  const thumbnailSizes = [
    { name: "Maximum Resolution", quality: "maxresdefault", size: "1280x720" },
    { name: "Standard Definition", quality: "sddefault", size: "640x480" },
    { name: "High Quality", quality: "hqdefault", size: "480x360" },
    { name: "Medium Quality", quality: "mqdefault", size: "320x180" },
    { name: "Default", quality: "default", size: "120x90" },
  ];

  return (
    <>
      <Helmet>
        <title>YouTube Thumbnail Downloader - Save Video Thumbnails</title>
        <meta name="description" content="Download YouTube video thumbnails in all available resolutions. Get high-quality thumbnail images." />
      </Helmet>
      <ToolLayout
        title="YouTube Thumbnail Downloader"
        description="Download thumbnails from any YouTube video"
        category="Social Media Tools"
        categoryPath="/category/social"
      >
        <div className="space-y-6">
          <div className="flex gap-4">
            <div className="flex-1">
              <Label htmlFor="url">YouTube Video URL</Label>
              <Input
                id="url"
                placeholder="https://www.youtube.com/watch?v=..."
                value={videoUrl}
                onChange={(e) => setVideoUrl(e.target.value)}
              />
            </div>
            <div className="self-end">
              <Button onClick={handleSubmit}>Get Thumbnails</Button>
            </div>
          </div>

          {videoId && (
            <div className="space-y-4">
              <Card>
                <CardContent className="p-4">
                  <img
                    src={`https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`}
                    alt="Video thumbnail"
                    className="w-full rounded-lg"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
                    }}
                  />
                </CardContent>
              </Card>

              <div className="grid gap-4">
                {thumbnailSizes.map((thumb) => (
                  <Card key={thumb.quality}>
                    <CardContent className="p-4 flex items-center justify-between">
                      <div>
                        <p className="font-medium">{thumb.name}</p>
                        <p className="text-sm text-muted-foreground">{thumb.size}</p>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => window.open(`https://img.youtube.com/vi/${videoId}/${thumb.quality}.jpg`, '_blank')}
                        >
                          <ExternalLink className="h-4 w-4 mr-2" />
                          View
                        </Button>
                        <Button
                          size="sm"
                          asChild
                        >
                          <a
                            href={`https://img.youtube.com/vi/${videoId}/${thumb.quality}.jpg`}
                            download={`thumbnail-${videoId}-${thumb.quality}.jpg`}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <Download className="h-4 w-4 mr-2" />
                            Download
                          </a>
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </div>
      </ToolLayout>
    </>
  );
};

export default YouTubeThumbnail;
