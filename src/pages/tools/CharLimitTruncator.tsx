import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Copy, Scissors } from "lucide-react";
import { toast } from "sonner";

const CharLimitTruncator = () => {
  const [input, setInput] = useState("");
  const [limit, setLimit] = useState(280);
  const [addEllipsis, setAddEllipsis] = useState(true);
  const [preserveWords, setPreserveWords] = useState(true);
  const [output, setOutput] = useState("");

  const truncate = () => {
    if (!input) {
      toast.error("Please enter text to truncate");
      return;
    }

    let result = input;
    const ellipsis = addEllipsis ? "..." : "";
    const maxLength = limit - (addEllipsis ? 3 : 0);

    if (input.length <= limit) {
      setOutput(input);
      toast.success("Text is already within limit!");
      return;
    }

    if (preserveWords) {
      const words = input.split(" ");
      result = "";
      for (const word of words) {
        if ((result + " " + word).trim().length <= maxLength) {
          result = (result + " " + word).trim();
        } else {
          break;
        }
      }
      result += ellipsis;
    } else {
      result = input.substring(0, maxLength) + ellipsis;
    }

    setOutput(result);
    toast.success(`Truncated to ${result.length} characters`);
  };

  const copyOutput = () => {
    navigator.clipboard.writeText(output);
    toast.success("Copied to clipboard!");
  };

  const faqItems = [
    {
      question: "What is character truncation?",
      answer: "Character truncation shortens text to fit within a specific character limit while preserving readability, often used for social media posts or meta descriptions."
    },
    {
      question: "Why preserve word boundaries?",
      answer: "Preserving word boundaries prevents cutting words mid-way, making the truncated text more readable and professional looking."
    },
    {
      question: "When should I use ellipsis?",
      answer: "Use ellipsis (...) when you want to indicate that text has been shortened. It signals to readers that there's more content that was cut off."
    }
  ];

  const howItWorks = [
    { step: 1, title: "Enter text", description: "Paste or type your long text" },
    { step: 2, title: "Set limit", description: "Choose your character limit (e.g., 280 for Twitter)" },
    { step: 3, title: "Configure options", description: "Enable ellipsis and word preservation" },
    { step: 4, title: "Truncate", description: "Get your shortened text instantly" }
  ];

  return (
    <ToolLayout
      title="Character Limit Truncator"
      description="Truncate text to fit character limits for social media, meta descriptions, and more"
      category="text"
      categoryPath="/category/text"
      keywords={["truncate", "character limit", "shorten text", "twitter limit", "meta description"]}
      faqs={faqItems}
      howItWorks={howItWorks}
    >
      <div className="space-y-6">
        <div>
          <Label htmlFor="input">Text to Truncate</Label>
          <Textarea
            id="input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Paste your long text here..."
            className="min-h-[120px] bg-background/50 border-border/50 mt-2"
          />
          <p className="text-sm text-muted-foreground mt-1">
            Current length: {input.length} characters
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <Label htmlFor="limit">Character Limit</Label>
            <Input
              id="limit"
              type="number"
              value={limit}
              onChange={(e) => setLimit(parseInt(e.target.value) || 0)}
              className="bg-background/50 border-border/50 mt-2"
            />
          </div>
          <div className="flex items-center gap-3 pt-6">
            <Switch
              id="ellipsis"
              checked={addEllipsis}
              onCheckedChange={setAddEllipsis}
            />
            <Label htmlFor="ellipsis">Add ellipsis (...)</Label>
          </div>
          <div className="flex items-center gap-3 pt-6">
            <Switch
              id="preserve"
              checked={preserveWords}
              onCheckedChange={setPreserveWords}
            />
            <Label htmlFor="preserve">Preserve words</Label>
          </div>
        </div>

        <div className="flex gap-3">
          <Button onClick={truncate} className="flex-1">
            <Scissors className="mr-2 h-4 w-4" />
            Truncate Text
          </Button>
          <Button variant="outline" onClick={copyOutput} disabled={!output}>
            <Copy className="mr-2 h-4 w-4" />
            Copy
          </Button>
        </div>

        {output && (
          <div>
            <Label>Truncated Result ({output.length} characters)</Label>
            <Textarea
              readOnly
              value={output}
              className="min-h-[100px] font-mono text-sm bg-background/50 border-border/50 mt-2"
            />
          </div>
        )}
      </div>
    </ToolLayout>
  );
};

export default CharLimitTruncator;
