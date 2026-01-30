import { useState } from "react";
import { ArrowLeftRight, Copy, Check, Trash2 } from "lucide-react";
import { toast } from "sonner";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface DiffResult {
  path: string;
  type: "added" | "removed" | "changed";
  oldValue?: any;
  newValue?: any;
}

const JsonDiff = () => {
  const [json1, setJson1] = useState("");
  const [json2, setJson2] = useState("");
  const [differences, setDifferences] = useState<DiffResult[]>([]);
  const [error, setError] = useState("");
  const [compared, setCompared] = useState(false);

  const deepDiff = (obj1: any, obj2: any, path: string = ""): DiffResult[] => {
    const results: DiffResult[] = [];

    const keys1 = obj1 && typeof obj1 === "object" ? Object.keys(obj1) : [];
    const keys2 = obj2 && typeof obj2 === "object" ? Object.keys(obj2) : [];
    const allKeys = new Set([...keys1, ...keys2]);

    for (const key of allKeys) {
      const currentPath = path ? `${path}.${key}` : key;
      const val1 = obj1?.[key];
      const val2 = obj2?.[key];

      if (!(key in (obj1 || {}))) {
        results.push({ path: currentPath, type: "added", newValue: val2 });
      } else if (!(key in (obj2 || {}))) {
        results.push({ path: currentPath, type: "removed", oldValue: val1 });
      } else if (typeof val1 === "object" && typeof val2 === "object" && val1 !== null && val2 !== null) {
        if (Array.isArray(val1) !== Array.isArray(val2)) {
          results.push({ path: currentPath, type: "changed", oldValue: val1, newValue: val2 });
        } else {
          results.push(...deepDiff(val1, val2, currentPath));
        }
      } else if (val1 !== val2) {
        results.push({ path: currentPath, type: "changed", oldValue: val1, newValue: val2 });
      }
    }

    return results;
  };

  const compare = () => {
    setError("");
    setDifferences([]);
    setCompared(false);

    try {
      const parsed1 = JSON.parse(json1);
      const parsed2 = JSON.parse(json2);
      const diff = deepDiff(parsed1, parsed2);
      setDifferences(diff);
      setCompared(true);
      
      if (diff.length === 0) {
        toast.success("JSON objects are identical!");
      } else {
        toast.info(`Found ${diff.length} difference${diff.length === 1 ? "" : "s"}`);
      }
    } catch (e) {
      setError("Invalid JSON in one or both inputs. Please check your syntax.");
    }
  };

  const swap = () => {
    const temp = json1;
    setJson1(json2);
    setJson2(temp);
    setDifferences([]);
    setCompared(false);
  };

  const clear = () => {
    setJson1("");
    setJson2("");
    setDifferences([]);
    setError("");
    setCompared(false);
  };

  const formatValue = (val: any): string => {
    if (val === undefined) return "undefined";
    if (val === null) return "null";
    if (typeof val === "string") return `"${val}"`;
    if (typeof val === "object") return JSON.stringify(val);
    return String(val);
  };

  const faqs = [
    { question: "What does the JSON Diff tool do?", answer: "It compares two JSON objects and shows all differences including added keys, removed keys, and changed values. It performs a deep comparison through nested objects and arrays." },
    { question: "Does it support nested JSON?", answer: "Yes, the tool performs deep comparison and shows the full path to each difference, like 'user.address.city' for nested properties." },
    { question: "What JSON formats are supported?", answer: "Any valid JSON including objects, arrays, strings, numbers, booleans, and null values. The JSON must be properly formatted with quotes around keys." },
  ];

  const howItWorks = [
    { step: 1, title: "Paste First JSON", description: "Enter your original or base JSON object in the left panel." },
    { step: 2, title: "Paste Second JSON", description: "Enter the JSON you want to compare against in the right panel." },
    { step: 3, title: "View Differences", description: "Click compare to see all additions, removals, and changes between the two objects." },
  ];

  return (
    <ToolLayout
      title="JSON Diff Checker"
      description="Compare two JSON objects and find all differences including added, removed, and changed values"
      category="Developer Tools"
      categoryPath="/category/developer"
      keywords={["json diff", "json compare", "json difference", "compare json", "json checker", "developer tools"]}
      faqs={faqs}
      howItWorks={howItWorks}
    >
      <div className="space-y-6">
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="json1">Original JSON</Label>
            <Textarea
              id="json1"
              placeholder='{"name": "John", "age": 30}'
              value={json1}
              onChange={(e) => setJson1(e.target.value)}
              className="mt-1.5 min-h-[200px] font-mono text-sm"
            />
          </div>
          <div>
            <Label htmlFor="json2">Compare JSON</Label>
            <Textarea
              id="json2"
              placeholder='{"name": "Jane", "age": 25}'
              value={json2}
              onChange={(e) => setJson2(e.target.value)}
              className="mt-1.5 min-h-[200px] font-mono text-sm"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <Button onClick={compare} className="gap-2">
            <ArrowLeftRight className="w-4 h-4" />
            Compare JSON
          </Button>
          <Button onClick={swap} variant="outline" className="gap-2">
            <ArrowLeftRight className="w-4 h-4" />
            Swap
          </Button>
          <Button onClick={clear} variant="outline" className="gap-2">
            <Trash2 className="w-4 h-4" />
            Clear
          </Button>
        </div>

        {error && (
          <div className="p-4 rounded-lg bg-destructive/10 text-destructive text-sm">
            {error}
          </div>
        )}

        {compared && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Comparison Results</span>
                <Badge variant={differences.length === 0 ? "default" : "secondary"}>
                  {differences.length} difference{differences.length !== 1 ? "s" : ""}
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {differences.length === 0 ? (
                <div className="text-center py-8 text-green-500">
                  <Check className="w-12 h-12 mx-auto mb-2" />
                  <p className="font-medium">JSON objects are identical!</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {differences.map((diff, index) => (
                    <div
                      key={index}
                      className={`p-3 rounded-lg border ${
                        diff.type === "added"
                          ? "bg-green-500/10 border-green-500/30"
                          : diff.type === "removed"
                          ? "bg-red-500/10 border-red-500/30"
                          : "bg-yellow-500/10 border-yellow-500/30"
                      }`}
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <Badge
                          variant="outline"
                          className={
                            diff.type === "added"
                              ? "text-green-500 border-green-500"
                              : diff.type === "removed"
                              ? "text-red-500 border-red-500"
                              : "text-yellow-500 border-yellow-500"
                          }
                        >
                          {diff.type}
                        </Badge>
                        <code className="text-sm font-mono">{diff.path}</code>
                      </div>
                      <div className="text-sm font-mono">
                        {diff.type === "changed" && (
                          <>
                            <div className="text-red-400">- {formatValue(diff.oldValue)}</div>
                            <div className="text-green-400">+ {formatValue(diff.newValue)}</div>
                          </>
                        )}
                        {diff.type === "added" && (
                          <div className="text-green-400">+ {formatValue(diff.newValue)}</div>
                        )}
                        {diff.type === "removed" && (
                          <div className="text-red-400">- {formatValue(diff.oldValue)}</div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        )}
      </div>
    </ToolLayout>
  );
};

export default JsonDiff;
