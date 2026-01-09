import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Helmet } from "react-helmet-async";
import { toast } from "sonner";
import { Copy, Check } from "lucide-react";

const CaseConverter = () => {
  const [text, setText] = useState("");
  const [copied, setCopied] = useState(false);

  const conversions = [
    { 
      name: "UPPERCASE", 
      fn: (t: string) => t.toUpperCase(),
      example: "HELLO WORLD"
    },
    { 
      name: "lowercase", 
      fn: (t: string) => t.toLowerCase(),
      example: "hello world"
    },
    { 
      name: "Title Case", 
      fn: (t: string) => t.toLowerCase().replace(/\b\w/g, c => c.toUpperCase()),
      example: "Hello World"
    },
    { 
      name: "Sentence case", 
      fn: (t: string) => t.toLowerCase().replace(/(^\w|\.\s+\w)/g, c => c.toUpperCase()),
      example: "Hello world. How are you."
    },
    { 
      name: "camelCase", 
      fn: (t: string) => t.toLowerCase().replace(/[^a-zA-Z0-9]+(.)/g, (_, c) => c.toUpperCase()),
      example: "helloWorld"
    },
    { 
      name: "PascalCase", 
      fn: (t: string) => t.toLowerCase().replace(/(^|[^a-zA-Z0-9]+)(.)/g, (_, __, c) => c.toUpperCase()),
      example: "HelloWorld"
    },
    { 
      name: "snake_case", 
      fn: (t: string) => t.toLowerCase().replace(/\s+/g, "_").replace(/[^a-z0-9_]/g, ""),
      example: "hello_world"
    },
    { 
      name: "kebab-case", 
      fn: (t: string) => t.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, ""),
      example: "hello-world"
    },
    { 
      name: "CONSTANT_CASE", 
      fn: (t: string) => t.toUpperCase().replace(/\s+/g, "_").replace(/[^A-Z0-9_]/g, ""),
      example: "HELLO_WORLD"
    },
    { 
      name: "aLtErNaTiNg", 
      fn: (t: string) => t.split("").map((c, i) => i % 2 === 0 ? c.toLowerCase() : c.toUpperCase()).join(""),
      example: "hElLo WoRlD"
    },
    { 
      name: "InVeRsE", 
      fn: (t: string) => t.split("").map(c => c === c.toUpperCase() ? c.toLowerCase() : c.toUpperCase()).join(""),
      example: "hELLO wORLD"
    }
  ];

  const handleConvert = (fn: (t: string) => string) => {
    if (!text.trim()) {
      toast.error("Please enter some text first");
      return;
    }
    setText(fn(text));
    toast.success("Text converted!");
  };

  const handleCopy = async () => {
    if (!text.trim()) {
      toast.error("Nothing to copy");
      return;
    }
    await navigator.clipboard.writeText(text);
    setCopied(true);
    toast.success("Copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <Helmet>
        <title>Case Converter - Convert Text Case Online Free | Toolnix</title>
        <meta name="description" content="Free online case converter. Convert text to uppercase, lowercase, title case, sentence case, camelCase, snake_case and more instantly." />
        <meta name="keywords" content="case converter, uppercase, lowercase, title case, camelCase, snake_case, text converter" />
      </Helmet>
      <ToolLayout
        title="Case Converter"
        description="Convert text between different cases instantly"
        category="Text Tools"
        categoryPath="/category/text"
        keywords={["uppercase", "lowercase", "title case", "camelCase"]}
      >
        <div className="space-y-6">
          {/* Text Area */}
          <div className="relative">
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Enter your text here..."
              className="input-field min-h-[200px] resize-y pr-12"
            />
            <button
              onClick={handleCopy}
              className="absolute top-3 right-3 p-2 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors"
              title="Copy to clipboard"
            >
              {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>

          {/* Conversion Buttons */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {conversions.map(conv => (
              <button
                key={conv.name}
                onClick={() => handleConvert(conv.fn)}
                className="btn-secondary text-sm py-3 flex flex-col items-center gap-1"
              >
                <span className="font-medium">{conv.name}</span>
                <span className="text-xs text-muted-foreground">{conv.example}</span>
              </button>
            ))}
          </div>

          {/* Clear Button */}
          <div className="flex gap-3">
            <button onClick={() => setText("")} className="btn-secondary">
              Clear Text
            </button>
          </div>
        </div>
      </ToolLayout>
    </>
  );
};

export default CaseConverter;
