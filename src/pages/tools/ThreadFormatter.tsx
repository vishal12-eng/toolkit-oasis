import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Copy } from "lucide-react";
import { toast } from "sonner";

const ThreadFormatter = () => {
  const [input, setInput] = useState("");
  const [maxLength, setMaxLength] = useState(280);
  const [threads, setThreads] = useState<string[]>([]);

  const splitIntoThreads = () => {
    const words = input.split(' ');
    const result: string[] = [];
    let current = '';

    for (const word of words) {
      const testLength = current ? `${current} ${word}` : word;
      if (testLength.length <= maxLength - 10) { // Leave room for thread numbering
        current = testLength;
      } else {
        if (current) result.push(current);
        current = word;
      }
    }
    if (current) result.push(current);

    // Add thread numbers
    const numbered = result.map((text, i) => `${i + 1}/${result.length}\n\n${text}`);
    setThreads(numbered);
  };

  const copyThread = async (text: string) => {
    await navigator.clipboard.writeText(text);
    toast.success("Thread copied!");
  };

  const copyAll = async () => {
    await navigator.clipboard.writeText(threads.join('\n\n---\n\n'));
    toast.success("All threads copied!");
  };

  return (
    <ToolLayout
      title="Twitter Thread Formatter"
      description="Split long posts into properly formatted Twitter/X threads"
      category="Social Media Tools"
      categoryPath="/category/social"
      keywords={["twitter", "thread", "format", "split", "x"]}
    >
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium mb-2">Your Long Post</label>
          <Textarea
            placeholder="Paste your long post here..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            rows={8}
            className="bg-secondary"
          />
          <p className="text-sm text-muted-foreground mt-1">{input.length} characters</p>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Max Characters Per Tweet</label>
          <Input
            type="number"
            value={maxLength}
            onChange={(e) => setMaxLength(Number(e.target.value))}
            min={100}
            max={280}
            className="bg-secondary"
          />
        </div>
        
        <Button onClick={splitIntoThreads} className="w-full">
          Split into Thread
        </Button>

        {threads.length > 0 && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold">{threads.length} Tweets Generated</h3>
              <Button size="sm" variant="outline" onClick={copyAll}>
                <Copy className="w-4 h-4 mr-2" />
                Copy All
              </Button>
            </div>
            
            {threads.map((thread, i) => (
              <div key={i} className="p-4 bg-secondary rounded-lg">
                <div className="flex items-start justify-between gap-2">
                  <pre className="whitespace-pre-wrap text-sm flex-1">{thread}</pre>
                  <Button size="icon" variant="ghost" onClick={() => copyThread(thread)}>
                    <Copy className="w-4 h-4" />
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground mt-2">{thread.length} characters</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </ToolLayout>
  );
};

export default ThreadFormatter;
