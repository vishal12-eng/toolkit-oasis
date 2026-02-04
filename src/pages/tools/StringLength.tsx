import { useState, useEffect } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

const StringLength = () => {
  const [input, setInput] = useState("");
  const [stats, setStats] = useState({
    length: 0,
    withoutSpaces: 0,
    lines: 0,
    words: 0,
    graphemes: 0,
  });

  useEffect(() => {
    // Count graphemes using spread operator (counts emoji as single units)
    const graphemes = [...input].length;
    
    setStats({
      length: input.length,
      withoutSpaces: input.replace(/\s/g, "").length,
      lines: input ? input.split(/\n/).length : 0,
      words: input.trim() ? input.trim().split(/\s+/).length : 0,
      graphemes,
    });
  }, [input]);

  return (
    <ToolLayout
      title="String Length Calculator"
      description="Calculate string length with detailed character analysis"
      category="Developer Tools"
      categoryPath="/category/developer"
      keywords={["string length", "character count", "text length", "grapheme count"]}
      faqs={[
        { question: "What are graphemes?", answer: "Graphemes are user-perceived characters, which may consist of multiple code points (like emojis)." },
        { question: "Why count without spaces?", answer: "Some applications need pure character counts excluding whitespace." }
      ]}
      howItWorks={[
        { step: 1, title: "Enter String", description: "Paste any text or string" },
        { step: 2, title: "Analyze", description: "View detailed length metrics" },
        { step: 3, title: "Use Data", description: "Copy metrics for your needs" }
      ]}
    >
      <div className="space-y-6">
        <div>
          <Label>Enter String</Label>
          <Textarea
            placeholder="Type or paste text..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="min-h-[200px] mt-2 font-mono"
          />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="p-4 bg-secondary/50 rounded-lg text-center">
            <p className="text-3xl font-bold text-primary">{stats.length}</p>
            <p className="text-sm text-muted-foreground">Total Length</p>
          </div>
          <div className="p-4 bg-secondary/50 rounded-lg text-center">
            <p className="text-3xl font-bold text-primary">{stats.withoutSpaces}</p>
            <p className="text-sm text-muted-foreground">Without Spaces</p>
          </div>
          <div className="p-4 bg-secondary/50 rounded-lg text-center">
            <p className="text-3xl font-bold text-primary">{stats.graphemes}</p>
            <p className="text-sm text-muted-foreground">Graphemes</p>
          </div>
          <div className="p-4 bg-secondary/50 rounded-lg text-center">
            <p className="text-3xl font-bold text-primary">{stats.words}</p>
            <p className="text-sm text-muted-foreground">Words</p>
          </div>
          <div className="p-4 bg-secondary/50 rounded-lg text-center">
            <p className="text-3xl font-bold text-primary">{stats.lines}</p>
            <p className="text-sm text-muted-foreground">Lines</p>
          </div>
        </div>
      </div>
    </ToolLayout>
  );
};

export default StringLength;
