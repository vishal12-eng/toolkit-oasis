import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Copy, Search, MapPin } from "lucide-react";
import { toast } from "sonner";

interface PathResult {
  path: string;
  value: any;
  type: string;
}

const JsonPathFinder = () => {
  const [jsonInput, setJsonInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [allPaths, setAllPaths] = useState<PathResult[]>([]);
  const [filteredPaths, setFilteredPaths] = useState<PathResult[]>([]);

  const getType = (value: any): string => {
    if (Array.isArray(value)) return "array";
    if (value === null) return "null";
    return typeof value;
  };

  const extractPaths = (obj: any, currentPath: string = ""): PathResult[] => {
    const paths: PathResult[] = [];

    if (typeof obj !== "object" || obj === null) {
      return [{ path: currentPath || "$", value: obj, type: getType(obj) }];
    }

    paths.push({ path: currentPath || "$", value: obj, type: getType(obj) });

    if (Array.isArray(obj)) {
      obj.forEach((item, index) => {
        const newPath = `${currentPath}[${index}]`;
        paths.push(...extractPaths(item, newPath));
      });
    } else {
      Object.keys(obj).forEach((key) => {
        const newPath = currentPath ? `${currentPath}.${key}` : `$.${key}`;
        paths.push(...extractPaths(obj[key], newPath));
      });
    }

    return paths;
  };

  const analyzeJson = () => {
    if (!jsonInput.trim()) {
      toast.error("Please enter JSON data");
      return;
    }

    try {
      const parsed = JSON.parse(jsonInput);
      const paths = extractPaths(parsed);
      setAllPaths(paths);
      setFilteredPaths(paths);
      toast.success(`Found ${paths.length} paths`);
    } catch (error) {
      toast.error("Invalid JSON format");
    }
  };

  const filterPaths = () => {
    if (!searchQuery.trim()) {
      setFilteredPaths(allPaths);
      return;
    }

    const query = searchQuery.toLowerCase();
    const filtered = allPaths.filter(
      (p) =>
        p.path.toLowerCase().includes(query) ||
        String(p.value).toLowerCase().includes(query)
    );
    setFilteredPaths(filtered);
  };

  const copyPath = (path: string) => {
    navigator.clipboard.writeText(path);
    toast.success("Path copied!");
  };

  const formatValue = (value: any, type: string): string => {
    if (type === "object" || type === "array") {
      return JSON.stringify(value, null, 2).substring(0, 100) + (JSON.stringify(value).length > 100 ? "..." : "");
    }
    if (type === "string") return `"${value}"`;
    return String(value);
  };

  const faqItems = [
    {
      question: "What is a JSON path?",
      answer: "A JSON path is a string notation that identifies the location of a specific value within a JSON document. For example, $.users[0].name refers to the name property of the first user in a users array."
    },
    {
      question: "How do I use JSON paths?",
      answer: "JSON paths are commonly used in programming to access specific data points, in APIs for partial responses, and in testing frameworks for assertions. The paths generated here can be used with most JSON path libraries."
    },
    {
      question: "What does the $ symbol mean?",
      answer: "The $ symbol represents the root of the JSON document. All paths start from this root, and you navigate through the structure using dot notation (for objects) and bracket notation (for arrays)."
    }
  ];

  const howItWorks = [
    { step: 1, title: "Paste JSON", description: "Enter your JSON data in the input field" },
    { step: 2, title: "Analyze", description: "Click analyze to extract all paths" },
    { step: 3, title: "Search", description: "Filter paths by key name or value" },
    { step: 4, title: "Copy", description: "Click any path to copy it" }
  ];

  return (
    <ToolLayout
      title="JSON Path Finder"
      description="Find and extract paths to any value in your JSON data structure"
      category="developer"
      categoryPath="/category/developer"
      keywords={["json path", "json query", "json navigation", "data extraction", "api testing"]}
      faqs={faqItems}
      howItWorks={howItWorks}
    >
      <div className="space-y-6">
        <div>
          <Label htmlFor="json">JSON Input</Label>
          <Textarea
            id="json"
            value={jsonInput}
            onChange={(e) => setJsonInput(e.target.value)}
            placeholder='{"users": [{"name": "John", "age": 30}]}'
            className="min-h-[150px] font-mono text-sm bg-background/50 border-border/50 mt-2"
          />
        </div>

        <Button onClick={analyzeJson} className="w-full">
          <MapPin className="mr-2 h-4 w-4" />
          Analyze JSON Paths
        </Button>

        {allPaths.length > 0 && (
          <>
            <div>
              <Label htmlFor="search">Search Paths</Label>
              <div className="flex gap-2 mt-2">
                <Input
                  id="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by path or value..."
                  className="flex-1 bg-background/50 border-border/50"
                />
                <Button onClick={filterPaths} variant="secondary">
                  <Search className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Found Paths ({filteredPaths.length})</Label>
              <div className="max-h-[400px] overflow-y-auto space-y-2">
                {filteredPaths.map((item, index) => (
                  <div
                    key={index}
                    className="p-3 bg-secondary/50 rounded-lg hover:bg-secondary transition-colors cursor-pointer"
                    onClick={() => copyPath(item.path)}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <code className="text-sm font-mono text-primary">{item.path}</code>
                      <div className="flex items-center gap-2">
                        <span className="text-xs px-2 py-0.5 rounded bg-primary/20 text-primary">
                          {item.type}
                        </span>
                        <Copy className="h-4 w-4 text-muted-foreground" />
                      </div>
                    </div>
                    <pre className="text-xs text-muted-foreground truncate">
                      {formatValue(item.value, item.type)}
                    </pre>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </ToolLayout>
  );
};

export default JsonPathFinder;
