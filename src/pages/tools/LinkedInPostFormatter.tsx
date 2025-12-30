import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Copy, Sparkles } from "lucide-react";

const LinkedInPostFormatter = () => {
  const [text, setText] = useState("");
  
  const maxLength = 3000;
  const remaining = maxLength - text.length;
  
  const addEmoji = (emoji: string) => {
    setText(prev => prev + emoji);
  };

  const formatText = () => {
    let formatted = text;
    // Add line breaks for readability
    formatted = formatted.replace(/\. /g, ".\n\n");
    setText(formatted);
    toast.success("Text formatted!");
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(text);
    toast.success("Copied to clipboard!");
  };

  const commonEmojis = ["🚀", "💡", "✅", "🎯", "💪", "🔥", "📈", "🌟", "💼", "🤝", "📌", "⚡"];

  return (
    <>
      <Helmet>
        <title>LinkedIn Post Formatter - Format Professional Posts</title>
        <meta name="description" content="Format and optimize your LinkedIn posts for maximum engagement. Add emojis and proper formatting." />
      </Helmet>
      <ToolLayout
        title="LinkedIn Post Formatter"
        description="Create engaging, well-formatted LinkedIn posts"
        category="Social Media Tools"
        categoryPath="/category/social"
      >
        <div className="space-y-6">
          <div>
            <Label htmlFor="content">Your Post Content</Label>
            <Textarea
              id="content"
              placeholder="Write your LinkedIn post here..."
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="min-h-[200px]"
            />
            <p className={`text-sm mt-2 ${remaining < 0 ? 'text-destructive' : 'text-muted-foreground'}`}>
              {text.length} / {maxLength} characters
            </p>
          </div>

          <Card>
            <CardContent className="p-4">
              <Label className="mb-2 block">Quick Add Emojis</Label>
              <div className="flex flex-wrap gap-2">
                {commonEmojis.map((emoji) => (
                  <Button
                    key={emoji}
                    variant="outline"
                    size="sm"
                    onClick={() => addEmoji(emoji)}
                  >
                    {emoji}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="flex gap-4">
            <Button onClick={formatText} variant="outline">
              <Sparkles className="h-4 w-4 mr-2" />
              Auto Format
            </Button>
            <Button onClick={copyToClipboard}>
              <Copy className="h-4 w-4 mr-2" />
              Copy Post
            </Button>
          </div>

          <Card>
            <CardContent className="p-4">
              <Label className="mb-2 block">LinkedIn Post Tips</Label>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Start with a hook to grab attention</li>
                <li>• Use short paragraphs and line breaks</li>
                <li>• Add relevant emojis sparingly</li>
                <li>• End with a call to action or question</li>
                <li>• Use 3-5 relevant hashtags</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </ToolLayout>
    </>
  );
};

export default LinkedInPostFormatter;
