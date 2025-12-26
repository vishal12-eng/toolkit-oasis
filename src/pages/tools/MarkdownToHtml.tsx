import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Copy } from "lucide-react";

const MarkdownToHtml = () => {
  const [input, setInput] = useState("");

  const convert = (md: string): string => {
    return md
      .replace(/^### (.*$)/gm, '<h3>$1</h3>')
      .replace(/^## (.*$)/gm, '<h2>$1</h2>')
      .replace(/^# (.*$)/gm, '<h1>$1</h1>')
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.+?)\*/g, '<em>$1</em>')
      .replace(/`(.+?)`/g, '<code>$1</code>')
      .replace(/^\> (.+$)/gm, '<blockquote>$1</blockquote>')
      .replace(/^\- (.+$)/gm, '<li>$1</li>')
      .replace(/^\d+\. (.+$)/gm, '<li>$1</li>')
      .replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2">$1</a>')
      .replace(/!\[(.+?)\]\((.+?)\)/g, '<img src="$2" alt="$1">')
      .replace(/\n\n/g, '</p><p>')
      .replace(/^(.+)$/gm, (match) => {
        if (match.startsWith('<')) return match;
        return match;
      });
  };

  const output = convert(input);

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    toast.success("Copied to clipboard!");
  };

  return (
    <>
      <Helmet>
        <title>Markdown to HTML Converter | ToolBox Pro</title>
        <meta name="description" content="Convert Markdown to HTML instantly. Free online Markdown to HTML converter." />
      </Helmet>
      <ToolLayout
        title="Markdown to HTML"
        description="Convert Markdown to HTML"
        category="Developer Tools"
        categoryPath="/category/developer"
        keywords={["markdown", "html", "convert", "docs"]}
      >
        <div className="space-y-6">
          <div>
            <Label htmlFor="input" className="mb-2 block">Markdown Input</Label>
            <Textarea
              id="input"
              placeholder="# Hello World&#10;&#10;This is **bold** and *italic* text."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              rows={8}
              className="font-mono text-sm"
            />
          </div>
          <div>
            <div className="flex items-center justify-between mb-2">
              <Label>HTML Output</Label>
              <Button variant="ghost" size="sm" onClick={handleCopy} disabled={!output}>
                <Copy className="w-4 h-4 mr-2" />Copy
              </Button>
            </div>
            <Textarea value={output} readOnly rows={8} className="font-mono text-sm bg-secondary" />
          </div>
          <div>
            <Label className="mb-2 block">Preview</Label>
            <div 
              className="p-4 bg-secondary rounded-lg prose prose-invert max-w-none"
              dangerouslySetInnerHTML={{ __html: output }}
            />
          </div>
        </div>
      </ToolLayout>
    </>
  );
};

export default MarkdownToHtml;
