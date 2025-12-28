import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Globe, Smartphone, Monitor } from "lucide-react";
import { Button } from "@/components/ui/button";

const SerpPreview = () => {
  const [url, setUrl] = useState("https://example.com/page");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [view, setView] = useState<"desktop" | "mobile">("desktop");

  return (
    <ToolLayout
      title="SERP Preview Tool"
      description="Preview how your pages will appear in Google search results"
      category="SEO Tools"
      categoryPath="/category/seo"
      keywords={["serp", "preview", "google", "search results", "seo"]}
    >
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium mb-2">Page URL</label>
          <Input
            placeholder="https://example.com/page"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            className="bg-secondary"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">
            Page Title ({title.length}/60 characters)
          </label>
          <Input
            placeholder="Your Page Title | Brand Name"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            maxLength={70}
            className="bg-secondary"
          />
          <div className="h-1 bg-secondary rounded mt-2">
            <div 
              className={`h-full rounded transition-all ${
                title.length <= 60 ? "bg-green-500" : "bg-yellow-500"
              }`}
              style={{ width: `${Math.min((title.length / 60) * 100, 100)}%` }}
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">
            Meta Description ({description.length}/160 characters)
          </label>
          <Textarea
            placeholder="Enter a compelling meta description..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            maxLength={170}
            rows={3}
            className="bg-secondary"
          />
          <div className="h-1 bg-secondary rounded mt-2">
            <div 
              className={`h-full rounded transition-all ${
                description.length <= 160 ? "bg-green-500" : "bg-yellow-500"
              }`}
              style={{ width: `${Math.min((description.length / 160) * 100, 100)}%` }}
            />
          </div>
        </div>

        {/* View Toggle */}
        <div className="flex gap-2">
          <Button
            variant={view === "desktop" ? "default" : "outline"}
            size="sm"
            onClick={() => setView("desktop")}
          >
            <Monitor className="w-4 h-4 mr-2" />
            Desktop
          </Button>
          <Button
            variant={view === "mobile" ? "default" : "outline"}
            size="sm"
            onClick={() => setView("mobile")}
          >
            <Smartphone className="w-4 h-4 mr-2" />
            Mobile
          </Button>
        </div>

        {/* Preview */}
        <div className="space-y-3">
          <h3 className="font-medium flex items-center gap-2">
            <Globe className="w-4 h-4" />
            Google Search Preview
          </h3>
          
          <div className={`bg-white rounded-lg border p-4 ${view === "mobile" ? "max-w-sm" : ""}`}>
            {/* URL */}
            <div className="flex items-center gap-2 mb-1">
              <div className="w-7 h-7 bg-gray-100 rounded-full flex items-center justify-center">
                <Globe className="w-4 h-4 text-gray-500" />
              </div>
              <div>
                <p className="text-sm text-gray-800">Example Site</p>
                <p className="text-xs text-gray-500">{url}</p>
              </div>
            </div>
            
            {/* Title */}
            <h3 className="text-xl text-blue-700 hover:underline cursor-pointer leading-snug mt-2">
              {title || "Your Page Title Will Appear Here"}
              {title.length > 60 && "..."}
            </h3>
            
            {/* Description */}
            <p className="text-sm text-gray-600 mt-1 leading-relaxed">
              {description 
                ? (description.length > 160 ? description.slice(0, 160) + "..." : description)
                : "Your meta description will appear here. Make it compelling to encourage users to click through to your website from the search results."}
            </p>
          </div>
        </div>

        {/* Analysis */}
        <div className="grid md:grid-cols-2 gap-4">
          <div className={`p-4 rounded-lg ${
            title.length >= 50 && title.length <= 60 
              ? "bg-green-500/10 border border-green-500/20" 
              : "bg-yellow-500/10 border border-yellow-500/20"
          }`}>
            <h4 className="font-medium mb-1">Title Analysis</h4>
            <p className="text-sm text-muted-foreground">
              {title.length === 0 && "Enter a title to analyze"}
              {title.length > 0 && title.length < 50 && "Title is too short. Aim for 50-60 characters."}
              {title.length >= 50 && title.length <= 60 && "Perfect title length!"}
              {title.length > 60 && "Title may be truncated in search results."}
            </p>
          </div>
          <div className={`p-4 rounded-lg ${
            description.length >= 150 && description.length <= 160 
              ? "bg-green-500/10 border border-green-500/20" 
              : "bg-yellow-500/10 border border-yellow-500/20"
          }`}>
            <h4 className="font-medium mb-1">Description Analysis</h4>
            <p className="text-sm text-muted-foreground">
              {description.length === 0 && "Enter a description to analyze"}
              {description.length > 0 && description.length < 150 && "Description is short. Aim for 150-160 characters."}
              {description.length >= 150 && description.length <= 160 && "Perfect description length!"}
              {description.length > 160 && "Description may be truncated."}
            </p>
          </div>
        </div>
      </div>
    </ToolLayout>
  );
};

export default SerpPreview;
