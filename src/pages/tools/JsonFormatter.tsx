import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Helmet } from "react-helmet-async";
import { toast } from "sonner";
import { Copy, Check, AlertCircle, CheckCircle } from "lucide-react";

const JsonFormatter = () => {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [indentSize, setIndentSize] = useState(2);

  const formatJson = () => {
    if (!input.trim()) {
      toast.error("Please enter JSON to format");
      return;
    }

    try {
      const parsed = JSON.parse(input);
      const formatted = JSON.stringify(parsed, null, indentSize);
      setOutput(formatted);
      setError("");
      toast.success("JSON formatted successfully!");
    } catch (e) {
      setError((e as Error).message);
      setOutput("");
      toast.error("Invalid JSON");
    }
  };

  const minifyJson = () => {
    if (!input.trim()) {
      toast.error("Please enter JSON to minify");
      return;
    }

    try {
      const parsed = JSON.parse(input);
      const minified = JSON.stringify(parsed);
      setOutput(minified);
      setError("");
      toast.success("JSON minified!");
    } catch (e) {
      setError((e as Error).message);
      setOutput("");
      toast.error("Invalid JSON");
    }
  };

  const handleCopy = async () => {
    if (!output) {
      toast.error("Nothing to copy");
      return;
    }
    await navigator.clipboard.writeText(output);
    setCopied(true);
    toast.success("Copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  };

  const loadSample = () => {
    const sample = {
      name: "Toolnix",
      version: "1.0.0",
      features: ["200+ tools", "free", "no signup"],
      stats: {
        users: 10000,
        tools: 200,
        categories: 8
      },
      isAwesome: true
    };
    setInput(JSON.stringify(sample));
    setOutput("");
    setError("");
  };

  return (
    <>
      <Helmet>
        <title>JSON Formatter & Validator - Free Online Tool | Toolnix</title>
        <meta name="description" content="Format, validate, and beautify JSON online for free. Minify JSON, detect errors, and make your JSON readable with proper indentation." />
        <meta name="keywords" content="json formatter, json validator, json beautifier, json minifier, pretty print json" />
      </Helmet>
      <ToolLayout
        title="JSON Formatter"
        description="Format, validate, and beautify JSON data"
        category="Developer Tools"
        categoryPath="/category/developer"
        keywords={["json", "format", "validate", "beautify"]}
      >
        <div className="space-y-6">
          {/* Options */}
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2">
              <label className="text-sm">Indent:</label>
              <select
                value={indentSize}
                onChange={(e) => setIndentSize(parseInt(e.target.value))}
                className="input-field w-20"
              >
                <option value={2}>2 spaces</option>
                <option value={4}>4 spaces</option>
                <option value={8}>8 spaces</option>
              </select>
            </div>
            <button onClick={loadSample} className="btn-secondary text-sm">
              Load Sample
            </button>
          </div>

          {/* Input */}
          <div>
            <label className="block text-sm font-medium mb-2">Input JSON</label>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder='{"name": "value"}'
              className="input-field min-h-[200px] font-mono text-sm resize-y"
            />
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <button onClick={formatJson} className="btn-primary">
              Format / Beautify
            </button>
            <button onClick={minifyJson} className="btn-secondary">
              Minify
            </button>
            <button onClick={() => { setInput(""); setOutput(""); setError(""); }} className="btn-secondary">
              Clear
            </button>
          </div>

          {/* Error */}
          {error && (
            <div className="flex items-start gap-3 p-4 rounded-lg bg-destructive/10 border border-destructive/20">
              <AlertCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
              <div>
                <div className="font-medium text-destructive">Invalid JSON</div>
                <div className="text-sm text-muted-foreground mt-1">{error}</div>
              </div>
            </div>
          )}

          {/* Output */}
          {output && (
            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <label className="text-sm font-medium">Valid JSON Output</label>
                </div>
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  {copied ? "Copied!" : "Copy"}
                </button>
              </div>
              <pre className="p-4 bg-secondary/50 rounded-lg overflow-x-auto text-sm font-mono">
                {output}
              </pre>
            </div>
          )}
        </div>
      </ToolLayout>
    </>
  );
};

export default JsonFormatter;
