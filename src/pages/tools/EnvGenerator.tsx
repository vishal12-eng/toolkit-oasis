import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Copy, Key } from "lucide-react";
import { toast } from "sonner";

const EnvGenerator = () => {
  const [pairs, setPairs] = useState([{ key: "", value: "" }]);
  const [output, setOutput] = useState("");

  const addPair = () => setPairs([...pairs, { key: "", value: "" }]);
  const updatePair = (i: number, field: "key" | "value", val: string) => {
    const np = [...pairs]; np[i][field] = val; setPairs(np);
  };
  const removePair = (i: number) => setPairs(pairs.filter((_, idx) => idx !== i));

  const generate = () => {
    const lines = pairs.filter(p => p.key.trim()).map(p => {
      const val = p.value.includes(" ") || p.value.includes("#") ? `"${p.value}"` : p.value;
      return `${p.key.toUpperCase().replace(/\s+/g, "_")}=${val}`;
    });
    setOutput(lines.join("\n"));
  };

  return (
    <ToolLayout title="ENV File Generator" description="Create .env configuration files with proper formatting and quoting" category="Developer Tools" categoryPath="/category/developer" keywords={["env generator", "dotenv", "environment variables", "configuration"]} faqs={[
      { question: "What is an .env file?", answer: "An .env file stores environment variables as key-value pairs for application configuration. It keeps sensitive data like API keys, database URLs, and feature flags separate from your code." },
      { question: "Should I commit .env to version control?", answer: "Never commit .env files with real secrets to git. Add .env to your .gitignore and create a .env.example file with dummy values as a template for other developers." },
      { question: "When do values need quotes?", answer: "Values with spaces, special characters (#, =), or multi-line content need double quotes. This tool automatically adds quotes when necessary." },
      { question: "What naming convention should I use?", answer: "Use UPPER_SNAKE_CASE for variable names (e.g., DATABASE_URL, API_KEY). Prefix with the service name for clarity (e.g., STRIPE_SECRET_KEY, AWS_ACCESS_KEY)." },
      { question: "How do I use .env in my project?", answer: "For Node.js, use the 'dotenv' package. For Vite, prefix variables with VITE_. For Create React App, use REACT_APP_. Most frameworks have built-in .env support." }
    ]} howItWorks={[
      { step: 1, title: "Add Variables", description: "Enter key-value pairs for each environment variable. Keys are automatically converted to UPPER_SNAKE_CASE." },
      { step: 2, title: "Generate File", description: "Click Generate to create the properly formatted .env file content with automatic quoting." },
      { step: 3, title: "Copy & Save", description: "Copy the generated output and save it as a .env file in your project root directory." }
    ]}>
      <div className="space-y-4">
        <div className="space-y-3">
          {pairs.map((p, i) => (
            <div key={i} className="flex gap-3 items-center">
              <Input value={p.key} onChange={(e) => updatePair(i, "key", e.target.value)} placeholder="VARIABLE_NAME" className="font-mono flex-1" />
              <span className="text-muted-foreground">=</span>
              <Input value={p.value} onChange={(e) => updatePair(i, "value", e.target.value)} placeholder="value" className="font-mono flex-1" />
              {pairs.length > 1 && <Button variant="ghost" size="icon" onClick={() => removePair(i)} className="shrink-0 text-muted-foreground hover:text-destructive">×</Button>}
            </div>
          ))}
        </div>
        <div className="flex gap-3">
          <Button variant="outline" onClick={addPair}>+ Add Variable</Button>
          <Button onClick={generate} className="btn-primary"><Key className="w-4 h-4 mr-2" />Generate</Button>
        </div>
        {output && (
          <>
            <Textarea value={output} readOnly rows={Math.max(4, pairs.length + 1)} className="font-mono text-sm" />
            <Button variant="outline" onClick={() => { navigator.clipboard.writeText(output); toast.success("Copied!"); }}><Copy className="w-4 h-4 mr-2" />Copy .env</Button>
          </>
        )}
      </div>
    </ToolLayout>
  );
};

export default EnvGenerator;
