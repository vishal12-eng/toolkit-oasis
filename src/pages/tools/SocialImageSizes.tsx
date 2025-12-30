import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const SocialImageSizes = () => {
  const platforms = [
    {
      name: "Instagram",
      sizes: [
        { type: "Profile Photo", dimensions: "320 x 320", ratio: "1:1" },
        { type: "Square Post", dimensions: "1080 x 1080", ratio: "1:1" },
        { type: "Portrait Post", dimensions: "1080 x 1350", ratio: "4:5" },
        { type: "Landscape Post", dimensions: "1080 x 566", ratio: "1.91:1" },
        { type: "Story/Reel", dimensions: "1080 x 1920", ratio: "9:16" },
      ],
    },
    {
      name: "Facebook",
      sizes: [
        { type: "Profile Photo", dimensions: "180 x 180", ratio: "1:1" },
        { type: "Cover Photo", dimensions: "851 x 315", ratio: "2.7:1" },
        { type: "Shared Image", dimensions: "1200 x 630", ratio: "1.91:1" },
        { type: "Story", dimensions: "1080 x 1920", ratio: "9:16" },
        { type: "Event Cover", dimensions: "1920 x 1080", ratio: "16:9" },
      ],
    },
    {
      name: "Twitter/X",
      sizes: [
        { type: "Profile Photo", dimensions: "400 x 400", ratio: "1:1" },
        { type: "Header Photo", dimensions: "1500 x 500", ratio: "3:1" },
        { type: "In-Stream Photo", dimensions: "1600 x 900", ratio: "16:9" },
        { type: "Card Image", dimensions: "800 x 418", ratio: "1.91:1" },
      ],
    },
    {
      name: "LinkedIn",
      sizes: [
        { type: "Profile Photo", dimensions: "400 x 400", ratio: "1:1" },
        { type: "Background Image", dimensions: "1584 x 396", ratio: "4:1" },
        { type: "Shared Image", dimensions: "1200 x 627", ratio: "1.91:1" },
        { type: "Company Logo", dimensions: "300 x 300", ratio: "1:1" },
      ],
    },
    {
      name: "YouTube",
      sizes: [
        { type: "Channel Icon", dimensions: "800 x 800", ratio: "1:1" },
        { type: "Channel Banner", dimensions: "2560 x 1440", ratio: "16:9" },
        { type: "Thumbnail", dimensions: "1280 x 720", ratio: "16:9" },
        { type: "Video Upload", dimensions: "1920 x 1080", ratio: "16:9" },
      ],
    },
    {
      name: "TikTok",
      sizes: [
        { type: "Profile Photo", dimensions: "200 x 200", ratio: "1:1" },
        { type: "Video", dimensions: "1080 x 1920", ratio: "9:16" },
      ],
    },
    {
      name: "Pinterest",
      sizes: [
        { type: "Profile Photo", dimensions: "165 x 165", ratio: "1:1" },
        { type: "Pin Image", dimensions: "1000 x 1500", ratio: "2:3" },
        { type: "Board Cover", dimensions: "222 x 150", ratio: "3:2" },
      ],
    },
  ];

  return (
    <>
      <Helmet>
        <title>Social Media Image Size Guide - All Platforms 2024</title>
        <meta name="description" content="Complete guide to social media image sizes for Instagram, Facebook, Twitter, LinkedIn, YouTube, TikTok, and Pinterest." />
      </Helmet>
      <ToolLayout
        title="Social Media Image Size Guide"
        description="Reference for optimal image dimensions across all platforms"
        category="Social Media Tools"
        categoryPath="/category/social"
      >
        <div className="grid gap-6">
          {platforms.map((platform) => (
            <Card key={platform.name}>
              <CardHeader>
                <CardTitle>{platform.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {platform.sizes.map((size) => (
                    <div key={size.type} className="bg-muted p-4 rounded-lg">
                      <p className="font-medium">{size.type}</p>
                      <p className="text-lg font-mono">{size.dimensions}</p>
                      <Badge variant="secondary" className="mt-2">{size.ratio}</Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </ToolLayout>
    </>
  );
};

export default SocialImageSizes;
