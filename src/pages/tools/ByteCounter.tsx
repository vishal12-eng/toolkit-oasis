import { useState, useEffect } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

const ByteCounter = () => {
  const [input, setInput] = useState("");
  const [stats, setStats] = useState({
    bytes: 0,
    utf8Bytes: 0,
    utf16Bytes: 0,
    base64Size: 0,
  });

  useEffect(() => {
    const utf8Bytes = new TextEncoder().encode(input).length;
    const utf16Bytes = input.length * 2;
    const base64Size = Math.ceil(utf8Bytes / 3) * 4;

    setStats({
      bytes: input.length,
      utf8Bytes,
      utf16Bytes,
      base64Size,
    });
  }, [input]);

  return (
    <ToolLayout
      title="Byte Counter"
      description="Count bytes and character encoding sizes of text"
      category="Developer Tools"
      categoryPath="/category/developer"
      keywords={["byte counter", "utf-8 size", "character encoding", "text size"]}
      faqs={[
        { question: "Why do byte counts differ?", answer: "Different encodings use different byte sizes for the same characters." },
        { question: "What's UTF-8?", answer: "UTF-8 is a variable-width encoding where ASCII uses 1 byte and other characters use 2-4 bytes." }
      ]}
      howItWorks={[
        { step: 1, title: "Enter Text", description: "Type or paste any text" },
        { step: 2, title: "View Sizes", description: "See byte counts in different encodings" },
        { step: 3, title: "Compare", description: "Understand encoding differences" }
      ]}
    >
      <div className="space-y-6">
        <div>
          <Label>Enter Text</Label>
          <Textarea
            placeholder="Type or paste text to count bytes..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="min-h-[200px] mt-2"
          />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 bg-secondary/50 rounded-lg text-center">
            <p className="text-3xl font-bold text-primary">{stats.bytes}</p>
            <p className="text-sm text-muted-foreground">Characters</p>
          </div>
          <div className="p-4 bg-secondary/50 rounded-lg text-center">
            <p className="text-3xl font-bold text-primary">{stats.utf8Bytes}</p>
            <p className="text-sm text-muted-foreground">UTF-8 Bytes</p>
          </div>
          <div className="p-4 bg-secondary/50 rounded-lg text-center">
            <p className="text-3xl font-bold text-primary">{stats.utf16Bytes}</p>
            <p className="text-sm text-muted-foreground">UTF-16 Bytes</p>
          </div>
          <div className="p-4 bg-secondary/50 rounded-lg text-center">
            <p className="text-3xl font-bold text-primary">{stats.base64Size}</p>
            <p className="text-sm text-muted-foreground">Base64 Size</p>
          </div>
        </div>
      </div>
    </ToolLayout>
  );
};

export default ByteCounter;
