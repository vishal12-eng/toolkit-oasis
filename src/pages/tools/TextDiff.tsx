import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

const TextDiff = () => {
  const [text1, setText1] = useState("");
  const [text2, setText2] = useState("");
  const [result, setResult] = useState<{ type: string; value: string }[]>([]);

  const compareTexts = () => {
    const lines1 = text1.split("\n");
    const lines2 = text2.split("\n");
    const maxLen = Math.max(lines1.length, lines2.length);
    const diff: { type: string; value: string }[] = [];

    for (let i = 0; i < maxLen; i++) {
      const line1 = lines1[i] || "";
      const line2 = lines2[i] || "";
      
      if (line1 === line2) {
        diff.push({ type: "same", value: line1 });
      } else {
        if (line1) diff.push({ type: "removed", value: line1 });
        if (line2) diff.push({ type: "added", value: line2 });
      }
    }
    setResult(diff);
  };

  return (
    <>
      <Helmet>
        <title>Text Diff Checker - Compare Text Online | ToolBox Pro</title>
        <meta name="description" content="Compare two texts and find differences instantly. Free online text diff checker tool." />
      </Helmet>
      <ToolLayout
        title="Text Diff Checker"
        description="Compare two texts and find differences"
        category="Text Tools"
        categoryPath="/category/text"
        keywords={["diff", "compare", "difference", "text"]}
      >
        <div className="space-y-6">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="text1" className="mb-2 block">Original Text</Label>
              <Textarea
                id="text1"
                placeholder="Enter original text..."
                value={text1}
                onChange={(e) => setText1(e.target.value)}
                rows={10}
              />
            </div>
            <div>
              <Label htmlFor="text2" className="mb-2 block">Modified Text</Label>
              <Textarea
                id="text2"
                placeholder="Enter modified text..."
                value={text2}
                onChange={(e) => setText2(e.target.value)}
                rows={10}
              />
            </div>
          </div>

          <Button onClick={compareTexts} className="w-full">Compare Texts</Button>

          {result.length > 0 && (
            <div className="bg-secondary rounded-lg p-4 font-mono text-sm space-y-1">
              {result.map((line, i) => (
                <div
                  key={i}
                  className={`px-2 py-1 rounded ${
                    line.type === "added"
                      ? "bg-green-500/20 text-green-400"
                      : line.type === "removed"
                      ? "bg-red-500/20 text-red-400"
                      : "text-muted-foreground"
                  }`}
                >
                  <span className="mr-2">
                    {line.type === "added" ? "+" : line.type === "removed" ? "-" : " "}
                  </span>
                  {line.value || " "}
                </div>
              ))}
            </div>
          )}
        </div>
      </ToolLayout>
    </>
  );
};

export default TextDiff;
