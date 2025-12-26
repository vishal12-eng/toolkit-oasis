import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { Copy } from "lucide-react";

const OpenGraphGenerator = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [url, setUrl] = useState("");
  const [image, setImage] = useState("");
  const [siteName, setSiteName] = useState("");
  const [type, setType] = useState("website");

  const generate = (): string => {
    let tags = "";
    if (title) tags += `<meta property="og:title" content="${title}" />\n`;
    if (description) tags += `<meta property="og:description" content="${description}" />\n`;
    if (url) tags += `<meta property="og:url" content="${url}" />\n`;
    if (image) tags += `<meta property="og:image" content="${image}" />\n`;
    if (siteName) tags += `<meta property="og:site_name" content="${siteName}" />\n`;
    tags += `<meta property="og:type" content="${type}" />\n`;
    return tags;
  };

  const output = generate();

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    toast.success("Open Graph tags copied!");
  };

  return (
    <>
      <Helmet>
        <title>Open Graph Generator - Create OG Meta Tags | ToolBox Pro</title>
        <meta name="description" content="Generate Open Graph meta tags for better social media sharing. Preview how your content looks on Facebook and LinkedIn." />
      </Helmet>
      <ToolLayout
        title="Open Graph Generator"
        description="Generate Open Graph meta tags"
        category="SEO Tools"
        categoryPath="/category/seo"
        keywords={["open", "graph", "social", "meta"]}
      >
        <div className="space-y-6">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="title" className="mb-2 block">Title</Label>
              <Input
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Page Title"
                maxLength={60}
              />
              <p className="text-xs text-muted-foreground mt-1">{title.length}/60</p>
            </div>
            <div>
              <Label htmlFor="sitename" className="mb-2 block">Site Name</Label>
              <Input
                id="sitename"
                value={siteName}
                onChange={(e) => setSiteName(e.target.value)}
                placeholder="Your Website Name"
              />
            </div>
          </div>

          <div>
            <Label htmlFor="description" className="mb-2 block">Description</Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Brief description of your page..."
              rows={3}
              maxLength={200}
            />
            <p className="text-xs text-muted-foreground mt-1">{description.length}/200</p>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="url" className="mb-2 block">Page URL</Label>
              <Input
                id="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://example.com/page"
              />
            </div>
            <div>
              <Label htmlFor="image" className="mb-2 block">Image URL</Label>
              <Input
                id="image"
                value={image}
                onChange={(e) => setImage(e.target.value)}
                placeholder="https://example.com/image.jpg"
              />
            </div>
          </div>

          <div>
            <Label className="mb-2 block">Content Type</Label>
            <Select value={type} onValueChange={setType}>
              <SelectTrigger className="w-full md:w-48"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="website">Website</SelectItem>
                <SelectItem value="article">Article</SelectItem>
                <SelectItem value="product">Product</SelectItem>
                <SelectItem value="video.other">Video</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {(title || image) && (
            <div className="p-4 bg-secondary rounded-lg">
              <Label className="mb-2 block">Preview</Label>
              <div className="bg-background rounded-lg overflow-hidden border border-border max-w-md">
                {image && (
                  <div className="h-40 bg-muted flex items-center justify-center">
                    <img src={image} alt="Preview" className="w-full h-full object-cover" onError={(e) => (e.currentTarget.style.display = 'none')} />
                  </div>
                )}
                <div className="p-3">
                  <p className="text-xs text-muted-foreground uppercase">{siteName || 'website'}</p>
                  <p className="font-medium line-clamp-2">{title || 'Page Title'}</p>
                  <p className="text-sm text-muted-foreground line-clamp-2">{description || 'Description'}</p>
                </div>
              </div>
            </div>
          )}

          <div>
            <div className="flex items-center justify-between mb-2">
              <Label>Generated Tags</Label>
              <Button variant="ghost" size="sm" onClick={handleCopy}>
                <Copy className="w-4 h-4 mr-2" />Copy
              </Button>
            </div>
            <Textarea value={output} readOnly rows={8} className="font-mono text-sm bg-secondary" />
          </div>
        </div>
      </ToolLayout>
    </>
  );
};

export default OpenGraphGenerator;
