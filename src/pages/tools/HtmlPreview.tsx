import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const defaultHtml = `<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: Arial, sans-serif; padding: 20px; }
    h1 { color: #333; }
    .highlight { background: #ffeb3b; padding: 2px 6px; }
  </style>
</head>
<body>
  <h1>Hello World!</h1>
  <p>This is a <span class="highlight">live preview</span> of your HTML.</p>
</body>
</html>`;

const HtmlPreview = () => {
  const [html, setHtml] = useState(defaultHtml);

  return (
    <ToolLayout
      title="HTML Preview"
      description="Write HTML and see live preview instantly"
      category="Developer Tools"
      categoryPath="/category/developer"
      keywords={["html preview", "html editor", "live preview", "html sandbox"]}
      faqs={[
        { question: "Is JavaScript supported?", answer: "Scripts are sandboxed for security. Basic JS works but with limitations." },
        { question: "Can I use external CSS?", answer: "Yes, you can link external stylesheets in your HTML head." }
      ]}
      howItWorks={[
        { step: 1, title: "Write HTML", description: "Enter your HTML, CSS, and JS code" },
        { step: 2, title: "Preview", description: "See live rendering instantly" },
        { step: 3, title: "Iterate", description: "Edit and preview in real-time" }
      ]}
    >
      <div className="space-y-6">
        <Tabs defaultValue="split" className="w-full">
          <TabsList>
            <TabsTrigger value="split">Split View</TabsTrigger>
            <TabsTrigger value="code">Code Only</TabsTrigger>
            <TabsTrigger value="preview">Preview Only</TabsTrigger>
          </TabsList>

          <TabsContent value="split">
            <div className="grid lg:grid-cols-2 gap-4">
              <div>
                <Label className="mb-2 block">HTML Code</Label>
                <Textarea
                  value={html}
                  onChange={(e) => setHtml(e.target.value)}
                  className="min-h-[400px] font-mono text-sm"
                />
              </div>
              <div>
                <Label className="mb-2 block">Preview</Label>
                <iframe
                  srcDoc={html}
                  className="w-full min-h-[400px] bg-white rounded-lg border"
                  sandbox="allow-scripts"
                  title="HTML Preview"
                />
              </div>
            </div>
          </TabsContent>

          <TabsContent value="code">
            <Textarea
              value={html}
              onChange={(e) => setHtml(e.target.value)}
              className="min-h-[500px] font-mono text-sm"
            />
          </TabsContent>

          <TabsContent value="preview">
            <iframe
              srcDoc={html}
              className="w-full min-h-[500px] bg-white rounded-lg border"
              sandbox="allow-scripts"
              title="HTML Preview"
            />
          </TabsContent>
        </Tabs>
      </div>
    </ToolLayout>
  );
};

export default HtmlPreview;
