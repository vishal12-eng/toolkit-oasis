import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Helmet } from "react-helmet-async";
import { toast } from "sonner";
import { Copy, RefreshCw, Check } from "lucide-react";

const LoremIpsum = () => {
  const [paragraphs, setParagraphs] = useState(3);
  const [type, setType] = useState<"paragraphs" | "words" | "sentences">("paragraphs");
  const [count, setCount] = useState(3);
  const [output, setOutput] = useState("");
  const [copied, setCopied] = useState(false);

  const loremWords = [
    "lorem", "ipsum", "dolor", "sit", "amet", "consectetur", "adipiscing", "elit",
    "sed", "do", "eiusmod", "tempor", "incididunt", "ut", "labore", "et", "dolore",
    "magna", "aliqua", "enim", "ad", "minim", "veniam", "quis", "nostrud",
    "exercitation", "ullamco", "laboris", "nisi", "aliquip", "ex", "ea", "commodo",
    "consequat", "duis", "aute", "irure", "in", "reprehenderit", "voluptate",
    "velit", "esse", "cillum", "fugiat", "nulla", "pariatur", "excepteur", "sint",
    "occaecat", "cupidatat", "non", "proident", "sunt", "culpa", "qui", "officia",
    "deserunt", "mollit", "anim", "id", "est", "laborum", "perspiciatis", "unde",
    "omnis", "iste", "natus", "error", "voluptatem", "accusantium", "doloremque",
    "laudantium", "totam", "rem", "aperiam", "eaque", "ipsa", "quae", "ab", "illo",
    "inventore", "veritatis", "quasi", "architecto", "beatae", "vitae", "dicta"
  ];

  const generateWords = (n: number): string => {
    let words = [];
    for (let i = 0; i < n; i++) {
      words.push(loremWords[Math.floor(Math.random() * loremWords.length)]);
    }
    words[0] = words[0].charAt(0).toUpperCase() + words[0].slice(1);
    return words.join(" ");
  };

  const generateSentence = (): string => {
    const wordCount = Math.floor(Math.random() * 10) + 8;
    return generateWords(wordCount) + ".";
  };

  const generateParagraph = (): string => {
    const sentenceCount = Math.floor(Math.random() * 4) + 4;
    let sentences = [];
    for (let i = 0; i < sentenceCount; i++) {
      sentences.push(generateSentence());
    }
    return sentences.join(" ");
  };

  const generate = () => {
    let result = "";
    
    if (type === "paragraphs") {
      let paras = [];
      for (let i = 0; i < count; i++) {
        paras.push(generateParagraph());
      }
      result = paras.join("\n\n");
    } else if (type === "sentences") {
      let sentences = [];
      for (let i = 0; i < count; i++) {
        sentences.push(generateSentence());
      }
      result = sentences.join(" ");
    } else {
      result = generateWords(count) + ".";
    }

    setOutput(result);
    toast.success("Lorem ipsum generated!");
  };

  const handleCopy = async () => {
    if (!output) {
      toast.error("Generate text first");
      return;
    }
    await navigator.clipboard.writeText(output);
    setCopied(true);
    toast.success("Copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <Helmet>
        <title>Lorem Ipsum Generator - Free Placeholder Text | ToolHub</title>
        <meta name="description" content="Generate lorem ipsum placeholder text for your designs and mockups. Create paragraphs, sentences, or words instantly." />
        <meta name="keywords" content="lorem ipsum, placeholder text, dummy text, filler text, design mockup" />
      </Helmet>
      <ToolLayout
        title="Lorem Ipsum Generator"
        description="Generate placeholder text for your designs and mockups"
        category="Text Tools"
        categoryPath="/category/text"
        keywords={["lorem ipsum", "placeholder", "dummy text"]}
      >
        <div className="space-y-6">
          {/* Options */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Type</label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as any)}
                className="input-field"
              >
                <option value="paragraphs">Paragraphs</option>
                <option value="sentences">Sentences</option>
                <option value="words">Words</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Count</label>
              <input
                type="number"
                min={1}
                max={100}
                value={count}
                onChange={(e) => setCount(parseInt(e.target.value) || 1)}
                className="input-field"
              />
            </div>
            <div className="flex items-end">
              <button onClick={generate} className="btn-primary w-full">
                <RefreshCw className="w-4 h-4" />
                Generate
              </button>
            </div>
          </div>

          {/* Output */}
          {output && (
            <div className="relative">
              <div className="p-4 bg-secondary/50 rounded-lg min-h-[200px] whitespace-pre-wrap text-sm leading-relaxed">
                {output}
              </div>
              <button
                onClick={handleCopy}
                className="absolute top-3 right-3 p-2 rounded-lg bg-card hover:bg-card/80 transition-colors"
              >
                {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
          )}
        </div>
      </ToolLayout>
    </>
  );
};

export default LoremIpsum;
