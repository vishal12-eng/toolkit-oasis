import { useState, useMemo } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Copy, RefreshCw } from "lucide-react";

const HASHTAG_CATEGORIES: Record<string, string[]> = {
  general: ["viral", "trending", "fyp", "explore", "instagood", "instadaily", "photooftheday", "love", "beautiful", "happy"],
  business: ["entrepreneur", "business", "success", "motivation", "startup", "marketing", "branding", "leadership", "smallbusiness", "goals"],
  food: ["foodie", "foodporn", "yummy", "delicious", "instafood", "foodstagram", "homemade", "cooking", "recipe", "foodlover"],
  fitness: ["fitness", "workout", "gym", "fitnessmotivation", "healthy", "training", "bodybuilding", "exercise", "fitfam", "health"],
  travel: ["travel", "wanderlust", "adventure", "explore", "travelgram", "vacation", "travelphotography", "nature", "instatravel", "trip"],
  fashion: ["fashion", "style", "ootd", "fashionblogger", "streetstyle", "outfit", "fashionista", "clothing", "instafashion", "trendy"],
  photography: ["photography", "photo", "photographer", "photooftheday", "naturephotography", "streetphotography", "portrait", "landscape", "picoftheday", "camera"],
  tech: ["technology", "tech", "innovation", "coding", "programming", "developer", "software", "ai", "digital", "startup"],
};

const HashtagGenerator = () => {
  const [topic, setTopic] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>(["general"]);

  const hashtags = useMemo(() => {
    const topicTags = topic
      .toLowerCase()
      .split(/[\s,]+/)
      .filter(w => w.length > 2)
      .map(w => `#${w.replace(/[^a-z0-9]/g, "")}`);

    const categoryTags = selectedCategories
      .flatMap(cat => HASHTAG_CATEGORIES[cat] || [])
      .map(tag => `#${tag}`);

    const allTags = [...new Set([...topicTags, ...categoryTags])];
    return allTags.slice(0, 30);
  }, [topic, selectedCategories]);

  const toggleCategory = (cat: string) => {
    setSelectedCategories(prev =>
      prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]
    );
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(hashtags.join(" "));
    toast.success(`${hashtags.length} hashtags copied!`);
  };

  return (
    <>
      <Helmet>
        <title>Hashtag Generator - Generate Hashtags for Social Media | ToolBox Pro</title>
        <meta name="description" content="Generate relevant hashtags for Instagram, Twitter, TikTok. Boost your social media reach." />
      </Helmet>
      <ToolLayout
        title="Hashtag Generator"
        description="Generate relevant hashtags for posts"
        category="Social Media Tools"
        categoryPath="/category/social"
        keywords={["hashtag", "instagram", "twitter", "social"]}
      >
        <div className="space-y-6">
          <div>
            <Label htmlFor="topic" className="mb-2 block">Topic or Keywords</Label>
            <Textarea
              id="topic"
              placeholder="Enter your topic or keywords (e.g., summer vacation beach)"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              rows={2}
            />
          </div>

          <div>
            <Label className="mb-2 block">Categories</Label>
            <div className="flex flex-wrap gap-2">
              {Object.keys(HASHTAG_CATEGORIES).map(cat => (
                <button
                  key={cat}
                  onClick={() => toggleCategory(cat)}
                  className={`px-4 py-2 rounded-full text-sm font-medium capitalize transition-colors ${
                    selectedCategories.includes(cat)
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary hover:bg-secondary/80"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <Label>Generated Hashtags ({hashtags.length})</Label>
              <Button variant="ghost" size="sm" onClick={handleCopy} disabled={!hashtags.length}>
                <Copy className="w-4 h-4 mr-2" />
                Copy All
              </Button>
            </div>
            <div className="p-4 bg-secondary rounded-lg min-h-[120px]">
              <div className="flex flex-wrap gap-2">
                {hashtags.map(tag => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-primary/20 text-primary rounded-full text-sm cursor-pointer hover:bg-primary/30 transition-colors"
                    onClick={() => {
                      navigator.clipboard.writeText(tag);
                      toast.success(`${tag} copied!`);
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </ToolLayout>
    </>
  );
};

export default HashtagGenerator;
