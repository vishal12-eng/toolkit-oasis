import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Copy } from "lucide-react";

const RedditPostFormatter = () => {
  const [text, setText] = useState("");

  const formatBold = () => setText(prev => prev + "**bold text**");
  const formatItalic = () => setText(prev => prev + "*italic text*");
  const formatStrike = () => setText(prev => prev + "~~strikethrough~~");
  const formatCode = () => setText(prev => prev + "`code`");
  const formatCodeBlock = () => setText(prev => prev + "\n```\ncode block\n```\n");
  const formatQuote = () => setText(prev => prev + "\n> quoted text\n");
  const formatLink = () => setText(prev => prev + "[link text](https://example.com)");
  const formatList = () => setText(prev => prev + "\n- item 1\n- item 2\n- item 3\n");
  const formatNumberedList = () => setText(prev => prev + "\n1. item 1\n2. item 2\n3. item 3\n");
  const formatHeading = () => setText(prev => prev + "\n# Heading\n");

  const copyToClipboard = () => {
    navigator.clipboard.writeText(text);
    toast.success("Copied to clipboard!");
  };

  return (
    <>
      <Helmet>
        <title>Reddit Post Formatter - Markdown Editor</title>
        <meta name="description" content="Format your Reddit posts with proper markdown. Add bold, italic, links, and more." />
      </Helmet>
      <ToolLayout
        title="Reddit Post Formatter"
        description="Format your Reddit posts with proper markdown"
        category="Social Media Tools"
        categoryPath="/category/social"
      >
        <div className="space-y-6">
          <Card>
            <CardContent className="p-4">
              <Label className="mb-2 block">Formatting Tools</Label>
              <div className="flex flex-wrap gap-2">
                <Button variant="outline" size="sm" onClick={formatBold}>Bold</Button>
                <Button variant="outline" size="sm" onClick={formatItalic}>Italic</Button>
                <Button variant="outline" size="sm" onClick={formatStrike}>Strike</Button>
                <Button variant="outline" size="sm" onClick={formatCode}>Code</Button>
                <Button variant="outline" size="sm" onClick={formatCodeBlock}>Code Block</Button>
                <Button variant="outline" size="sm" onClick={formatQuote}>Quote</Button>
                <Button variant="outline" size="sm" onClick={formatLink}>Link</Button>
                <Button variant="outline" size="sm" onClick={formatList}>Bullet List</Button>
                <Button variant="outline" size="sm" onClick={formatNumberedList}>Numbered List</Button>
                <Button variant="outline" size="sm" onClick={formatHeading}>Heading</Button>
              </div>
            </CardContent>
          </Card>

          <div>
            <Label htmlFor="content">Post Content</Label>
            <Textarea
              id="content"
              placeholder="Write your Reddit post here..."
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="min-h-[300px] font-mono"
            />
          </div>

          <Button onClick={copyToClipboard}>
            <Copy className="h-4 w-4 mr-2" />
            Copy Post
          </Button>

          <Card>
            <CardContent className="p-4">
              <Label className="mb-2 block">Reddit Markdown Cheat Sheet</Label>
              <div className="text-sm text-muted-foreground space-y-1 font-mono">
                <p>**bold** → <strong>bold</strong></p>
                <p>*italic* → <em>italic</em></p>
                <p>~~strike~~ → <s>strike</s></p>
                <p>`code` → <code>code</code></p>
                <p>[text](url) → link</p>
                <p>&gt; quote → blockquote</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </ToolLayout>
    </>
  );
};

export default RedditPostFormatter;
