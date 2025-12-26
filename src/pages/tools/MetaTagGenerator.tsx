import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Helmet } from "react-helmet-async";
import { toast } from "sonner";
import { Copy, Check } from "lucide-react";

const MetaTagGenerator = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [keywords, setKeywords] = useState("");
  const [author, setAuthor] = useState("");
  const [url, setUrl] = useState("");
  const [image, setImage] = useState("");
  const [siteName, setSiteName] = useState("");
  const [twitterHandle, setTwitterHandle] = useState("");
  const [copied, setCopied] = useState(false);

  const generateMetaTags = () => {
    let tags = [];

    // Basic Meta Tags
    if (title) tags.push(`<title>${title}</title>`);
    if (description) tags.push(`<meta name="description" content="${description}">`);
    if (keywords) tags.push(`<meta name="keywords" content="${keywords}">`);
    if (author) tags.push(`<meta name="author" content="${author}">`);

    // Open Graph
    if (title) tags.push(`<meta property="og:title" content="${title}">`);
    if (description) tags.push(`<meta property="og:description" content="${description}">`);
    if (url) tags.push(`<meta property="og:url" content="${url}">`);
    if (image) tags.push(`<meta property="og:image" content="${image}">`);
    if (siteName) tags.push(`<meta property="og:site_name" content="${siteName}">`);
    tags.push(`<meta property="og:type" content="website">`);

    // Twitter Card
    tags.push(`<meta name="twitter:card" content="summary_large_image">`);
    if (title) tags.push(`<meta name="twitter:title" content="${title}">`);
    if (description) tags.push(`<meta name="twitter:description" content="${description}">`);
    if (image) tags.push(`<meta name="twitter:image" content="${image}">`);
    if (twitterHandle) tags.push(`<meta name="twitter:site" content="${twitterHandle}">`);

    // Other
    tags.push(`<meta name="viewport" content="width=device-width, initial-scale=1.0">`);
    tags.push(`<meta charset="UTF-8">`);
    if (url) tags.push(`<link rel="canonical" href="${url}">`);

    return tags.join("\n");
  };

  const output = generateMetaTags();

  const handleCopy = async () => {
    await navigator.clipboard.writeText(output);
    setCopied(true);
    toast.success("Meta tags copied!");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <Helmet>
        <title>Meta Tag Generator - Create SEO Meta Tags | ToolHub</title>
        <meta name="description" content="Generate SEO-friendly meta tags for your website. Create Open Graph, Twitter Card, and basic meta tags easily." />
        <meta name="keywords" content="meta tag generator, seo tags, open graph, twitter card, meta description" />
      </Helmet>
      <ToolLayout
        title="Meta Tag Generator"
        description="Generate SEO-friendly meta tags for your website"
        category="SEO Tools"
        categoryPath="/category/seo"
        keywords={["meta tags", "seo", "open graph", "twitter card"]}
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Input Form */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Page Title (max 60 chars)</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                maxLength={60}
                placeholder="My Awesome Website"
                className="input-field"
              />
              <div className="text-xs text-muted-foreground mt-1">{title.length}/60</div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Meta Description (max 160 chars)</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                maxLength={160}
                placeholder="A brief description of your page..."
                className="input-field min-h-[80px] resize-y"
              />
              <div className="text-xs text-muted-foreground mt-1">{description.length}/160</div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Keywords (comma-separated)</label>
              <input
                type="text"
                value={keywords}
                onChange={(e) => setKeywords(e.target.value)}
                placeholder="keyword1, keyword2, keyword3"
                className="input-field"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Author</label>
                <input
                  type="text"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder="John Doe"
                  className="input-field"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Site Name</label>
                <input
                  type="text"
                  value={siteName}
                  onChange={(e) => setSiteName(e.target.value)}
                  placeholder="My Website"
                  className="input-field"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Page URL</label>
              <input
                type="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://example.com/page"
                className="input-field"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Image URL (for social sharing)</label>
              <input
                type="url"
                value={image}
                onChange={(e) => setImage(e.target.value)}
                placeholder="https://example.com/image.jpg"
                className="input-field"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Twitter Handle</label>
              <input
                type="text"
                value={twitterHandle}
                onChange={(e) => setTwitterHandle(e.target.value)}
                placeholder="@username"
                className="input-field"
              />
            </div>
          </div>

          {/* Output */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium">Generated Meta Tags</label>
              <button
                onClick={handleCopy}
                className="flex items-center gap-2 text-sm text-primary hover:underline"
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copied ? "Copied!" : "Copy All"}
              </button>
            </div>
            <pre className="p-4 bg-secondary/50 rounded-lg overflow-x-auto text-xs font-mono whitespace-pre-wrap min-h-[400px]">
              {output}
            </pre>
          </div>
        </div>
      </ToolLayout>
    </>
  );
};

export default MetaTagGenerator;
