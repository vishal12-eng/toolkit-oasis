import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Copy } from "lucide-react";

const SlugGenerator = () => {
  const [text, setText] = useState("");

  const toSlug = (str: string) => {
    return str.toLowerCase()
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-")
      .replace(/^-|-$/g, "");
  };

  const slug = toSlug(text);

  return (
    <>
      <Helmet><title>URL Slug Generator</title></Helmet>
      <ToolLayout title="URL Slug Generator" description="Convert text to URL-friendly slugs" category="Generators" categoryPath="/category/generators">
        <div className="space-y-6">
          <div><Label>Enter Text</Label><Textarea value={text} onChange={(e) => setText(e.target.value)} placeholder="My Blog Post Title!" className="min-h-[100px]" /></div>
          {slug && (
            <Card><CardContent className="p-4">
              <Label className="mb-2 block">Generated Slug</Label>
              <code className="block bg-muted p-3 rounded font-mono">{slug}</code>
              <Button variant="outline" size="sm" className="mt-2" onClick={() => { navigator.clipboard.writeText(slug); toast.success("Copied!"); }}><Copy className="h-4 w-4 mr-2" />Copy</Button>
            </CardContent></Card>
          )}
        </div>
      </ToolLayout>
    </>
  );
};
export default SlugGenerator;
