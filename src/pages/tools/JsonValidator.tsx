import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, XCircle } from "lucide-react";

const JsonValidator = () => {
  const [input, setInput] = useState("");
  const [result, setResult] = useState<{ valid: boolean; error?: string } | null>(null);

  const validateJson = () => {
    try {
      JSON.parse(input);
      setResult({ valid: true });
    } catch (e) {
      setResult({ valid: false, error: (e as Error).message });
    }
  };

  return (
    <>
      <Helmet>
        <title>JSON Validator - Validate JSON Online | ToolBox Pro</title>
        <meta name="description" content="Validate JSON data and check for syntax errors. Free online JSON validator." />
      </Helmet>
      <ToolLayout
        title="JSON Validator"
        description="Validate JSON data for syntax errors"
        category="Developer Tools"
        categoryPath="/category/developer"
        keywords={["json", "validate", "check", "syntax"]}
      >
        <div className="space-y-6">
          <div>
            <Label htmlFor="input" className="mb-2 block">JSON Input</Label>
            <Textarea
              id="input"
              placeholder='{"key": "value"}'
              value={input}
              onChange={(e) => setInput(e.target.value)}
              rows={10}
              className="font-mono text-sm"
            />
          </div>

          <Button onClick={validateJson} className="w-full">Validate JSON</Button>

          {result && (
            <Card>
              <CardContent className="p-6">
                {result.valid ? (
                  <div className="flex items-center gap-3 text-green-500">
                    <CheckCircle className="w-8 h-8" />
                    <div>
                      <div className="font-bold text-lg">Valid JSON</div>
                      <div className="text-sm text-muted-foreground">The JSON is well-formed</div>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center gap-3 text-red-500">
                    <XCircle className="w-8 h-8" />
                    <div>
                      <div className="font-bold text-lg">Invalid JSON</div>
                      <div className="text-sm text-muted-foreground">{result.error}</div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          )}
        </div>
      </ToolLayout>
    </>
  );
};

export default JsonValidator;
