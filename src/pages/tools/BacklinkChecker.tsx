import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";
import { Copy, Link, Code } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const BacklinkChecker = () => {
  const [url, setUrl] = useState("");
  const [anchorText, setAnchorText] = useState("");
  const [rel, setRel] = useState("dofollow");
  const [target, setTarget] = useState("_blank");

  const generateHtml = () => {
    const relAttr = rel === "dofollow" ? "" : ` rel="${rel}"`;
    const targetAttr = target ? ` target="${target}"` : "";
    return `<a href="${url}"${relAttr}${targetAttr}>${anchorText || url}</a>`;
  };

  const generateMarkdown = () => {
    return `[${anchorText || url}](${url})`;
  };

  const generateBBCode = () => {
    return `[url=${url}]${anchorText || url}[/url]`;
  };

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    toast.success(`${label} copied!`);
  };

  return (
    <>
      <Helmet>
        <title>Backlink Generator Preview - Create Link HTML | ToolBox Pro</title>
        <meta name="description" content="Generate backlink HTML code with customizable attributes. Create dofollow, nofollow, and sponsored links." />
      </Helmet>
      <ToolLayout
        title="Backlink Generator Preview"
        description="Generate backlink HTML with customizable attributes"
        category="SEO Tools"
        categoryPath="/category/seo"
        keywords={["backlink", "link", "html", "seo"]}
      >
        <div className="space-y-6">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <Label className="mb-2 block">Target URL</Label>
              <Input
                type="url"
                placeholder="https://example.com"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
              />
            </div>
            <div>
              <Label className="mb-2 block">Anchor Text</Label>
              <Input
                placeholder="Click here"
                value={anchorText}
                onChange={(e) => setAnchorText(e.target.value)}
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <Label className="mb-2 block">Link Type (rel)</Label>
              <Select value={rel} onValueChange={setRel}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="dofollow">Dofollow (no rel)</SelectItem>
                  <SelectItem value="nofollow">Nofollow</SelectItem>
                  <SelectItem value="sponsored">Sponsored</SelectItem>
                  <SelectItem value="ugc">UGC (User Generated Content)</SelectItem>
                  <SelectItem value="nofollow noopener">Nofollow + Noopener</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="mb-2 block">Target</Label>
              <Select value={target} onValueChange={setTarget}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="_blank">New Tab (_blank)</SelectItem>
                  <SelectItem value="_self">Same Tab (_self)</SelectItem>
                  <SelectItem value="">No Target</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {url && (
            <div className="space-y-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Code className="h-4 w-4" />HTML
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Textarea value={generateHtml()} readOnly rows={2} className="font-mono text-sm mb-2" />
                  <Button variant="outline" size="sm" onClick={() => handleCopy(generateHtml(), "HTML")}>
                    <Copy className="h-4 w-4 mr-2" />Copy
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">Markdown</CardTitle>
                </CardHeader>
                <CardContent>
                  <Textarea value={generateMarkdown()} readOnly rows={1} className="font-mono text-sm mb-2" />
                  <Button variant="outline" size="sm" onClick={() => handleCopy(generateMarkdown(), "Markdown")}>
                    <Copy className="h-4 w-4 mr-2" />Copy
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">BBCode</CardTitle>
                </CardHeader>
                <CardContent>
                  <Textarea value={generateBBCode()} readOnly rows={1} className="font-mono text-sm mb-2" />
                  <Button variant="outline" size="sm" onClick={() => handleCopy(generateBBCode(), "BBCode")}>
                    <Copy className="h-4 w-4 mr-2" />Copy
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Link className="h-4 w-4" />Preview
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <a href={url} target="_blank" rel="noopener noreferrer" className="text-primary underline">
                    {anchorText || url}
                  </a>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </ToolLayout>
    </>
  );
};

export default BacklinkChecker;
