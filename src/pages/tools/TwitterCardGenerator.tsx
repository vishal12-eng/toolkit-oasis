import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Copy } from "lucide-react";
import { toast } from "sonner";

const TwitterCardGenerator = () => {
  const [cardType, setCardType] = useState("summary_large_image");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const [site, setSite] = useState("");
  const [creator, setCreator] = useState("");
  const [output, setOutput] = useState("");

  const generateTags = () => {
    let tags = `<!-- Twitter Card Meta Tags -->\n`;
    tags += `<meta name="twitter:card" content="${cardType}">\n`;
    if (site) tags += `<meta name="twitter:site" content="${site}">\n`;
    if (creator) tags += `<meta name="twitter:creator" content="${creator}">\n`;
    tags += `<meta name="twitter:title" content="${title}">\n`;
    tags += `<meta name="twitter:description" content="${description}">\n`;
    if (image) tags += `<meta name="twitter:image" content="${image}">\n`;
    
    setOutput(tags);
  };

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(output);
    toast.success("Copied to clipboard!");
  };

  return (
    <ToolLayout
      title="Twitter Card Generator"
      description="Generate Twitter Card meta tags for rich link previews"
      category="SEO Tools"
      categoryPath="/category/seo"
      keywords={["twitter", "card", "meta", "tags", "social", "preview"]}
    >
      <div className="space-y-6">
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-2">Card Type</label>
            <Select value={cardType} onValueChange={setCardType}>
              <SelectTrigger className="bg-secondary">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="summary">Summary</SelectItem>
                <SelectItem value="summary_large_image">Summary Large Image</SelectItem>
                <SelectItem value="app">App</SelectItem>
                <SelectItem value="player">Player</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">@Site Handle (optional)</label>
            <Input
              placeholder="@yourbrand"
              value={site}
              onChange={(e) => setSite(e.target.value)}
              className="bg-secondary"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Title (max 70 chars)</label>
          <Input
            placeholder="Your Page Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            maxLength={70}
            className="bg-secondary"
          />
          <p className="text-xs text-muted-foreground mt-1">{title.length}/70</p>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Description (max 200 chars)</label>
          <Textarea
            placeholder="Brief description of your page"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            maxLength={200}
            rows={3}
            className="bg-secondary"
          />
          <p className="text-xs text-muted-foreground mt-1">{description.length}/200</p>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Image URL</label>
          <Input
            placeholder="https://example.com/image.jpg"
            value={image}
            onChange={(e) => setImage(e.target.value)}
            className="bg-secondary"
          />
          <p className="text-xs text-muted-foreground mt-1">Recommended: 1200x628 for large image</p>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">@Creator Handle (optional)</label>
          <Input
            placeholder="@author"
            value={creator}
            onChange={(e) => setCreator(e.target.value)}
            className="bg-secondary"
          />
        </div>
        
        <Button onClick={generateTags} className="w-full">
          Generate Twitter Card Tags
        </Button>

        {output && (
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-medium">Meta Tags</label>
              <Button size="sm" variant="ghost" onClick={copyToClipboard}>
                <Copy className="w-4 h-4 mr-2" />
                Copy
              </Button>
            </div>
            <Textarea
              value={output}
              readOnly
              rows={10}
              className="bg-secondary font-mono text-sm"
            />
          </div>
        )}
      </div>
    </ToolLayout>
  );
};

export default TwitterCardGenerator;
